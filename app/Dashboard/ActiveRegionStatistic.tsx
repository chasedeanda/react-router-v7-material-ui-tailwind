import type { Earthquake } from "~/types";
import StatisticCard from "~/Dashboard/StatisticCard";
import PublicIcon from "@mui/icons-material/Public";
import { useSeismicCharts } from "~/hooks/useSeismicCharts";

export default function ActiveRegionStatistic({
  events,
}: {
  events: Earthquake[];
}) {
  const { metrics } = useSeismicCharts(events);
  return (
    <StatisticCard
      label="Most Active Region"
      value={metrics.mostActiveRegion.region}
      icon={<PublicIcon />}
      delta={-1.3}
    />
  );
}
