import { useMemo } from "react";
import type { Earthquake } from "~/types";

export function useSeismicCharts(events: Earthquake[]) {
  return useMemo(() => {
    const regionData = events.reduce<{
      [k: string]: {
        avgMagnitude: number;
        totalMagnitude: number;
        count: number;
      };
    }>((data, event) => {
      const { ev_region, ev_mag_value } = event;
      data[ev_region] ??= { avgMagnitude: 0, totalMagnitude: 0, count: 0 };
      data[ev_region].count++;
      data[ev_region].totalMagnitude += parseFloat(ev_mag_value);
      data[ev_region].avgMagnitude =
        data[ev_region].totalMagnitude / data[ev_region].count;
      return data;
    }, {});
    const byRegion: {
      region: string;
      avgMagnitude: number;
      totalMagnitude: number;
      count: number;
    }[] = Object.entries(regionData).map(([region, data]) => ({
      region,
      ...data,
    }));
    const hours = Array.from({ length: 24 }, (_, i) => i++)
      .map((hour) => hour.toString().padStart(2, "0") + ":00")
      .map((time) => ({ time, count: 0 }));
    const byTime = events.reduce<{ time: string; count: number }[]>(
      (acc, event) => {
        // Replace UTC with Z to make it ISO 8601 compliant for Date parsing
        const date = new Date(
          Date.parse(event.ev_event_time.replace(" UTC", "Z"))
        );
        const time = date.getHours().toString().padStart(2, "0") + ":00";
        const existing = acc.find((item) => item.time === time);
        if (existing) {
          existing.count++;
        } else {
          acc.push({ time, count: 1 });
        }
        return acc;
      },
      [...hours]
    );
    const totalEvents = events.length;

    const avgMagnitude =
      events.length > 0
        ? events.reduce((sum, e) => sum + parseFloat(e.ev_mag_value), 0) /
          events.length
        : 0;

    // Real-time (events in the last minute)
    const now = new Date();
    const oneMinuteAgo = new Date(now.getTime() - 60 * 1000);
    const realTimeEvents = events.filter((e) => {
      const time = new Date(e.ev_event_time.replace(" UTC", "Z"));
      return time >= oneMinuteAgo && time <= now;
    }).length;

    // Most active region
    const mostActiveRegion = byRegion.reduce(
      (max, r) => (r.count > max.count ? r : max),
      { region: "N/A", count: 0, avgMagnitude: 0, totalMagnitude: 0 }
    );

    // Sparkline trends
    const sparklineEventTrend = byTime.slice(-10).map((t) => t.count);
    const sparklineMagnitudeTrend = byRegion
      .slice(0, 10)
      .map((r) => r.avgMagnitude);

    return {
      byTime,
      byRegion,
      metrics: {
        totalEvents,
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
#ev_unid|ev_event_time|ev_latitude|ev_longitude|ev_mag_type|ev_mag_value|ev_depth|ev_region|ev_nbtestimonies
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
