import type { Earthquake } from "~/types";
import StatisticCard from "~/Dashboard/StatisticCard";
import { useSeismicCharts } from "~/hooks/useSeismicCharts";
import ExploreOutlinedIcon from "@mui/icons-material/ExploreOutlined";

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
      icon={<ExploreOutlinedIcon />}
    />
  );
}
