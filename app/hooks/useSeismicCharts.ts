import { useMemo } from "react";
import type { Earthquake } from "~/types";

export type ByRegion = {
  region: string;
  avgMagnitude: number;
  totalMagnitude: number;
  count: number;
  trend: number[];
  events: Earthquake[];
};

export function useSeismicCharts(events: Earthquake[]) {
  return useMemo(() => {
    const sortByHour = (events: Earthquake[]) => {
      const hourMap = new Map<string, { time: string; count: number }>();
      for (let i = 0; i < 24; i++) {
        const hour = i % 12 || 12;
        const period = i < 12 ? " AM" : " PM";
        const time = hour + period;
        hourMap.set(time, { time, count: 0 });
      }

      events.forEach((event) => {
        const time = new Date(event.time).toLocaleTimeString("en-US", {
          hour: "numeric",
          hour12: true,
        });
        const hourData = hourMap.get(time);
        if (hourData) {
          hourData.count++;
        }
      });

      return Array.from(hourMap.values());
    };
    const byTime = sortByHour(events);
    const totalEvents = events.length;

    const avgMagnitude =
      events.length > 0
        ? events.reduce((sum, e) => sum + e.magnitude, 0) / events.length
        : 0;

    const regionData = events.reduce<{
      [k: string]: ByRegion;
    }>((data, event) => {
      const { region, magnitude } = event;
      data[region] ??= {
        region: "",
        avgMagnitude: 0,
        totalMagnitude: 0,
        count: 0,
        events: [],
        trend: [],
      };
      data[region].region = region;
      data[region].count++;
      data[region].totalMagnitude += magnitude;
      data[region].avgMagnitude =
        data[region].totalMagnitude / data[region].count;
      data[region].events.push(event);
      data[region].trend.push(event.magnitude);
      return data;
    }, {});
    const byRegion: ByRegion[] = Object.entries(regionData)
      .map((entry) => ({
        ...entry[1],
        trend: sortByHour(entry[1].events).map((event) => event.count),
      }))
      .sort((a: ByRegion, b: ByRegion) => (a.count > b.count ? -1 : 1));

    // Real-time (events in the last minute)
    const now = new Date();
    const oneHourAgo = new Date(now.getTime() - 60 * 60 * 1000);
    const realTimeEvents = events.filter((e) => {
      const eventTime = new Date(e.time);
      return eventTime >= oneHourAgo && eventTime <= now;
    }).length;

    // Most active region
    const mostActiveRegion = byRegion.reduce(
      (max, r) => (r.count > max.count ? r : max),
      { region: "N/A", count: 0, avgMagnitude: 0, totalMagnitude: 0 }
    );

    const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const recentEvents = events.filter((event) => {
      const eventDate = new Date(event.time); // parse ISO string
      return eventDate >= oneDayAgo && eventDate <= now;
    });

    // Sparkline trends
    const sparklineEventTrend = sortByHour(recentEvents).map((r) => r.count);
    const sparklineMagnitudeTrend = byRegion.map((r) => r.avgMagnitude).sort();

    return {
      byTime,
      byRegion,
      metrics: {
        totalEvents,
        recentEvents: recentEvents.length,
        avgMagnitude,
        realTimeEvents,
        mostActiveRegion,
        trends: {
          eventTrend: sparklineEventTrend,
          magnitudeTrend: sparklineMagnitudeTrend,
        },
      },
    };
  }, [events]);
}

/*
#ev_unid|time|ev_latitude|ev_longitude|ev_mag_type|magnitude|ev_depth|region|ev_nbtestimonies
20251108_0000177|2025-11-08T11:26:43.100 UTC|38.344|27.150|ml|2.1|8.1|WESTERN TURKEY|1
20251108_0000137|2025-11-08T08:56:35.000 UTC|3.290|117.760|m|4.2|10|KALIMANTAN, INDONESIA|1
20251108_0000080|2025-11-08T05:55:52.990 UTC|38.109|20.416|ml|2.5|19|GREECE|1
20251108_0000073|2025-11-08T05:21:17.370 UTC|53.224|160.194|mb|4.6|51|NEAR EAST COAST OF KAMCHATKA|6
20251107_0000384|2025-11-07T20:56:51.600 UTC|60.468|26.939|ml|1.2|0|FINLAND|2
20251107_0000367|2025-11-07T20:05:27.630 UTC|39.185|28.267|ml|3.7|11.8|WESTERN TURKEY|18
20251107_0000354|2025-11-07T19:31:18.000 UTC|40.690|20.742|ml|2.4|15|ALBANIA|4
20251107_0000326|2025-11-07T17:29:31.400 UTC|40.144|19.864|ml|2.6|15|ALBANIA|2
20251107_0000323|2025-11-07T17:28:19.900 UTC|38.891|28.318|ml|3.1|7|WESTERN TURKEY|1
20251107_0000314|2025-11-07T16:07:29.000 UTC|39.061|28.087|ml|1.3|7|WESTERN TURKEY|1
*/
