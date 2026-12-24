import { WaterfallGallery } from '@packages/ui';
import { DemoBlock } from '../showcase';

type Card = { id: number; height: number; hue: number };

// 用 id 算出确定的高度和颜色，每次渲染都一样
const cards: Card[] = Array.from({ length: 60 }, (_, id) => ({
  id,
  height: 80 + ((id * 37) % 110),
  hue: (id * 47) % 360,
}));

export const WaterfallGalleryDemo = () => (
  <div className="flex flex-col gap-4">
    <DemoBlock title="用法" className="flex-col items-stretch">
      {/* 组件自己是一个滚动容器，要用 className 给定高度；只渲染可视区域内的项。
          列数和间距读的是计算后的 grid-template-columns 和 gap，所以响应式的 grid-cols-* 也能用。
          data 的每一项要有 key（默认是 id） */}
      <WaterfallGallery
        className="h-96 grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4"
        data={cards}
        render={card => (
          <div
            className="flex items-center justify-center rounded-lg text-sm font-medium text-white"
            style={{ height: card.height, background: `hsl(${card.hue} 70% 45%)` }}>
            {card.id}
          </div>
        )}
        // foot 是滚动区末尾的插槽
        foot={<div className="w-full py-3 text-center text-sm text-muted-foreground">已经到底了</div>}
      />
    </DemoBlock>
  </div>
);
