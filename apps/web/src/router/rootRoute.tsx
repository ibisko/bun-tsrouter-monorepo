import { Outlet, RootRoute, createRootRoute, createRouter } from '@tanstack/react-router';
import { Toaster } from 'sonner';
import { createAppRoutes } from './appRoute';

export const rootRoute: RootRoute = createRootRoute({
  component: () => (
    <>
      <Outlet />
      <Toaster position="top-center" richColors />
      {/* <TanStackRouterDevtools /> */}
    </>
  ),
  notFoundComponent: () => <div>404 not find</div>,
});

export const routeTree = rootRoute.addChildren(createAppRoutes(rootRoute));

export const router = createRouter({
  routeTree,
  context: {},
  defaultPreload: 'intent',
  scrollRestoration: true,
  defaultStructuralSharing: true,
  defaultPreloadStaleTime: 0,
});
