import { CodemirrorEditor } from '@/components/CodemirrorEditor';
import { javascript } from '@codemirror/lang-javascript';
import { Input, useDebounce } from '@packages/ui';
import { useState } from 'react';
import { DemoBlock } from '../showcase';

// 页面上摆出来的关键代码。下面实际跑的那份多了计数的逻辑
const code = `// 停止输入 500ms 后才执行；回调用的是最新一次渲染的闭包，卸载时会自动 cancel
const debouncedSearch = useDebounce((value: string) => {
  setKeyword(value);
}, 500);

<div>
  <Input placeholder="随便输入点什么" onChange={event => debouncedSearch(event.target.value)} />
  <div>防抖后的关键词：{keyword || '-'}</div>
</div>`;

export const UseDebounceDemo = () => {
  const [keyword, setKeyword] = useState('');
  const [inputCount, setInputCount] = useState(0);
  const [debounceCount, setDebounceCount] = useState(0);

  // 停止输入 500ms 后才执行；回调用的是最新一次渲染的闭包，卸载时会自动 cancel
  const debouncedSearch = useDebounce((value: string) => {
    setKeyword(value);
    setDebounceCount(count => count + 1);
  }, 500);

  return (
    <DemoBlock title="用法" className="flex-col items-stretch gap-3">
      <CodemirrorEditor className="w-full overflow-hidden" height="auto" value={code} extensions={[javascript({ jsx: true, typescript: true })]} />
      <div className="flex flex-col gap-3 text-sm">
        <Input
          placeholder="随便输入点什么"
          onChange={event => {
            setInputCount(count => count + 1);
            debouncedSearch(event.target.value);
          }}
        />
        <div className="text-muted-foreground">
          输入事件 {inputCount} 次，防抖后只执行了 {debounceCount} 次
        </div>
        <div>防抖后的关键词：{keyword || '-'}</div>
      </div>
    </DemoBlock>
  );
};
