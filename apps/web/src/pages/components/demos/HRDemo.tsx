import { HR } from '@packages/ui';

export const HRDemo = () => (
  <div className="flex flex-col gap-3 text-sm">
    <div>上面的内容</div>
    <HR />
    <div className="text-muted-foreground">没有标题的分割线</div>
    <HR title="分割标题" />
    <div className="text-muted-foreground">带标题的分割线，title 居中盖在线上</div>
  </div>
);
