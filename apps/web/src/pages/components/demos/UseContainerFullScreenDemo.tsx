import { Button, useContainerFullScreen } from '@packages/ui';
import { useRef } from 'react';

export const UseContainerFullScreenDemo = () => {
  const boxRef = useRef<HTMLDivElement>(null);
  const { isFullScreen, setFullScreenStatus } = useContainerFullScreen(boxRef);

  return (
    // 全屏时被撑开的是这个 div，所以背景色要加在它身上
    <div ref={boxRef} className="flex h-32 items-center justify-center gap-3 rounded-lg bg-muted p-3 text-sm">
      <span>{isFullScreen ? '现在是全屏' : '普通尺寸'}</span>
      <Button size="sm" onClick={() => setFullScreenStatus(!isFullScreen)}>
        {isFullScreen ? '退出全屏' : '全屏'}
      </Button>
      <span className="text-muted-foreground">按 Esc 也会退出</span>
    </div>
  );
};
