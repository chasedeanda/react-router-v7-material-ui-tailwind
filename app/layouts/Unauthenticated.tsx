import { Outlet } from 'react-router';

export default function UnauthenticatedLayout() {
  return (
    <main className="bg-gray-200 dark:bg-gray-900 min-h-screen">
      <div>
        <Outlet />
      </div>
    </main>
  );
}
