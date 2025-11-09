import type { Earthquake } from "~/types";
import StatisticCard from "~/Dashboard/StatisticCard";
import { useSeismicCharts } from "~/hooks/useSeismicCharts";
import TrendChart from "./TrendChart";
import BrokenImageOutlinedIcon from "@mui/icons-material/BrokenImageOutlined";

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
      icon={<BrokenImageOutlinedIcon />}
      chart={<TrendChart data={metrics.trends.magnitudeTrend} />}
    />
  );
}
