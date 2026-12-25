import { WaterfallGallery } from '@packages/ui';
import { DemoBlock } from '../showcase';

type Card = { id: number; height: number; hue: number };

const CARD_HEIGHT = 120;

// 用 id 算出确定的高度和颜色，每次渲染都一样
const cards: Card[] = Array.from({ length: 1000 }, (_, id) => ({
  id,
  height: 80 + ((id * 37) % 110),
  hue: (id * 47) % 360,
}));

const colors = ['red', 'orange', 'yellow', 'green', 'cyan', 'blue', 'purple'].map((name, index) => ({
  name,
  hue: [0, 30, 60, 120, 180, 240, 300][index],
}));

export const WaterfallGalleryDemo = () => (
  <div className="flex flex-col gap-4">
    <DemoBlock title="用法" className="flex-col items-stretch">
      {/* 默认在组件内部滚动，高度用 className 给；只渲染可视区域内的项，
          传 1000 项也一样。列数和间距读的是计算后的 grid-template-columns 和 gap，
          所以响应式的 grid-cols-* 也能用。data 的每一项要有 key（默认是 id） */}
      <WaterfallGallery
        className="h-96 grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4"
        data={cards}
        render={card => (
          <div
            className="grid place-items-center rounded-lg text-sm text-white"
            style={{ height: card.height, background: `hsl(${card.hue} 70% 45%)` }}>
            {card.id}
          </div>
        )}
        // foot 是滚动区末尾的插槽
        foot={<p className="py-3 text-center text-muted-foreground">已经到底了</p>}
      />
    </DemoBlock>

    <DemoBlock title="单列多行" className="flex-col items-stretch">
      {/* 不写 grid-cols-* 时默认也是单列 */}
      <WaterfallGallery
        className="h-96 grid-cols-1 gap-2"
        data={cards}
        render={card => (
          <div className="flex justify-between rounded-lg border px-3 py-2 text-sm">
            <span>第 {card.id} 项</span>
            <span className="text-muted-foreground">高度 {card.height}px</span>
          </div>
        )}
      />
    </DemoBlock>

    <DemoBlock title="itemHeight" className="flex-col items-stretch">
      {/* 每个格子的高度都一样时传 itemHeight：首屏一次渲染到位 */}
      <WaterfallGallery
        className="h-96 grid-cols-4 gap-3"
        itemHeight={CARD_HEIGHT}
        data={cards}
        render={card => (
          <div
            className="grid place-items-center rounded-lg text-sm text-white"
            style={{ height: CARD_HEIGHT, background: `hsl(${card.hue} 70% 45%)` }}>
            {card.id}
          </div>
        )}
      />
    </DemoBlock>

    <DemoBlock title="keyField" className="flex-col items-stretch">
      <WaterfallGallery
        className="h-64 grid-cols-3 gap-3"
        data={colors}
        keyField="name"
        render={color => (
          <div
            className="grid place-items-center rounded-lg text-sm text-white"
            style={{ height: CARD_HEIGHT, background: `hsl(${color.hue} 70% 45%)` }}>
            {color.name}
          </div>
        )}
      />
    </DemoBlock>

    <DemoBlock title="滚动容器的样式" className="flex-col items-stretch">
      {/* 滚动容器的样式有两种写法：className 里加 `*:` 前缀（*:ring-2 给它描了边），或者单独传 scrollerClassName。
          内边距加在滚动容器上才会跟着内容一起滚 */}
      <WaterfallGallery
        className="h-80 grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 *:ring-2 *:ring-primary *:rounded-lg"
        scrollerClassName="p-4"
        data={cards}
        render={card => (
          <div
            className="grid place-items-center rounded-lg text-sm text-white"
            style={{ height: card.height, background: `hsl(${card.hue} 70% 45%)` }}>
            {card.id}
          </div>
        )}
      />
    </DemoBlock>
  </div>
);
