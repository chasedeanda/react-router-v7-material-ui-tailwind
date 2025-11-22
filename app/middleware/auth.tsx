import { redirect } from "react-router";
import type { User } from "~/types";

export const requireAuth = ({ request }: { request: Request }) => {
  // Check for user-auth cookie
  const cookieHeader = request.headers.get("cookie") || "";
  const cookies = Object.fromEntries(
    cookieHeader.split("; ").map((cookieStr) => cookieStr.split("="))
  );
  const user: User = JSON.parse(cookies["user-auth"] || "null");

  if (!user || !user.authToken) {
    return redirect(`/login`);
  }

  // Return user for context provider
  return { user };
};
