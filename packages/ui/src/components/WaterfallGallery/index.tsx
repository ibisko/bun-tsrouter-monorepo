import { memo, useCallback, useImperativeHandle, useLayoutEffect, useRef, useState, type Key } from 'react';
import { createPortal } from 'react-dom';
import { VMasonry, WindowMasonry } from 'virtua';
import { cn } from '@/utils/cn';
import { useGridStyle } from './useGridStyle';
import { useOrderedMeasure } from './useOrderedMeasure';

export type WaterfallGalleryProps<T> = Omit<React.ComponentProps<'div'>, 'onScroll'> & {
  data: T[] | readonly T[];
  keyField?: string;
  /** 返回卡片的 JSX。卡片滚出可视区就会被卸载,自己的 state 会跟着丢;item 和 render 都没变时,已挂载的卡片不重新渲染 */
  render: (param: T) => React.ReactNode;
  /** 每一项的高度都一样时传入,要等于实际高度:首屏按它一次渲染到位;不传时首屏要渲染、测量、再调整一轮 */
  itemHeight?: number;
  /** 页面级滚动:跟着 window 滚,放进自己会滚动的容器(如 overflow-y-auto 的面板)不能用;默认 false,在组件内部滚动 */
  pageScroll?: boolean;
  /** 滚动容器的 className:padding 跟着内容一起滚,滚动条样式也加在这;pageScroll 时加在列表那一层 */
  scrollerClassName?: string;
  /** 滚动区末尾的插槽:内容由消费方定(loading/到底提示/null),组件只提供位置 */
  foot?: React.ReactNode;
};

const EMPTY: never[] = [];

type GalleryItemProps<T> = { item: T; render: (param: T) => React.ReactNode };

// 定义在组件外,组件类型才稳定:render 变了卡片只是重新渲染,不会被卸载重挂。
// 包一层 memo:滚动时 virtua 会重新取每一个已挂载的条目,不该让卡片跟着重新渲染
function GalleryItem<T>({ item, render }: GalleryItemProps<T>) {
  return <>{render(item)}</>;
}
// memo 包装后泛型推不出来,把类型写回去
const MemoGalleryItem = memo(GalleryItem) as <T>(props: GalleryItemProps<T>) => React.JSX.Element;

/**
 * 虚拟滚动瀑布流，布局和测量交给 virtua
 * - 每行个数调整 `grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5`
 * - 间距调整 `gap-4`
 * - 滚动容器的内边距、滚动条样式写在 className 里要加 `*:` 前缀,比如 `*:p-1`;也可以单独传 `scrollerClassName`
 * - 卡片和 foot 里 `position: fixed` 的元素要 Portal 到 body
 * - 跳转(拖滚动条、End)到没渲染过的位置时,会先把上面的卡片按顺序渲染一遍量高度,期间内容暂时隐藏;pageScroll 模式没有这一步
 * - 卡片的高度要在挂载时就定下来:后面的卡片按量到的高度排,等异步数据回来再撑开,它后面的会跟着跳
 */
export const WaterfallGallery = <T = any,>({
  data,
  keyField = 'id',
  itemHeight,
  pageScroll,
  scrollerClassName,
  foot,
  render,
  className,
  style,
  ref,
  ...props
}: WaterfallGalleryProps<T>) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const { lanes, gap } = useGridStyle(rootRef);

  const ready = lanes > 0;

  // 每项等高时估的位置就是准的,不用补量
  const { listRef, measuring, onScroll, onResize } = useOrderedMeasure(rootRef, !itemHeight);

  useImperativeHandle(ref, () => (pageScroll ? rootRef.current : rootRef.current!.firstElementChild) as HTMLDivElement, [pageScroll]);

  // foot 先 portal 进自建宿主,提交后接到根元素第一个子元素(滚动容器 / 包装层)的末尾;宿主 display: contents,foot 在布局上就是它的直接子元素。
  // 不接在根元素上:切换 pageScroll 时 React 把新子元素追加到根元素末尾,宿主会排到滚动容器前面
  const [footHost] = useState(() => {
    const host = document.createElement('div');
    host.style.display = 'contents';
    return host;
  });
  useLayoutEffect(() => {
    const el = !foot ? null : rootRef.current?.firstElementChild;
    if (el) {
      if (footHost.parentElement !== el) el.appendChild(footHost);
    } else {
      footHost.remove();
    }
  });

  // virtua 靠返回元素的 key 认条目
  const renderItem = useCallback(
    (item: T) => <MemoGalleryItem key={item[keyField as keyof T] as Key} item={item} render={render} />,
    [render, keyField],
  );

  return (
    // 根元素不再是滚动容器:min 尺寸归 0 才能在 flex 列里收缩;写成类,消费方的 min-h-* 才能覆盖
    <div
      {...props}
      ref={rootRef}
      className={cn(
        'relative',
        !pageScroll && 'flex flex-col min-w-0 min-h-0',
        // 补量期间只藏列表,滚动条和 foot 照常
        measuring && '[&>*>:first-child]:invisible',
        className,
      )}
      style={pageScroll ? style : { gridTemplateRows: 'minmax(0, 1fr)', ...style }}>
      {pageScroll ? (
        // WindowMasonry 不接收 DOM 属性,className 带 grid 时靠这层占满整行
        <div className={scrollerClassName} style={{ gridColumn: '1 / -1', width: '100%' }}>
          <WindowMasonry data={ready ? data : EMPTY} lanes={Math.max(lanes, 1)} gap={gap} itemSize={itemHeight}>
            {renderItem}
          </WindowMasonry>
        </div>
      ) : (
        // contain 去掉 size,否则只给 max-h-* 时算 0 高
        <VMasonry
          className={scrollerClassName}
          ref={listRef}
          data={ready ? data : EMPTY}
          lanes={Math.max(lanes, 1)}
          gap={gap}
          itemSize={itemHeight}
          keepMounted={measuring ?? undefined}
          onScroll={onScroll}
          onResize={onResize}
          style={{ flex: 1, minHeight: 0, gridColumn: '1 / -1', contain: 'layout paint style' }}>
          {renderItem}
        </VMasonry>
      )}

      {foot ? createPortal(foot, footHost) : null}
    </div>
  );
};
