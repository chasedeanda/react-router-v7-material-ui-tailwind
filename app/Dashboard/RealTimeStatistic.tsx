import { useSeismicCharts } from "~/hooks/useSeismicCharts";
import type { Earthquake } from "~/types";
import StatisticCard from "~/Dashboard/StatisticCard";
import TrendChart from "./TrendChart";

export default function RealTimeEvents({ events }: { events: Earthquake[] }) {
  const { metrics } = useSeismicCharts(events);

  return (
    <StatisticCard
      label="Real-Time Events (Last 10 mins)"
      value={events.length.toString()}
      icon={<TrendChart data={metrics.trends.eventTrend} />}
    />
  );
}
