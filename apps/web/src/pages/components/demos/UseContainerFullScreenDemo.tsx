import { CodemirrorEditor } from '@/components/CodemirrorEditor';
import { javascript } from '@codemirror/lang-javascript';
import { Button, useContainerFullScreen } from '@packages/ui';
import { useRef } from 'react';
import { DemoBlock } from '../showcase';

// 页面上摆出来的关键代码。下面实际跑的那份多了样式和提示文字
const code = `const boxRef = useRef<HTMLDivElement>(null);
const { isFullScreen, setFullScreenStatus } = useContainerFullScreen(boxRef);

// 全屏时被撑开的是这个 div，所以背景色要加在它身上
<div ref={boxRef} className="bg-muted">
  <span>{isFullScreen ? '现在是全屏' : '普通尺寸'}</span>
  <Button onClick={() => setFullScreenStatus(!isFullScreen)}>{isFullScreen ? '退出全屏' : '全屏'}</Button>
</div>`;

export const UseContainerFullScreenDemo = () => {
  const boxRef = useRef<HTMLDivElement>(null);
  const { isFullScreen, setFullScreenStatus } = useContainerFullScreen(boxRef);

  return (
    <DemoBlock title="用法" className="flex-col items-stretch gap-3">
      <CodemirrorEditor className="w-full overflow-hidden" height="auto" value={code} extensions={[javascript({ jsx: true, typescript: true })]} />
      {/* 全屏时被撑开的是这个 div，所以背景色要加在它身上 */}
      <div ref={boxRef} className="flex h-32 items-center justify-center gap-3 rounded-lg bg-muted p-3 text-sm">
        <span>{isFullScreen ? '现在是全屏' : '普通尺寸'}</span>
        <Button size="sm" onClick={() => setFullScreenStatus(!isFullScreen)}>
          {isFullScreen ? '退出全屏' : '全屏'}
        </Button>
        <span className="text-muted-foreground">按 Esc 也会退出</span>
      </div>
    </DemoBlock>
  );
};
