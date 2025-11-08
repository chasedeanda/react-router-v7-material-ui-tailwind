// Inspired by https://react-demo.tailadmin.com/analytics
import { Outlet } from "react-router";
import Sidebar from "~/Sidebar/Sidebar";
import AppHeader from "~/AppHeader/AppHeader";
import { requireAuth } from "~/middleware/auth";

export async function loader() {
  await requireAuth();
}

export default function Authenticated() {
  return (
    <main>
      <Sidebar />
      <div className="flex-1 transition-all duration-300 ease-in-out  md:ml-[290px] ">
        <AppHeader />
        <div className="bg-gray-50 dark:bg-gray-900 min-h-screen p-8">
          <Outlet />
        </div>
      </div>
    </main>
  );
}
