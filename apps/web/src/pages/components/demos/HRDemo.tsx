import { HR } from '@packages/ui';
import { DemoBlock } from '../showcase';

export const HRDemo = () => (
  <div className="flex flex-col gap-4">
    <DemoBlock title="用法" className="flex-col items-stretch gap-3 text-sm">
      <div>分割线上面的内容</div>
      <HR />
      <div className="text-muted-foreground">没有标题的分割线</div>
      <HR title="分割标题" />
      <div className="text-muted-foreground">带标题的分割线，title 居中盖在线上</div>
    </DemoBlock>
  </div>
);
