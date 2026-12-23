import { MaterialSymbolsHistory2Rounded } from '@packages/icons';
import { Button, Tooltip } from '@packages/ui';

const sides = ['top', 'right', 'bottom', 'left'] as const;

export const TooltipDemo = () => (
  <div className="flex flex-col gap-6">
    {/* 鼠标移入显示、移出消失，自带箭头；children 要是一个能接收 ref 的 DOM 元素或组件 */}
    <div className="flex flex-wrap items-center gap-6">
      {sides.map(side => (
        <Tooltip key={side} title={`side 是 ${side}`} side={side}>
          <Button variant="outline">{side}</Button>
        </Tooltip>
      ))}
    </div>

    {/* 常见的两种用法：给纯图标按钮加说明，给没有交互的文字加解释 */}
    <div className="flex flex-wrap items-center gap-6">
      <Tooltip title="历史记录">
        <Button size="icon-sm" variant="ghost" aria-label="历史记录">
          <MaterialSymbolsHistory2Rounded />
        </Button>
      </Tooltip>
      <Tooltip title="用来说明这个名词是什么意思的一段提示文字">
        <span className="cursor-help border-b border-dashed text-sm text-muted-foreground">带虚线下划线的名词</span>
      </Tooltip>
    </div>
  </div>
);
