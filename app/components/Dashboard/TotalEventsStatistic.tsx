import StatisticCard from "~/components/Dashboard/StatisticCard";
import WarningAmberOutlinedIcon from "@mui/icons-material/WarningAmberOutlined";

export default function TotalEventsStatistic({ data }: { data: number }) {
  const delta = parseInt((Math.random() * 40 - 20).toFixed(2), 10); // Placeholder for actual delta calculation
  return (
    <StatisticCard
      label="Total Events"
      value={data}
      icon={<WarningAmberOutlinedIcon />}
      delta={delta}
      data-testid="total-events"
    />
  );
}
