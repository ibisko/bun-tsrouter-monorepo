import { CodemirrorEditor } from '@/components/CodemirrorEditor';
import { javascript } from '@codemirror/lang-javascript';
import { Button, useInitial } from '@packages/ui';
import { useState } from 'react';
import { DemoBlock } from '../showcase';

// 页面上摆出来的关键代码
const code = `// 挂载时执行一次，deps 变化时再执行；拿不到回调的返回值，所以不能像 useEffect 那样返回清理函数
useInitial(() => {
  setTime('加载中…');
  fetchTime().then(setTime);
}, [round]);

<div>
  <span>第 {round + 1} 次初始化完成于 {time}</span>
  <Button onClick={() => setRound(value => value + 1)}>改变 deps 重新执行</Button>
</div>`;

const fetchTime = () => new Promise<string>(resolve => setTimeout(() => resolve(new Date().toLocaleTimeString()), 500));

export const UseInitialDemo = () => {
  const [round, setRound] = useState(0);
  const [time, setTime] = useState('加载中…');

  // 挂载时执行一次，deps 变化时再执行；拿不到回调的返回值，所以不能像 useEffect 那样返回清理函数
  useInitial(() => {
    setTime('加载中…');
    fetchTime().then(setTime);
  }, [round]);

  return (
    <DemoBlock title="用法" className="flex-col items-stretch gap-3">
      <CodemirrorEditor className="w-full overflow-hidden" height="auto" value={code} extensions={[javascript({ jsx: true, typescript: true })]} />
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <span>
          第 {round + 1} 次初始化完成于 {time}
        </span>
        <Button size="sm" variant="outline" onClick={() => setRound(value => value + 1)}>
          改变 deps 重新执行
        </Button>
      </div>
    </DemoBlock>
  );
};
