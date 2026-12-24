import { Button, Popover } from '@packages/ui';
import { useState } from 'react';
import { DemoBlock } from '../showcase';

export const PopoverDemo = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col gap-4">
      <DemoBlock title="side">
        {/* side / align / offset 决定弹出位置，showArrow 显示箭头；点击弹层外部关闭 */}
        <Popover side="top" showArrow trigger={<Button variant="outline">top</Button>}>
          <div className="rounded-md bg-popover p-2 text-sm">side 是 top</div>
        </Popover>

        <Popover side="right" showArrow trigger={<Button variant="outline">right</Button>}>
          <div className="rounded-md bg-popover p-2 text-sm">side 是 right</div>
        </Popover>

        <Popover side="bottom" showArrow trigger={<Button variant="outline">bottom</Button>}>
          <div className="rounded-md bg-popover p-2 text-sm">side 是 bottom</div>
        </Popover>

        <Popover side="left" showArrow trigger={<Button variant="outline">left</Button>}>
          <div className="rounded-md bg-popover p-2 text-sm">side 是 left</div>
        </Popover>
      </DemoBlock>

      <DemoBlock title="弹层里放交互内容" className="flex-col items-start gap-3">
        {/* 在弹层里点击、输入都不会关闭它 */}
        <Popover trigger={<Button>弹层里放交互内容</Button>} className="w-64">
          <div className="flex flex-col gap-2 p-2 text-sm">
            <div className="font-bold">弹层内部</div>
            <div>在弹层里点击不会关闭它。</div>
            <Button size="sm" onClick={() => setCount(value => value + 1)}>
              点了 {count} 次
            </Button>
          </div>
        </Popover>
      </DemoBlock>
    </div>
  );
};
