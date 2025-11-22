import { Outlet } from "react-router";
import { EventProvider } from "~/context/EventProvider";
import { useSearchParams } from "react-router";
import { useState } from "react";

export default function DashboardLayout() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [period, setPeriod] = useState(searchParams.get("period") || "1");
  const [location, setLocation] = useState(
    searchParams.get("location") || "global"
  );

  // Update context props and set filters in URL
  const updatePeriod = (p: string) => {
    setPeriod(p);
    setSearchParams({ period: p, location });
    // Enforce API restriction query 1 hour locally
    if (p === "1" && location !== "global") {
      updateLocation("global");
    }
  };

  const updateLocation = (loc: string) => {
    setLocation(loc);
    setSearchParams({ period, location: loc });
    // Enforce API restriction query 1 hour locally
    if (loc !== "global" && period === "1") {
      updatePeriod("24");
    }
  };

  return (
    <EventProvider
      period={period}
      location={location}
      updatePeriod={updatePeriod}
      updateLocation={updateLocation}
    >
      <Outlet />
    </EventProvider>
  );
}
