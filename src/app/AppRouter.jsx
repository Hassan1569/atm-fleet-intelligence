import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import AppShell from '../components/layout/AppShell';
import { routes } from '../routes/routes';

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    children: routes.map((route) => ({
      path: route.path === '/' ? '' : route.path.replace(/^\//, ''),
      element: route.element,
    })),
  },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}