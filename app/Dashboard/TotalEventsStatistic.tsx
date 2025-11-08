import type { Earthquake } from "~/types";
import StatisticCard from "~/Dashboard/StatisticCard";
import PublicIcon from "@mui/icons-material/Public";
import { useSeismicCharts } from "~/hooks/useSeismicCharts";

export default function TotalEventsStatistic({
  events,
}: {
  events: Earthquake[];
}) {
  const { metrics } = useSeismicCharts(events);
  return (
    <StatisticCard
      label="Total Events"
      value={metrics.totalEvents}
      icon={<PublicIcon />}
      delta={-1.3}
    />
  );
}
