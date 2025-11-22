import {
  type RouteConfig,
  index,
  route,
  layout,
} from "@react-router/dev/routes";

export default [
  layout("layouts/Unauthenticated.tsx", [
    route("login", "components/Login/Login.tsx"),
    route("forgot-password", "components/ForgotPassword/ForgotPassword.tsx"),
    route("logout", "components/Login/Logout.tsx"),
  ]),
  layout("layouts/Authenticated.tsx", [
    layout("components/Dashboard/Dashboard.layout.tsx", [
      index("components/Dashboard/Dashboard.tsx"),
    ]),
    route("user-settings", "components/Admin/UserSettings.tsx"),
    route("admin-settings", "components/Admin/AdminSettings.tsx"),
  ]),
  route("*", "components/404.tsx"),
] satisfies RouteConfig;
