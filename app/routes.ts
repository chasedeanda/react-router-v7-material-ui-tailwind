import { type RouteConfig, index, route } from '@react-router/dev/routes';

export default [
  index('routes/home.tsx'),
  route('/.well-known/appspecific/com.chrome.devtools.json', 'routes/404.tsx'),
] satisfies RouteConfig;
