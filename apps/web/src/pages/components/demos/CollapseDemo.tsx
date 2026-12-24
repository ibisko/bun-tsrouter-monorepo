import { Button, Collapse } from '@packages/ui';
import { useState } from 'react';
import { DemoBlock } from '../showcase';

export const CollapseDemo = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col gap-4">
      <DemoBlock title="open" className="flex-col gap-1">
        {/* 默认隐藏。open 控制展开和收起，两个方向都有过渡动画 */}
        <Button size="sm" variant="outline" onClick={() => setOpen(value => !value)}>
          {open ? '收起' : '展开'}
        </Button>

        <Collapse open={open}>
          <div className="p-3 text-sm text-muted-foreground">通过 open 控制的内容。</div>
        </Collapse>
      </DemoBlock>

      <DemoBlock title="className" className="flex-col gap-1">
        {/* 不写 JS 也能控制：外层加 group，Collapse 上写 group-hover 的类名 */}
        <div className="group rounded-md border border-dashed p-3">
          <div className="text-sm">鼠标悬停在这里（纯 CSS 控制）</div>
          <Collapse className="group-hover:grid-rows-[1fr] group-hover:opacity-100">
            <div className="pt-2 text-sm text-muted-foreground">悬停时才展开的内容。</div>
          </Collapse>
        </div>
      </DemoBlock>
    </div>
  );
};
