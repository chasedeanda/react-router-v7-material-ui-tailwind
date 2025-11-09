import { useSeismicCharts } from "~/hooks/useSeismicCharts";
import type { Earthquake } from "~/types";
import StatisticCard from "~/Dashboard/StatisticCard";
import TrendChart from "./TrendChart";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";

export default function RealTimeEvents({ events }: { events: Earthquake[] }) {
  const { metrics } = useSeismicCharts(events);

  return (
    <StatisticCard
      label="Real-Time Events (Last 24 hours)"
      value={metrics.recentEvents}
      icon={<TrendingUpIcon />}
      chart={<TrendChart data={metrics.trends.eventTrend} />}
    />
  );
}
