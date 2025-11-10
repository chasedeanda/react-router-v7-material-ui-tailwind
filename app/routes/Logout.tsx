import { redirect } from "react-router";

export async function action() {
  return redirect("/login", {
    headers: {
      "Set-Cookie": "user-auth=; Path=/; Max-Age=0",
    },
  });
}

export function Logout() {
  return null;
}
