import { useQuery } from "@tanstack/react-query";
import type { Earthquake } from "~/types";
import { fetchSeismicData } from "~/queries";
import EventsTable from "~/Dashboard/EventsTable";
import EventsByTime from "~/Dashboard/EventsByTime";
import EventsByRegion from "~/Dashboard/EventsByRegion";
import TotalEventsStatistic from "~/Dashboard/TotalEventsStatistic";
import AvgMagnitudeStatistic from "~/Dashboard/AvgMagnitudeStatistic";
import ActiveRegionStatistic from "~/Dashboard/ActiveRegionStatistic";
import RealTimeStatistic from "~/Dashboard/RealTimeStatistic";
import { useSearchParams } from "react-router";
import PeriodFilter from "~/Dashboard/PeriodFilter";
import DashboardSkeleton from "~/Dashboard/DashboardSkeleton";
import LocationFilter from "~/Dashboard/LocationFilter";

export default function Dashboard() {
  const [searchParams] = useSearchParams();
  const period = searchParams.get("period") || "1";
  const location = searchParams.get("location");

  const { data, error, isLoading } = useQuery<Earthquake[]>({
    queryKey: ["fetchSeismicData", { period, location }],
    queryFn: () => fetchSeismicData({ period, location }),
  });
  if (isLoading) {
    return <DashboardSkeleton />;
  }
  if (error || !data) {
    return <div>Error loading data: {error?.message}</div>;
  }

  const locationLabel = location && location !== "global" ? `Local` : "Global";
  const title = `${locationLabel} Seismic Activity - Past ${period} Day${period === "1" ? "" : "s"}`;
  return (
    <div className="flex flex-col gap-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 *:flex-1">
        <TotalEventsStatistic events={data} />
        <AvgMagnitudeStatistic events={data} />
        <ActiveRegionStatistic events={data} />
        <RealTimeStatistic events={data} />
      </div>
      <div className="bg-white p-8 rounded-lg border border-gray-200 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row items-start justify-between">
          <h2 className="text-xl font-semibold mb-4 whitespace-nowrap text-gray-900">
            {title}
          </h2>
          <div className="flex flex-wrap w-full gap-2 md:gap-4 items-center md:justify-end">
            <LocationFilter />
            <PeriodFilter />
          </div>
        </div>
        <div className="flex flex-col md:flex-row gap-8 *:flex-1">
          <EventsByTime events={data} />
          <EventsByRegion events={data} />
        </div>
        <EventsTable events={data} />
      </div>
    </div>
  );
}
