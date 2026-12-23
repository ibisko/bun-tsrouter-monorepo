import { useReachBottom } from '@packages/ui';
import { useState } from 'react';

const TOTAL = 30;
const PAGE_SIZE = 10;

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const UseReachBottomDemo = () => {
  const [list, setList] = useState(() => Array.from({ length: PAGE_SIZE }, (_, index) => index + 1));
  const [loading, setLoading] = useState(false);

  // reachBottomRef 放在滚动区的末尾：哨兵进入视口就触发加载，请求进行中和全部加载完后不会重复触发
  const { reachBottomRef } = useReachBottom({
    data: list,
    total: TOTAL,
    onReachBottom: async () => {
      setLoading(true);
      await sleep(800); // 模拟请求
      setList(prev => [...prev, ...Array.from({ length: PAGE_SIZE }, (_, index) => prev.length + index + 1)]);
      setLoading(false);
    },
  });

  const finished = list.length >= TOTAL;

  return (
    <div className="h-40 overflow-y-auto rounded-lg border border-dashed px-3 text-sm">
      {list.map(item => (
        <div key={item} className="border-b py-1.5">
          第 {item} 条
        </div>
      ))}
      <div ref={reachBottomRef} className="flex h-10 items-center justify-center text-muted-foreground">
        {finished ? '没有更多了' : loading ? '加载中…' : '上拉加载更多'}
      </div>
    </div>
  );
};
