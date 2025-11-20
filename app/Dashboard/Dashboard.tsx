import EventsTable from "~/Dashboard/EventsTable";
import EventsByTime from "~/Dashboard/EventsByTime";
import EventsByRegion from "~/Dashboard/EventsByRegion";
import TotalEventsStatistic from "~/Dashboard/TotalEventsStatistic";
import AvgMagnitudeStatistic from "~/Dashboard/AvgMagnitudeStatistic";
import ActiveRegionStatistic from "~/Dashboard/ActiveRegionStatistic";
import RealTimeStatistic from "~/Dashboard/RealTimeStatistic";
import PeriodFilter from "~/Dashboard/PeriodFilter";
import LocationFilter from "~/Dashboard/LocationFilter";
import { useEventContext } from "~/context";
import DashboardSkeleton from "~/Dashboard/DashboardSkeleton";
import { useSeismicCharts } from "~/hooks/useSeismicCharts";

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

  if (isLoading) {
    return <DashboardSkeleton />;
  }
  if (error || !events) {
    return <div>Error loading data: {error?.message}</div>;
  }
  const locationLabel = location && location !== "global" ? `Local` : "Global";
  const days = parseInt(period, 10) / 24;
  const periodLabel =
    days >= 1 ? `${days} Day${days === 1 ? "" : "s"}` : `Hour`;
  const title = `${locationLabel} Seismic Activity - Past ${periodLabel}`;

  return (
    <div className="flex flex-col gap-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 *:flex-1">
        <TotalEventsStatistic data={metrics.totalEvents} />
        <AvgMagnitudeStatistic
          data={metrics.avgMagnitude}
          trend={metrics.trends.magnitudeTrend}
        />
        <ActiveRegionStatistic
          data={metrics.mostActiveRegion}
          totalCount={metrics.totalRegions}
        />
        <RealTimeStatistic
          data={metrics.realTimeEvents}
          trend={metrics.trends.eventTrend}
        />
      </div>
      <div className="bg-white p-8 rounded-lg border border-gray-200 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row items-start justify-between">
          <h2 className="text-xl font-semibold mb-4 whitespace-nowrap text-gray-900">
            {title}
          </h2>
          <div className="flex flex-wrap w-full gap-2 md:gap-4 items-center md:justify-end">
            <LocationFilter location={location} onChange={updateLocation} />
            <PeriodFilter period={period} onChange={updatePeriod} />
          </div>
        </div>
        <div className="flex flex-col md:flex-row gap-8 *:flex-1">
          <EventsByTime data={byTime} />
          <EventsByRegion data={byRegion} />
        </div>
        <EventsTable events={events} />
      </div>
    </div>
  );
}
