import { CodemirrorEditor } from '@/components/CodemirrorEditor';
import { javascript } from '@codemirror/lang-javascript';
import { Input, useThrottle } from '@packages/ui';
import { useState } from 'react';
import { DemoBlock } from '../showcase';

// 页面上摆出来的关键代码。下面实际跑的那份多了计数的逻辑
const code = `// 1 秒内最多执行一次；默认开头和结尾各触发一次（lodash 的 leading / trailing）
const throttledSearch = useThrottle((value: string) => {
  setKeyword(value);
}, 1000);

<div>
  <Input placeholder="随便输入点什么" onChange={event => throttledSearch(event.target.value)} />
  <div>节流后的关键词：{keyword || '-'}</div>
</div>`;

export const UseThrottleDemo = () => {
  const [keyword, setKeyword] = useState('');
  const [inputCount, setInputCount] = useState(0);
  const [throttleCount, setThrottleCount] = useState(0);

  // 1 秒内最多执行一次；默认开头和结尾各触发一次（lodash 的 leading / trailing）
  const throttledSearch = useThrottle((value: string) => {
    setKeyword(value);
    setThrottleCount(count => count + 1);
  }, 1000);

  return (
    <DemoBlock title="用法" className="flex-col items-stretch gap-3">
      <CodemirrorEditor className="w-full overflow-hidden" height="auto" value={code} extensions={[javascript({ jsx: true, typescript: true })]} />
      <div className="flex flex-col gap-3 text-sm">
        <Input
          placeholder="随便输入点什么"
          onChange={event => {
            setInputCount(count => count + 1);
            throttledSearch(event.target.value);
          }}
        />
        <div className="text-muted-foreground">
          输入事件 {inputCount} 次，节流后只执行了 {throttleCount} 次
        </div>
        <div>节流后的关键词：{keyword || '-'}</div>
      </div>
    </DemoBlock>
  );
};
