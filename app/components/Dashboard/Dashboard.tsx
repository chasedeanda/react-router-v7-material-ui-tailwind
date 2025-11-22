import EventsTable from "~/components/Dashboard/EventsTable";
import EventsByTime from "~/components/Dashboard/EventsByTime";
import EventsByRegion from "~/components/Dashboard/EventsByRegion";
import TotalEventsStatistic from "~/components/Dashboard/TotalEventsStatistic";
import AvgMagnitudeStatistic from "~/components/Dashboard/AvgMagnitudeStatistic";
import ActiveRegionStatistic from "~/components/Dashboard/ActiveRegionStatistic";
import RealTimeStatistic from "~/components/Dashboard/RealTimeStatistic";
import PeriodFilter from "~/components/Dashboard/PeriodFilter";
import LocationFilter from "~/components/Dashboard/LocationFilter";
import { useEventContext } from "~/context";
import DashboardSkeleton from "~/components/Dashboard/DashboardSkeleton";
import { useSeismicCharts } from "~/hooks/useSeismicCharts";
import RegionsTable from "~/components/Dashboard/RegionsTable";
import { HeaderPortal } from "~/components/AppHeader/HeaderPortal";
import StarIcon from "@mui/icons-material/Star";

export default function Dashboard() {
  const {
    events,
    isLoading,
    error,
    updatePeriod,
    updateLocation,
    location,
    period,
  } = useEventContext();

  const { byRegion, byTime, metrics } = useSeismicCharts(events || []);
  const locationLabel = location && location !== "global" ? `Local` : "Global";
  const days = parseInt(period, 10) / 24;
  const periodLabel =
    days >= 1 ? `${days.toFixed(0)} Day${days === 1 ? "" : "s"}` : `Hour`;
  const title = `${locationLabel} Seismic Activity - Past ${periodLabel}`;

  if (error || !events) {
    return <div>Error loading data: {error?.message}</div>;
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center gap-1">
        <StarIcon />
        <h1 className="text-xl font-semibold">{title}</h1>
      </div>
      <HeaderPortal>
        <div className="flex w-full gap-2 md:gap-4 items-center md:justify-end">
          <LocationFilter location={location} onChange={updateLocation} />
          <PeriodFilter period={period} onChange={updatePeriod} />
        </div>
      </HeaderPortal>

      {isLoading ? (
        <DashboardSkeleton />
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 *:flex-1">
            <TotalEventsStatistic data={metrics.totalEvents} />
            <AvgMagnitudeStatistic
              data={metrics.avgMagnitude}
              trend={metrics.trends.magnitudeTrend}
            />
            <ActiveRegionStatistic
              data={metrics.mostActiveRegion}
              totalCount={byRegion.length}
            />
            <RealTimeStatistic
              data={metrics.realTimeEvents}
              trend={metrics.trends.eventTrend}
            />
          </div>
          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex-1 bg-white border border-gray-200 rounded-lg">
              <EventsByTime data={byTime} />
            </div>
            <div className="flex-1 bg-white border border-gray-200 rounded-lg">
              <EventsByRegion data={byRegion} />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 bg-white border border-gray-200 rounded-lg pt-4">
              <EventsTable events={events} />
            </div>
            <div className=" bg-white border border-gray-200 rounded-lg pt-4">
              <RegionsTable regions={byRegion} />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
