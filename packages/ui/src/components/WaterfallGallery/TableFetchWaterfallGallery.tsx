import { useRef, useState } from 'react';
import type { MaybePromise, TableResponse } from '@packages/utils/types';
import { WaterfallGallery, type WaterfallGalleryProps } from '.';
import { useReachBottom } from './useReachBottom';
import { EosIconsThreeDotsLoading } from '@packages/icons';

type TableRequest = {
  skip: number;
  take: number;
};

type TableFetchWaterfallGalleryProps<T> = Omit<WaterfallGalleryProps<T>, 'data' | 'foot'> & {
  take?: number;
  api: (param: TableRequest) => MaybePromise<TableResponse<T>>;
};

export const TableFetchWaterfallGallery = <T = any,>({ take = 30, api, render, keyField, ...props }: TableFetchWaterfallGalleryProps<T>) => {
  const [total, setTotal] = useState(0);
  const [bottom, setBottom] = useState(false); // 撤 foot 即终态
  const [dataSource, setDataSource] = useState<T[]>([]);
  const skipRef = useRef(0);
  const existedKeysRef = useRef(new Set<unknown>());
  const stallRef = useRef(0); // 连续没有新项的页数

  const fetchData = async () => {
    const res = await api({ skip: skipRef.current, take });
    setTotal(res.total);
    // 只追加 key 未出现过的项;项需有 key,缺失会互判重复
    const key = (keyField ?? 'id') as keyof T;
    const existed = existedKeysRef.current;
    const fresh = res.data.filter(item => {
      const itemKey = item[key];
      if (existed.has(itemKey)) return false;
      existed.add(itemKey);
      return true;
    });
    setDataSource(v => [...v, ...fresh]);
    // 连续两页没有新项(空页或全是重复)才算到底:列表头部有插入时下一页会整页重复,单页不能算
    stallRef.current = fresh.length === 0 ? stallRef.current + 1 : 0;
    // 绝对推进:重复响应推进同值,不会跳页
    skipRef.current = res.skip + res.take;
    setBottom(stallRef.current >= 2 || res.total === 0 || res.skip + res.take >= res.total);
  };

  const { reachBottomRef, failed, retry } = useReachBottom<T>({ data: dataSource, total, onReachBottom: fetchData });

  return (
    <WaterfallGallery<T>
      {...props}
      data={dataSource}
      keyField={keyField}
      render={render}
      foot={
        !bottom && (
          <div className="w-full h-10 flex items-center" ref={reachBottomRef}>
            {failed ? (
              <button
                type="button"
                className="w-full h-full flex cursor-pointer items-center justify-center text-sm text-muted-foreground"
                onClick={retry}>
                加载失败，点击重试
              </button>
            ) : (
              <EosIconsThreeDotsLoading className="mx-auto size-10" />
            )}
          </div>
        )
      }
    />
  );
};
