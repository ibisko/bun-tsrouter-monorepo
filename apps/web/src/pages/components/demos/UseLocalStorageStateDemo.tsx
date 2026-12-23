import { Button, useLocalStorageState } from '@packages/ui';

const STORAGE_KEY = 'components-demo-counter';

export const UseLocalStorageStateDemo = () => {
  // 用法和 useState 一样，值会同步写进 localStorage。泛型要显式写，否则这里会被推成字面量类型 0
  const [count, setCount] = useLocalStorageState<number>(0, STORAGE_KEY);

  return (
    <div className="flex flex-wrap items-center gap-3 text-sm">
      <Button size="sm" onClick={() => setCount(count + 1)}>
        加 1
      </Button>
      <Button size="sm" variant="outline" onClick={() => setCount(0)}>
        重置
      </Button>
      <span className="text-muted-foreground">
        当前是 {count}，存在 localStorage 的 {STORAGE_KEY} 里，刷新页面也还在
      </span>
    </div>
  );
};
