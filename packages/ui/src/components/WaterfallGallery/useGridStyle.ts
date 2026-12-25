import { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import { useResizeObserver } from '@/hooks/useResizeObserver';

const getColumnCount = (gridTemplateColumns: string) => {
  const matchRepeat = /^repeat\((\d+),/.exec(gridTemplateColumns);
  if (matchRepeat) {
    return +matchRepeat[1];
  }
  const matchMultiple = /^-?\d+(?:\.\d+)?px(?:\s+-?\d+(?:\.\d+)?px)*$/.test(gridTemplateColumns);
  if (matchMultiple) {
    return gridTemplateColumns.split(/\s+/).length;
  }
  return 1;
};

const readGridStyle = (el: HTMLElement) => {
  const { gridTemplateColumns, columnGap } = getComputedStyle(el);
  // virtua 的 gap 不分行列,这里取 column-gap
  return { lanes: getColumnCount(gridTemplateColumns), gap: parseFloat(columnGap) || 0 };
};

/** 列数和间距读根元素计算后的 grid-template-columns / column-gap;没读到之前 lanes 是 0 */
export const useGridStyle = (ref: React.RefObject<HTMLElement | null>) => {
  const [grid, setGrid] = useState({ lanes: 0, gap: 0 });

  const read = useCallback(() => {
    const next = ref.current && readGridStyle(ref.current);
    if (next) setGrid(prev => (prev.lanes === next.lanes && prev.gap === next.gap ? prev : next));
  }, [ref]);

  // 每次提交后读一遍:className 换了(比如切换列数)也能跟上
  useLayoutEffect(read);

  useResizeObserver(ref, read);

  // 断点看的是视口宽度,根元素宽度可能不变,所以还要听 window resize
  useEffect(() => {
    window.addEventListener('resize', read);
    return () => window.removeEventListener('resize', read);
  }, [read]);

  return grid;
};
