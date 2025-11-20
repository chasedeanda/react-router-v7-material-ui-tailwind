import type { ReactNode } from "react";
import { UserContext } from ".";
import type { User } from "~/types";

export function UserProvider({
  user,
  children,
}: {
  user: User | null;
  children: ReactNode;
}) {
  return <UserContext.Provider value={user}>{children}</UserContext.Provider>;
}
