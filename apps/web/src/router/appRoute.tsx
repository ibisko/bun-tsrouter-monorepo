import { RootRoute, createRoute, redirect } from '@tanstack/react-router';

/**
 * 跳到第一个组件。
 * sections 里带着全部示例，所以用到时再 import，不然首屏也要把它们一起加载下来
 */
const redirectToFirstSection = async () => {
  const { flatSections } = await import('@/pages/components/sections');
  throw redirect({ to: '/$sectionId', params: { sectionId: flatSections[0].id }, replace: true });
};

/** 组件示范的路由，全部拍平，直接挂在根路由下 */
export const createAppRoutes = (rootRoute: RootRoute) => {
  // / 本身没有内容，进来直接跳到第一个组件
  const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/',
    beforeLoad: redirectToFirstSection,
  });

  // 每个组件一个地址，不再分级：/button、/input ...
  const componentRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/$sectionId',
  }).lazy(() => import('@/pages/components').then(r => r.Route));

  return [indexRoute, componentRoute] as const;
};
