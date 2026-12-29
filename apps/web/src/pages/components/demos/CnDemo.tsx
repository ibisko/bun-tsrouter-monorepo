import { TsxCodemirrorEditor } from '@/components/CodemirrorEditor/TsxCodemirrorEditor';
import { Button, cn } from '@packages/ui';
import { useState } from 'react';
import { DemoBlock } from '../showcase';

// 页面上摆出来的关键代码
const code = `// clsx 的写法：字符串、数组、对象和条件可以混着传
const className = cn(
  'rounded-md px-4',
  'px-6 rounded-full',
  [active && 'border-primary bg-primary/20'],
  { 'shadow-lg': active },
);

// tailwind-merge 会去掉互相冲突的类：px-4 和 rounded-md 没了，保留靠后的 px-6 和 rounded-full
<Button className={className} onClick={() => setActive(value => !active)}>
  点我切换样式
</Button>`;

export const CnDemo = () => {
  const [active, setActive] = useState(false);

  // clsx 的写法：字符串、数组、对象和条件可以混着传
  const className = cn('rounded-md px-4', 'px-6 rounded-full', [active && 'border-primary bg-primary/20'], { 'shadow-lg': active });

  return (
    <DemoBlock title="用法" className="flex-col items-stretch gap-3">
      <TsxCodemirrorEditor className="w-full overflow-hidden" value={code} readOnly />
      <div className="flex flex-wrap items-center gap-4">
        <Button variant="outline" className={className} onClick={() => setActive(value => !value)}>
          点我切换样式
        </Button>
        {/* tailwind-merge 会去掉互相冲突的类：px-4 和 rounded-md 没了，保留靠后的 px-6 和 rounded-full */}
        <div className="text-xs text-muted-foreground">结果：{className}</div>
      </div>
    </DemoBlock>
  );
};
