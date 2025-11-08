import { useQuery } from "@tanstack/react-query";
import type { Earthquake } from "~/types";
import { fetchSeismicData } from "~/queries";
import EventsTable from "~/Dashboard/EventsTable";
import EventsByTime from "~/Dashboard/EventsByTime";
import EventsByRegion from "~/Dashboard/EventsByRegion";
import StatisticCard from "~/Dashboard/StatisticCard";
import PublicIcon from "@mui/icons-material/Public";
import WarningIcon from "@mui/icons-material/Warning";
import EscalatorWarningIcon from "@mui/icons-material/EscalatorWarning";

export default function Dashboard() {
  const { data, error, isLoading } = useQuery<Earthquake[]>({
    queryKey: ["fetchSeismicData"],
    queryFn: fetchSeismicData,
  });
  if (isLoading) {
    return <div>Loading...</div>;
  }
  if (error || !data) {
    return <div>Error loading data: {error?.message}</div>;
  }
  return (
    <div className="flex flex-col gap-8">
      Dashboard should show current Activity, realtime line graph using
      websocket, charts for current past 7 days, table with all results,
      pagination calls api
      <div className="flex gap-4 flex-wrap *:flex-1">
        <StatisticCard label="Total Events" value={23} icon={<PublicIcon />} />
        <StatisticCard label="Warnings" value={125} icon={<WarningIcon />} />
        <StatisticCard
          label="Blah"
          value={"Yes"}
          icon={<EscalatorWarningIcon />}
        />
        <StatisticCard label="Total Events" value={23} icon={<PublicIcon />} />
      </div>
      <EventsByTime events={data} />
      <EventsByRegion events={data} />
      <EventsTable events={data} />
    </div>
  );
}
