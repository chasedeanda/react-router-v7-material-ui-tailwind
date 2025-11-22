import { redirect } from "react-router";
import type { User } from "~/types";

export const requireAuth = () => {
  // Check for user-auth cookie
  const cookieHeader = document.cookie || "";
  const cookies = Object.fromEntries(
    cookieHeader.split("; ").map((cookieStr) => cookieStr.split("="))
  );
  const user: User = JSON.parse(cookies["user-auth"] || "null");

  if (!user || !user.authToken) {
    throw redirect(`/login`);
  }

  // Return user for context provider
  return { user };
};
