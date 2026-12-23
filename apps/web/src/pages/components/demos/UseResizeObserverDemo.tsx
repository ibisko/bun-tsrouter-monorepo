import { useResizeObserver } from '@packages/ui';
import { useRef, useState } from 'react';

export const UseResizeObserverDemo = () => {
  const boxRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  // 只在挂载时观察一次，ref 对应的元素在挂载时就要存在
  useResizeObserver(boxRef, entries => {
    const { width, height } = entries[0].contentRect;
    setSize({ width: Math.round(width), height: Math.round(height) });
  });

  return (
    <div ref={boxRef} className="h-24 w-48 resize overflow-auto rounded-lg border border-dashed p-3 text-sm">
      拖动右下角改变尺寸
      <div className="mt-1 text-muted-foreground">
        {size.width} × {size.height}
      </div>
    </div>
  );
};
