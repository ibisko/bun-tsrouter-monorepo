import { createLazyRoute, useParams } from '@tanstack/react-router';
import { AppLayout } from '@/layouts/app';
import { ComponentSection } from './showcase';
import { findSection } from './sections';

// 一个组件一页，地址就是组件的 id：/button、/input ...
const ComponentPage = () => {
  const { sectionId } = useParams({ from: '/$sectionId' });
  const section = findSection(sectionId);

  return (
    <AppLayout>
      {section ? (
        <div className="mx-auto flex w-full flex-col items-center gap-6 p-4 sm:p-6">
          {/* 切换组件时整页重新挂载，示例里的状态从头开始 */}
          <ComponentSection key={section.id} {...section} />
        </div>
      ) : (
        <div className="p-4 text-sm text-muted-foreground">没有「{sectionId}」这个组件</div>
      )}
    </AppLayout>
  );
};

export const Route = createLazyRoute('/$sectionId')({
  component: ComponentPage,
});
