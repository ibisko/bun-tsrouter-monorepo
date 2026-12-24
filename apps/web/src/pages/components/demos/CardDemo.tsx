import { Button, Card } from '@packages/ui';
import { DemoBlock } from '../showcase';

export const CardDemo = () => (
  <div className="flex flex-col gap-4">
    <DemoBlock title="基础用法" className="flex-col items-stretch">
      {/* 纵向的 flex 容器（gap-2），自带圆角、边框和阴影，里面的结构自己排 */}
      <Card>
        <div className="text-base font-bold">基础卡片</div>
        <div className="text-sm text-muted-foreground">卡片里的内容，纵向依次排下来。</div>
        <Button size="sm">按钮</Button>
      </Card>
    </DemoBlock>

    <DemoBlock title="className" className="flex-col items-stretch">
      {/* className 会和默认样式合并，同名的类以传入的为准 */}
      <Card className="border-primary/40 bg-primary/10 transition-shadow hover:shadow-lg">
        <div className="text-base font-bold">自定义样式</div>
        <div className="text-sm text-muted-foreground">改背景、边框，或者加 hover 效果。</div>
        <div className="flex justify-end gap-2">
          <Button size="sm" variant="outline">
            取消
          </Button>
          <Button size="sm">确定</Button>
        </div>
      </Card>
    </DemoBlock>
  </div>
);
