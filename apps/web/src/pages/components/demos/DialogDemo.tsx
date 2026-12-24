import { Button, Dialog } from '@packages/ui';
import { useState } from 'react';
import { DemoBlock } from '../showcase';

export const DialogDemo = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col gap-4">
      <DemoBlock title="基础用法" className="flex-col items-start gap-3">
        {/* 最简单的用法：只传 trigger，点击打开，点遮罩关闭 */}
        <Dialog title="最简单的用法" trigger={<Button>trigger 打开</Button>}>
          <div className="text-sm">点击外面的遮罩关闭。</div>
        </Dialog>
      </DemoBlock>

      <DemoBlock title="受控" className="flex-col items-start gap-3">
        {/* open + onChange，可以由外部打开和关闭 */}
        <Button variant="secondary" onClick={() => setOpen(true)}>
          外部按钮打开
        </Button>

        <Dialog title="受控对话框" trigger={<Button variant="outline">trigger 打开</Button>} open={open} onChange={setOpen}>
          <div className="text-sm">open 和 onChange 由外部控制。</div>
          <Button size="sm" onClick={() => setOpen(false)}>
            关闭
          </Button>
        </Dialog>
      </DemoBlock>

      <DemoBlock title="unuseDefaultWrapper" className="flex-col items-start gap-3">
        {/* 不带默认面板，内容完全自己排 */}
        <Dialog unuseDefaultWrapper trigger={<Button variant="ghost">自定义面板</Button>}>
          <div className="flex w-80 flex-col gap-2 rounded-2xl bg-popover p-6 text-popover-foreground shadow-2xl">
            <div className="text-xl font-black">自定义面板</div>
            <div className="text-sm text-muted-foreground">没有默认的面板样式。</div>
          </div>
        </Dialog>
      </DemoBlock>
    </div>
  );
};
