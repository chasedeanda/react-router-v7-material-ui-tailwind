import { Outlet } from 'react-router';
import GitHubIcon from '@mui/icons-material/GitHub';
import TopographyIcon from '~/assets/topography.svg';

export default function UnauthenticatedLayout() {
  return (
    <main className="bg-white dark:bg-gray-900 min-h-screen">
      <div className="flex h-screen">
        <div className="bg-white flex-1 px-4 md:px-24 h-full flex flex-col gap-8 justify-center">
          <Outlet />
        </div>
        <div
          className="hidden md:flex flex-col bg-blue-900 flex-1 items-center justify-center gap-4 px-4 relative"
          style={{
            backgroundImage: `url(${TopographyIcon})`,
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
            backgroundSize: 'cover',
          }}
        >
          <h2 className="text-3xl text-white text-center">
            Seismic Activity Dashboard
          </h2>
          <div className="text-gray-400">
            <a href="https://github.com/chasedeanda" className="flex gap-1">
              <GitHubIcon />
              @chasedeanda
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
