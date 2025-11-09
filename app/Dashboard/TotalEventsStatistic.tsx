import type { Earthquake } from "~/types";
import StatisticCard from "~/Dashboard/StatisticCard";
import { useSeismicCharts } from "~/hooks/useSeismicCharts";
import WarningAmberOutlinedIcon from "@mui/icons-material/WarningAmberOutlined";

export default function TotalEventsStatistic({
  events,
}: {
  events: Earthquake[];
}) {
  const { metrics } = useSeismicCharts(events);
  const delta = parseInt((Math.random() * 40 - 20).toFixed(2), 10); // Placeholder for actual delta calculation
  return (
    <StatisticCard
      label="Total Events"
      value={metrics.totalEvents}
      icon={<WarningAmberOutlinedIcon />}
      delta={delta}
    />
  );
}
