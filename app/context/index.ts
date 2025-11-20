import { createContext, useContext } from "react";
import type { Earthquake, User } from "~/types";

export const UserContext = createContext<User | null>(null);
export const useUserContext = () => useContext(UserContext);

export const EventContext = createContext<{
  events: Earthquake[];
  isLoading: boolean;
  error: Error | null;
  period: string;
  location: string;
  updatePeriod: (period: string) => void;
  updateLocation: (location: string) => void;
}>({
  events: [],
  isLoading: false,
  error: null,
  period: "1",
  location: "global",
  updatePeriod: () => {},
  updateLocation: () => {},
});
export const useEventContext = () => useContext(EventContext);
