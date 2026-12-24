import { EosIconsBubbleLoading, MaterialSymbolsSaveOutlineRounded } from '@packages/icons';
import { Button } from '@packages/ui';
import { DemoBlock } from '../showcase';

export const ButtonDemo = () => (
  <div className="flex flex-col gap-4">
    <DemoBlock title="variant">
      <Button>default</Button>

      <Button variant="secondary">secondary</Button>

      <Button variant="destructive">destructive</Button>

      <Button variant="outline">outline</Button>

      <Button variant="ghost">ghost</Button>

      <Button variant="link">link</Button>
    </DemoBlock>

    <DemoBlock title="size">
      <Button size="sm">sm</Button>

      <Button>default</Button>

      <Button size="lg">lg</Button>

      {/* icon 尺寸放 svg 用，按钮里的 svg 默认是 size-5 */}
      <Button size="icon-sm" aria-label="保存">
        <MaterialSymbolsSaveOutlineRounded />
      </Button>

      <Button size="icon" aria-label="保存">
        <MaterialSymbolsSaveOutlineRounded />
      </Button>

      <Button size="icon-lg" aria-label="保存">
        <MaterialSymbolsSaveOutlineRounded />
      </Button>
    </DemoBlock>

    <DemoBlock title="状态">
      <Button disabled>disabled</Button>

      <Button disabled>
        <EosIconsBubbleLoading className="size-4" />
        loading
      </Button>

      {/* link 为 true 时渲染的是 a 标签，props 也跟着变成锚点的属性 */}
      <Button link href="https://example.com" target="_blank" rel="noreferrer">
        link 按钮（a 标签）
      </Button>
    </DemoBlock>
  </div>
);
