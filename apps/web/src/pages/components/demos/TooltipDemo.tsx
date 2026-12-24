import { MaterialSymbolsHistory2Rounded } from '@packages/icons';
import { Button, Tooltip } from '@packages/ui';
import { DemoBlock } from '../showcase';

export const TooltipDemo = () => (
  <div className="flex flex-col gap-4">
    <DemoBlock title="side" className="gap-6">
      {/* 鼠标移入显示、移出消失，自带箭头；side 控制方向。children 要是能接收 ref 的 DOM 元素或组件 */}
      <Tooltip title="side 是 top" side="top">
        <Button variant="outline">top</Button>
      </Tooltip>

      <Tooltip title="side 是 right" side="right">
        <Button variant="outline">right</Button>
      </Tooltip>

      <Tooltip title="side 是 bottom" side="bottom">
        <Button variant="outline">bottom</Button>
      </Tooltip>

      <Tooltip title="side 是 left" side="left">
        <Button variant="outline">left</Button>
      </Tooltip>
    </DemoBlock>

    <DemoBlock title="常见用法" className="gap-6">
      {/* 给纯图标按钮加说明；给没有交互的文字加解释 */}
      <Tooltip title="历史记录">
        <Button size="icon-sm" variant="ghost" aria-label="历史记录">
          <MaterialSymbolsHistory2Rounded />
        </Button>
      </Tooltip>

      <Tooltip title="用来说明这个名词是什么意思的一段提示文字">
        <span className="cursor-help border-b border-dashed text-sm text-muted-foreground">带虚线下划线的名词</span>
      </Tooltip>
    </DemoBlock>
  </div>
);
