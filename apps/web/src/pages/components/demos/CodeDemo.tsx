import { PreCode } from '@packages/ui';

const content = `import { Button } from '@packages/ui';

<Button variant="outline">按钮</Button>`;

export const CodeDemo = () => (
  <div className="rounded-xl bg-muted p-3">
    <PreCode type="tsx" content={content} className="w-full text-xs leading-relaxed" />
  </div>
);
