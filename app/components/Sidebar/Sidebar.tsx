import { NavLink } from "react-router";
import GridViewOutlinedIcon from "@mui/icons-material/GridViewOutlined";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import MiscellaneousServicesOutlinedIcon from "@mui/icons-material/MiscellaneousServicesOutlined";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import Logo from "./Logo";
import { Form } from "react-router";

export default function Sidebar() {
  const linkClasses = ({ isActive }: { isActive: boolean }) =>
    `rounded-lg p-2 flex items-center gap-2 text-sm w-full cursor-pointer ${
      isActive
        ? "text-blue-600 font-medium bg-blue-100"
        : "text-gray-600 hover:text-gray-700 hover:bg-gray-100"
    }`;
  return (
    <aside className="fixed flex flex-col top-0 px-5 py-4 left-0 gap-8 bg-white dark:bg-gray-900 dark:border-gray-800 text-gray-900 h-screen transition-all duration-300 ease-in-out z-50 border-r border-gray-200 w-[290px] -translate-x-full md:translate-x-0">
      <Logo />
      <nav className="flex flex-col gap-2">
        <NavLink to="/" end className={linkClasses}>
          <GridViewOutlinedIcon />
          Dashboard
        </NavLink>
        <NavLink to="/user-settings" end className={linkClasses}>
          <AccountCircleOutlinedIcon />
          User Settings
        </NavLink>
        <NavLink to="/admin-settings" end className={linkClasses}>
          <MiscellaneousServicesOutlinedIcon />
          Admin Settings
        </NavLink>
        <Form method="post" action="/logout">
          <button type="submit" className={linkClasses({ isActive: false })}>
            <LogoutOutlinedIcon />
            Logout
          </button>
        </Form>
      </nav>
    </aside>
  );
}
