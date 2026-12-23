import { Button, Popover } from '@packages/ui';
import { useState } from 'react';

const sides = ['top', 'right', 'bottom', 'left'] as const;

export const PopoverDemo = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col gap-6">
      {/* side / align / offset 决定弹出位置，showArrow 显示箭头；点击弹层外部关闭 */}
      <div className="flex flex-wrap gap-3">
        {sides.map(side => (
          <Popover key={side} side={side} showArrow trigger={<Button variant="outline">{side}</Button>}>
            <div className="rounded-md bg-popover p-2 text-sm">side 是 {side}</div>
          </Popover>
        ))}
      </div>

      {/* 弹层里可以放交互内容，在里面点击、输入都不会关闭它 */}
      <Popover trigger={<Button>弹层里放交互内容</Button>} className="w-64">
        <div className="flex flex-col gap-2 p-2 text-sm">
          <div className="font-bold">弹层内部</div>
          <div>在弹层里点击不会关闭它。</div>
          <Button size="sm" onClick={() => setCount(value => value + 1)}>
            点了 {count} 次
          </Button>
        </div>
      </Popover>
    </div>
  );
};
