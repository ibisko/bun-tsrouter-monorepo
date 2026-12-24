import { CodemirrorEditor } from '@/components/CodemirrorEditor';
import { javascript } from '@codemirror/lang-javascript';
import { Button, Input, useMergedRefs } from '@packages/ui';
import { useEffect, useRef, useState, type Ref } from 'react';
import { DemoBlock } from '../showcase';

// 页面上摆出来的关键代码。下面实际跑的那份多了计数的逻辑
const code = `// 子组件：自己要用 ref 绑定原生事件，同时还得把 DOM 交给父组件传进来的 ref
const CountInput = ({ inputRef }: { inputRef: Ref<HTMLInputElement> }) => {
  const innerRef = useRef<HTMLInputElement>(null);
  // 两个 ref 合并成一个，挂载后 DOM 会同时分发给它们
  const ref = useMergedRefs(innerRef, inputRef);

  useEffect(() => {
    // 用 innerRef.current 拿到 DOM，绑定原生事件
    // ...
  }, []);

  return <Input ref={ref} />;
};

// 父组件：自己的 ref 传给子组件，用来拿到 DOM 做 focus
const domRef = useRef<HTMLInputElement>(null);

<div>
  <CountInput inputRef={domRef} />
  <Button onClick={() => domRef.current?.focus()}>父组件聚焦</Button>
</div>`;

// 子组件自己要用 ref 绑定原生事件，同时还得把 DOM 交给父组件传进来的 ref
const CountInput = ({ inputRef }: { inputRef: Ref<HTMLInputElement> }) => {
  const innerRef = useRef<HTMLInputElement>(null);
  // 两个 ref 合并成一个，挂载后 DOM 会同时分发给它们
  const ref = useMergedRefs(innerRef, inputRef);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const element = innerRef.current;
    if (!element) return;
    const onKeyDown = () => setCount(value => value + 1);
    element.addEventListener('keydown', onKeyDown);
    return () => element.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="flex items-center gap-2">
      <Input ref={ref} placeholder="在这里敲键盘" />
      <span className="text-xs whitespace-nowrap text-muted-foreground">敲了 {count} 次</span>
    </div>
  );
};

export const UseMergedRefsDemo = () => {
  // 父组件的 ref：用来拿到 DOM 做 focus
  const domRef = useRef<HTMLInputElement>(null);

  return (
    <DemoBlock title="用法" className="flex-col items-stretch gap-3">
      <CodemirrorEditor className="w-full overflow-hidden" height="auto" value={code} extensions={[javascript({ jsx: true, typescript: true })]} />
      <div className="flex flex-wrap items-center gap-3">
        <CountInput inputRef={domRef} />
        <Button size="sm" variant="outline" onClick={() => domRef.current?.focus()}>
          父组件聚焦
        </Button>
      </div>
    </DemoBlock>
  );
};
