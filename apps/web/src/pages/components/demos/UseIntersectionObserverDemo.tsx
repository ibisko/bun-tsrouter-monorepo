import { useIntersectionObserver } from '@packages/ui';

export const UseIntersectionObserverDemo = () => {
  // once 默认是 true：进入视口触发一次后就不再观察；这里要反复观察，所以关掉
  const { ref, isIntersecting } = useIntersectionObserver<HTMLDivElement>({ once: false });

  return (
    <div className="h-32 overflow-y-auto rounded-lg border border-dashed p-3 text-sm">
      <div className="text-muted-foreground">往下滚动（滚动条是隐藏的）</div>
      <div className="h-40" />
      <div ref={ref} className={isIntersecting ? 'text-primary' : 'text-muted-foreground'}>
        {isIntersecting ? '哨兵进入视口了' : '哨兵还在视口外'}
      </div>
    </div>
  );
};
