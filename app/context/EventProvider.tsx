import { useState, useEffect, type ReactNode } from "react";
import { EventContext } from ".";
import { useQuery } from "@tanstack/react-query";
import type { Earthquake, SocketResponse } from "~/types";
import { fetchSeismicData } from "~/queries";
import { useWebSocket } from "~/hooks/useWebSocket";

export function EventProvider({
  period,
  location,
  updatePeriod,
  updateLocation,
  children,
}: {
  period: string;
  location: string;
  updatePeriod: (period: string) => void;
  updateLocation: (location: string) => void;
  children: ReactNode;
}) {
  const { data, error, isLoading } = useQuery<Earthquake[]>({
    queryKey: ["fetchSeismicData", { period, location }],
    queryFn: () => fetchSeismicData({ period, location }),
  });

  // Keep events in sync if API data changes
  useEffect(() => {
    if (data) {
      setEvents(data);
    }
  }, [data]);

  const [events, setEvents] = useState<Earthquake[]>(data || []);

  const handleSocketMessage = (response: SocketResponse) => {
    const { data, action } = response;
    const event: Earthquake = {
      id: data.id,
      magnitude: data.properties.mag,
      depth: data.properties.depth,
      region: data.properties.flynn_region,
      time: new Date(data.properties.time).toISOString(),
      latitude: data.properties.lat,
      longitude: data.properties.lon,
    };

    if (action === "create") {
      setEvents((prevEvents) => [event, ...prevEvents]);
      console.log("added event: ", event);
    } else {
      setEvents((prevEvents) =>
        prevEvents.map((prevEvent: Earthquake) => {
          if (event.id === prevEvent.id) {
            return event;
          }
          return prevEvent;
        })
      );
      console.log("updated event: ", event);
    }
  };

  useWebSocket(
    "wss://www.seismicportal.eu/standing_order/websocket",
    handleSocketMessage
  );

  return (
    <EventContext.Provider
      value={{
        events,
        error,
        isLoading,
        location,
        period,
        updatePeriod,
        updateLocation,
      }}
    >
      {children}
    </EventContext.Provider>
  );
}
