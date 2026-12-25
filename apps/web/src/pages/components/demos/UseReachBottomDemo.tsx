import { CodemirrorEditor } from '@/components/CodemirrorEditor';
import { javascript } from '@codemirror/lang-javascript';
import { Switch, cn, useReachBottom } from '@packages/ui';
import { useState } from 'react';
import { DemoBlock } from '../showcase';

// 页面上摆出来的关键代码
const code = `// reachBottomRef 放在滚动区的末尾：哨兵进入视口就触发加载。
// 请求进行中和全部加载完后不会重复触发
const { reachBottomRef, failed, retry } = useReachBottom({
  data: list,
  total: TOTAL,
  onReachBottom: async () => {
    // 请求下一页，把结果追加到 list
    const more = await fetchNextPage();
    setList(prev => [...prev, ...more]);
  },
});

// 放在滚动区的末尾。失败后哨兵还在视口里、不会再触发，点它调 retry
<div ref={reachBottomRef} onClick={failed ? retry : undefined}>
  {finished
    ? '没有更多了'
    : failed
      ? '加载失败，点击重试'
      : loading
        ? '加载中…'
        : '上拉加载更多'}
</div>`;

const TOTAL = 30;
const PAGE_SIZE = 10;
const firstPage = Array.from({ length: PAGE_SIZE }, (_, index) => index + 1);

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const UseReachBottomDemo = () => {
  const [list, setList] = useState(firstPage);
  const [loading, setLoading] = useState(false);
  const [fail, setFail] = useState(false);

  // reachBottomRef 放在滚动区的末尾：哨兵进入视口就触发加载，请求进行中和全部加载完后不会重复触发
  const { reachBottomRef, failed, retry } = useReachBottom({
    data: list,
    total: TOTAL,
    onReachBottom: async () => {
      setLoading(true);
      try {
        await sleep(800); // 模拟请求
        if (fail) throw new Error('模拟请求失败');
        setList(prev => [...prev, ...Array.from({ length: PAGE_SIZE }, (_, index) => prev.length + index + 1)]);
      } finally {
        setLoading(false);
      }
    },
  });

  const finished = list.length >= TOTAL;

  return (
    <DemoBlock title="用法" className="flex-col items-stretch gap-3">
      <CodemirrorEditor className="w-full overflow-hidden" height="auto" value={code} extensions={[javascript({ jsx: true, typescript: true })]} />
      <label className="flex items-center gap-2 text-sm text-muted-foreground">
        <Switch
          checked={fail}
          onCheckedChange={v => {
            setFail(v);
            // 打开时回到第一页，列表加载完后开关照样有效
            if (v) setList(firstPage);
          }}
        />
        模拟请求失败
      </label>
      <div className="h-40 overflow-y-auto rounded-lg border border-dashed px-3 text-sm">
        {list.map(item => (
          <div key={item} className="border-b py-1.5">
            第 {item} 条
          </div>
        ))}
        <div
          ref={reachBottomRef}
          className={cn('flex h-10 items-center justify-center text-muted-foreground', failed && 'cursor-pointer')}
          onClick={failed ? retry : undefined}>
          {finished ? '没有更多了' : failed ? '加载失败，点击重试' : loading ? '加载中…' : '上拉加载更多'}
        </div>
      </div>
    </DemoBlock>
  );
};
