import { Collapse, useDelayedHover } from '@packages/ui';
import { DemoBlock } from '../showcase';

// 触发区和面板各自绑定事件：离开触发区开始计时，300ms 内挪到面板上就取消收起
const EnterLeave = () => {
  const { open, onMouseEnter, onMouseLeave } = useDelayedHover(300);

  return (
    <div className="flex flex-col items-start gap-1">
      <div className="cursor-pointer rounded-md border px-3 py-1.5 text-sm" onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}>
        悬停我，然后挪到下面的面板上
      </div>
      <Collapse open={open}>
        <div className="rounded-md bg-popover p-3 text-sm text-popover-foreground shadow-md ring-1 ring-foreground/15" onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}>
          面板：鼠标离开 300ms 后才收起。
        </div>
      </Collapse>
    </div>
  );
};

// 只绑定 onMouseMove：鼠标一直在动就一直开着，停下来或移出 300ms 后收起
const Move = () => {
  const { open, onMouseMove } = useDelayedHover(300);

  return (
    <div className="flex flex-col items-start gap-1">
      <div className="cursor-pointer rounded-md border px-3 py-1.5 text-sm" onMouseMove={onMouseMove}>
        在我身上来回晃动鼠标
      </div>
      <Collapse open={open}>
        <div className="rounded-md bg-popover p-3 text-sm text-popover-foreground shadow-md ring-1 ring-foreground/15">面板：鼠标停止移动 300ms 后收起。</div>
      </Collapse>
    </div>
  );
};

export const UseDelayedHoverDemo = () => (
  <DemoBlock title="悬停延迟" className="max-w-sm flex-col items-start gap-4">
    <EnterLeave />
    <Move />
  </DemoBlock>
);
