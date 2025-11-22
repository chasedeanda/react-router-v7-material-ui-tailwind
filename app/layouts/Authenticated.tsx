// Inspired by https://react-demo.tailadmin.com/analytics
import { Outlet, type LoaderFunction } from "react-router";
import Sidebar from "~/components/Sidebar/Sidebar";
import AppHeader from "~/components/AppHeader/AppHeader";
import { requireAuth } from "~/middleware/auth";
import { UserProvider } from "~/context/UserProvider";
import { useLoaderData } from "react-router";

// Check for user auth on each page load
export const loader: LoaderFunction = async ({
  request,
}: {
  request: Request;
}) => {
  const userData = await requireAuth({ request });
  return userData;
};

export default function Authenticated() {
  const { user } = useLoaderData();
  return (
    <UserProvider user={user}>
      <main>
        <Sidebar />
        <div className="flex-1 transition-all duration-300 ease-in-out  md:ml-[290px] ">
          <AppHeader />
          <div className="bg-gray-50 dark:bg-gray-900 min-h-screen p-8">
            <Outlet />
          </div>
        </div>
      </main>
    </UserProvider>
  );
}
