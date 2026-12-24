import { CodemirrorEditor } from '@/components/CodemirrorEditor';
import { javascript } from '@codemirror/lang-javascript';
import { Button, useRaf } from '@packages/ui';
import { useState } from 'react';
import { DemoBlock } from '../showcase';

// 页面上摆出来的关键代码。下面实际跑的那份多了计数的逻辑
const code = `// 同一帧内调用多次 schedule，只会在下一帧执行一次回调
const update = useRaf(() => setRunCount(count => count + 1));

<div>
  <Button
    onClick={() => {
      setCallCount(count => count + 100);
      for (let index = 0; index < 100; index++) update();
    }}>
    一次性调用 100 次
  </Button>
  <span>调用了 {callCount} 次，回调实际执行了 {runCount} 次</span>
</div>`;

export const UseRafDemo = () => {
  const [callCount, setCallCount] = useState(0);
  const [runCount, setRunCount] = useState(0);

  // 同一帧内调用多次 schedule，只会在下一帧执行一次回调
  const update = useRaf(() => setRunCount(count => count + 1));

  return (
    <DemoBlock title="用法" className="flex-col items-stretch gap-3">
      <CodemirrorEditor className="w-full overflow-hidden" height="auto" value={code} extensions={[javascript({ jsx: true, typescript: true })]} />
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <Button
          size="sm"
          onClick={() => {
            setCallCount(count => count + 100);
            for (let index = 0; index < 100; index++) update();
          }}>
          一次性调用 100 次
        </Button>
        <span className="text-muted-foreground">
          调用了 {callCount} 次，回调实际执行了 {runCount} 次
        </span>
      </div>
    </DemoBlock>
  );
};
