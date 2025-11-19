import {
  type RouteConfig,
  index,
  route,
  layout,
} from "@react-router/dev/routes";

export default [
  layout("layouts/Unauthenticated.tsx", [
    route("login", "routes/Login.tsx"),
    route("forgot-password", "routes/ForgotPassword.tsx"),
    route("logout", "routes/Logout.tsx"),
  ]),
  layout("layouts/Authenticated.tsx", [
    layout("dashboard/Dashboard.layout.tsx", [
      index("dashboard/Dashboard.tsx"),
    ]),
    route("user-settings", "routes/UserSettings.tsx"),
    route("admin-settings", "routes/AdminSettings.tsx"),
  ]),
  route("*", "routes/404.tsx"),
] satisfies RouteConfig;
