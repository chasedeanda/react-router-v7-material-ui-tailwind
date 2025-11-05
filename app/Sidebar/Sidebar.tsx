import { NavLink } from 'react-router';

export default function Sidebar() {
  return (
    <aside className="fixed flex flex-col top-0 px-5 left-0 bg-white dark:bg-gray-900 dark:border-gray-800 text-gray-900 h-screen transition-all duration-300 ease-in-out z-50 border-r border-gray-200 w-[290px] -translate-x-full md:translate-x-0">
      <nav className="flex flex-col gap-3">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/user-settings" end>
          User Settings
        </NavLink>
        <NavLink to="/admin-settings" end>
          Admin Settings
        </NavLink>
        <NavLink to="/login" end>
          Logout
        </NavLink>
      </nav>
    </aside>
  );
}
