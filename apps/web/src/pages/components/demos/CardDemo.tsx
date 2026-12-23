import { Button, Card } from '@packages/ui';

export const CardDemo = () => (
  <div className="grid gap-4 sm:grid-cols-2">
    <Card>
      <div className="text-base font-bold">基础卡片</div>
      <div className="text-sm text-muted-foreground">Card 是一个纵向的 flex 容器（gap-2），自带圆角、边框和阴影，内部结构自己排。</div>
      <div>
        <Button size="sm">按钮</Button>
      </div>
    </Card>

    {/* className 会和默认样式合并，同名的类以传入的为准 */}
    <Card className="border-primary/40 bg-primary/10 transition-shadow hover:shadow-lg">
      <div className="flex items-center justify-between">
        <div className="text-base font-bold">自定义样式</div>
        <span className="rounded-full bg-primary px-2 py-0.5 text-xs text-primary-foreground">新</span>
      </div>
      <div className="text-sm text-muted-foreground">通过 className 改背景、边框，或者加 hover 效果。</div>
      <div className="flex justify-end gap-2">
        <Button size="sm" variant="outline">
          取消
        </Button>
        <Button size="sm">确定</Button>
      </div>
    </Card>
  </div>
);
