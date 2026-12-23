import { Button, useInitial } from '@packages/ui';
import { useState } from 'react';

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
    <div className="flex flex-wrap items-center gap-3 text-sm">
      <span>
        第 {round + 1} 次初始化完成于 {time}
      </span>
      <Button size="sm" variant="outline" onClick={() => setRound(value => value + 1)}>
        改变 deps 重新执行
      </Button>
    </div>
  );
};
