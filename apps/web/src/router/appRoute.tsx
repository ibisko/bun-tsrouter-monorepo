import { userActions } from '@/stores/user';
import { RootRoute, createRoute, redirect } from '@tanstack/react-router';

export const createAppRoute = (rootRoute: RootRoute) => {
  const appRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/app',
    async beforeLoad(ctx) {
      try {
        await userActions.initUserInfo();
      } catch (error) {
        throw redirect({ to: '/', replace: true });
      }
      // 重定向
      if (/^\/app\/?$/.test(ctx.location.pathname)) {
        throw redirect({ to: '/app/components', replace: true });
      }
    },
    notFoundComponent: () => <div>404 not find</div>,
  }).lazy(() => import('@/layouts/app').then(r => r.Route));

  // /app/components 本身没有内容，跳到第一个组件。
  // sections 里带着全部示例，所以不在文件顶部 import，否则登录页也要把它们一起加载下来
  const componentsRoute = createRoute({
    getParentRoute: () => appRoute,
    path: '/components',
    async beforeLoad() {
      const { flatSections } = await import('@/pages/components/sections');
      throw redirect({ to: '/app/components/$sectionId', params: { sectionId: flatSections[0].id }, replace: true });
    },
  });

  // 每个组件一个地址：/app/components/button、/app/components/input ...
  const componentRoute = createRoute({
    getParentRoute: () => appRoute,
    path: '/components/$sectionId',
  }).lazy(() => import('@/pages/components').then(r => r.Route));

  return appRoute.addChildren([componentsRoute, componentRoute]);
};
