import { PreCode } from '@packages/ui';
import { DemoBlock } from '../showcase';

const content = `import { Button } from '@packages/ui';

<Button variant="outline">按钮</Button>`;

export const CodeDemo = () => (
  <div className="flex flex-col gap-4">
    <DemoBlock title="用法" className="flex-col items-stretch">
      {/* type 是左上角的语言标签；默认宽度是 w-56，一般用 className 改成 w-full */}
      <div className="rounded-xl bg-muted p-3">
        <PreCode type="tsx" content={content} className="w-full text-xs leading-relaxed" />
      </div>
    </DemoBlock>
  </div>
);
