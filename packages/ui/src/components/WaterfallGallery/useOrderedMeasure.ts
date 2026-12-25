import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import { flushSync } from 'react-dom';
import type { VMasonryHandle } from 'virtua';

const CHUNK = 200; // 每轮渲染多少张来量
const GIVE_UP_FRAMES = 30; // 一轮最多等几帧

type Progress = {
  /** 正在补量的下标;[] 表示量完了、在等末尾还原 */
  measuring: readonly number[] | null;
  /** 列表末尾离可视区底的距离;末尾不在可视区里为 null */
  endGap: number | null;
};

/**
 * 按顺序补量
 * virtua 只量渲染过的卡片,没量过的位置是估的,量到以后排在它后面的卡片会跟着重排。
 * 滚动跳过一段没渲染过的卡片时(拖滚动条、End),可视区上方会留着没量过的,滚动一停 virtua 把它们补渲染出来,可视区就打乱一次。
 * 所以跳转后先把没量过的按顺序渲染一遍量出来,量的时候内容要藏起来(measuring 非空时);末尾在可视区里时,量完把末尾挪回原处
 */
export const useOrderedMeasure = (rootRef: RefObject<HTMLDivElement | null>, enabled: boolean) => {
  const listRef = useRef<VMasonryHandle>(null);
  const [measuring, setMeasuring] = useState<readonly number[] | null>(null);
  const progress = useRef<Progress>({ measuring: null, endGap: null });

  const stop = useCallback(() => {
    progress.current = { measuring: null, endGap: null };
    setMeasuring(null);
  }, []);

  const advance = useCallback(() => {
    const list = listRef.current;
    const scroller = rootRef.current?.firstElementChild as HTMLDivElement | null;
    if (!list || !scroller) return;
    const sizes = list.cache[0];
    const gap = sizes.indexOf(-1);
    // 第一张没量过的已经在可视区里或者下面:它自己 virtua 会量,不用补
    const needed = progress.current.endGap !== null || (gap >= 0 && list.getItemOffset(gap) < list.scrollOffset);
    // 只取连续没量过的这一段,它后面的等这一段量完再判断
    const chunk: number[] = [];
    for (let i = needed ? gap : -1; i >= 0 && i < sizes.length && sizes[i] === -1 && chunk.length < CHUNK; i++) chunk.push(i);
    if (chunk.length) {
      progress.current.measuring = chunk;
      setMeasuring(chunk);
      return;
    }
    // 量完高度变了,把末尾挪回原处,等一帧让 virtua 渲染出新位置再显示
    const { endGap } = progress.current;
    progress.current.endGap = null;
    if (endGap !== null) {
      const top = scroller.scrollTop;
      scroller.scrollTop = scroller.scrollHeight - scroller.clientHeight - endGap;
      if (scroller.scrollTop !== top) {
        progress.current.measuring = [];
        setMeasuring([]);
        return;
      }
    }
    stop();
  }, [rootRef, stop]);

  const onScroll = useCallback(() => {
    const scroller = rootRef.current?.firstElementChild as HTMLDivElement | null;
    if (!enabled || !scroller) return;
    // 末尾在可视区里(补量期间拖到末尾也算):它后面的也得量完,量完还要把末尾挪回原处,不然会跑位
    const endGap = scroller.scrollHeight - scroller.scrollTop - scroller.clientHeight;
    if (endGap <= 0) progress.current.endGap = endGap;
    if (progress.current.measuring) return;
    // 同步提交:大跳转时 virtua 会同步渲染出按估算排好的一屏,要赶在绘制前把内容藏起来
    flushSync(advance);
  }, [rootRef, enabled, advance]);

  // virtua 每量完一批都会调 onResize,从这里放下一批比逐帧轮询早一帧
  const onResize = useCallback(() => {
    if (progress.current.measuring?.length) advance();
  }, [advance]);

  // 等这一批量完再放下一批;等不来(比如外层 display: none)就放弃,不能一直藏着
  useEffect(() => {
    if (!measuring) return;
    let frames = 0;
    let raf = requestAnimationFrame(function tick() {
      const sizes = listRef.current?.cache[0];
      if (sizes && measuring.every(i => sizes[i] !== -1)) advance();
      else if (++frames > GIVE_UP_FRAMES) stop();
      else raf = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(raf);
  }, [measuring, advance, stop]);

  return { listRef, measuring, onScroll, onResize };
};
