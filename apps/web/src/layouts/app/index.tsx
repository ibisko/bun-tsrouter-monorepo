import { useEffect, useRef } from 'react';
import { createLazyRoute, Outlet, useLocation } from '@tanstack/react-router';
import { ShowcaseNav } from '@/pages/components/showcase';
import { sectionGroups } from '@/pages/components/sections';

const MainLayout = () => {
  // 右侧面板是不换的滚动容器，切换组件后要回到顶部，不然会停在上一个组件的滚动位置
  const panelRef = useRef<HTMLDivElement>(null);
  const pathname = useLocation({ select: location => location.pathname });
  useEffect(() => {
    panelRef.current?.scrollTo(0, 0);
  }, [pathname]);

  return (
    // 窄屏上下排（导航在上），宽屏左右排
    <div className="flex h-screen flex-col overflow-hidden bg-background lg:flex-row">
      <ShowcaseNav groups={sectionGroups} />

      {/* 右侧面板 */}
      <div ref={panelRef} className="relative min-h-0 min-w-0 flex-1 overflow-y-auto overflow-x-hidden">
        <Outlet />
      </div>
    </div>
  );
};

export const Route = createLazyRoute('/app')({
  component: MainLayout,
});
