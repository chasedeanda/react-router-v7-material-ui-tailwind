import StatisticCard from "~/components/Dashboard/StatisticCard";
import ExploreOutlinedIcon from "@mui/icons-material/ExploreOutlined";

export default function ActiveRegionStatistic({
  data,
  totalCount,
}: {
  data: { region: string; count: number };
  totalCount: number;
}) {
  return (
    <StatisticCard
      label="Most Active Region"
      value={data.region}
      icon={<ExploreOutlinedIcon />}
      delta={1}
      deltaLabel={`of ${totalCount}`}
      data-testid="active-region"
    />
  );
}
