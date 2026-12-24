import { CodemirrorEditor } from '@/components/CodemirrorEditor';
import { javascript } from '@codemirror/lang-javascript';
import { useIntersectionObserver } from '@packages/ui';
import { DemoBlock } from '../showcase';

// 页面上摆出来的关键代码。下面实际跑的那份多了样式
const code = `// once 默认是 true：进入视口触发一次后就不再观察；这里要反复观察，所以关掉
const { ref, isIntersecting } = useIntersectionObserver<HTMLDivElement>({ once: false });

// 把 ref 放在要观察的元素上
<div ref={ref}>{isIntersecting ? '哨兵进入视口了' : '哨兵还在视口外'}</div>`;

export const UseIntersectionObserverDemo = () => {
  // once 默认是 true：进入视口触发一次后就不再观察；这里要反复观察，所以关掉
  const { ref, isIntersecting } = useIntersectionObserver<HTMLDivElement>({ once: false });

  return (
    <DemoBlock title="用法" className="flex-col items-stretch gap-3">
      <CodemirrorEditor className="w-full overflow-hidden" height="auto" value={code} extensions={[javascript({ jsx: true, typescript: true })]} />
      <div className="h-32 overflow-y-auto rounded-lg border border-dashed p-3 text-sm">
        <div className="text-muted-foreground">往下滚动（滚动条是隐藏的）</div>
        <div className="h-40" />
        <div ref={ref} className={isIntersecting ? 'text-primary' : 'text-muted-foreground'}>
          {isIntersecting ? '哨兵进入视口了' : '哨兵还在视口外'}
        </div>
      </div>
    </DemoBlock>
  );
};
