import type { Earthquake } from "~/types";
import StatisticCard from "~/Dashboard/StatisticCard";
import { useSeismicCharts } from "~/hooks/useSeismicCharts";
import TrendChart from "./TrendChart";

export default function AvgMagnitudeStatistic({
  events,
}: {
  events: Earthquake[];
}) {
  const { metrics } = useSeismicCharts(events);
  return (
    <StatisticCard
      label="Avg. Magnitude"
      value={metrics.avgMagnitude.toFixed(2)}
      icon={<TrendChart data={metrics.trends.magnitudeTrend} />}
      delta={-1.3}
    />
  );
}
