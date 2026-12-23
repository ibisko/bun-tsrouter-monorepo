import { createLazyRoute, useParams } from '@tanstack/react-router';
import { ComponentSection } from './showcase';
import { findSection } from './sections';

// 一个组件一页：/app/components/button、/app/components/input ...
const ComponentPage = () => {
  const { sectionId } = useParams({ from: '/app/components/$sectionId' });
  const section = findSection(sectionId);

  if (!section) {
    return <div className="p-4 text-sm text-muted-foreground">没有「{sectionId}」这个组件</div>;
  }

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 p-4 sm:p-6">
      {/* 切换组件时把「查看代码」的展开状态重置掉 */}
      <ComponentSection key={section.id} {...section} />
    </div>
  );
};

export const Route = createLazyRoute('/app/components/$sectionId')({
  component: ComponentPage,
});
