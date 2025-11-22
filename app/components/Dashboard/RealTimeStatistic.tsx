import StatisticCard from "~/components/Dashboard/StatisticCard";
import TrendChart from "./TrendChart";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";

export default function RealTimeEvents({
  data,
  trend,
}: {
  data: number;
  trend: number[];
}) {
  return (
    <StatisticCard
      label="Real-Time Events (Last Hour)"
      value={data}
      icon={<TrendingUpIcon />}
      chart={<TrendChart data={trend} />}
      data-testid="real-time"
    />
  );
}
