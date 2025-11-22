import StatisticCard from "~/components/Dashboard/StatisticCard";
import TrendChart from "./TrendChart";
import BrokenImageOutlinedIcon from "@mui/icons-material/BrokenImageOutlined";

export default function AvgMagnitudeStatistic({
  data,
  trend,
}: {
  data: number;
  trend: number[];
}) {
  return (
    <StatisticCard
      label="Avg. Magnitude"
      value={data.toFixed(2)}
      icon={<BrokenImageOutlinedIcon />}
      chart={<TrendChart data={trend} />}
      data-testid="avg-magnitude"
    />
  );
}
