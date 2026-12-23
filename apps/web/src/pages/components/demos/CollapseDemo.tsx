import { Button, Collapse } from '@packages/ui';
import { useState } from 'react';

export const CollapseDemo = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col gap-5">
      {/* Collapse 默认占满一行宽度，用外层容器限制它 */}
      <div className="flex max-w-sm flex-col items-start gap-1">
        <Button size="sm" variant="outline" onClick={() => setOpen(value => !value)}>
          {open ? '收起' : '展开'}
        </Button>
        <Collapse open={open}>
          <div className="p-3 text-sm text-muted-foreground">通过 open 控制，展开和收起都有过渡动画。</div>
        </Collapse>
      </div>

      {/* 不写 JS 也能控制：外层加 group，Collapse 上写 group-hover 的类名 */}
      <div className="group rounded-md border border-dashed p-3">
        <div className="text-sm">鼠标悬停在这里（纯 CSS 控制）</div>
        <Collapse className="group-hover:grid-rows-[1fr] group-hover:opacity-100">
          <div className="pt-2 text-sm text-muted-foreground">className 传 group-hover:grid-rows-[1fr] group-hover:opacity-100 即可</div>
        </Collapse>
      </div>
    </div>
  );
};
