import { Button, cn } from '@packages/ui';
import { useState } from 'react';

const source = "cn('rounded-md px-4', 'px-6 rounded-full', [active && 'border-primary bg-primary/20'], { 'shadow-lg': active })";

export const CnDemo = () => {
  const [active, setActive] = useState(false);

  // clsx 的写法：字符串、数组、对象和条件可以混着传
  const className = cn('rounded-md px-4', 'px-6 rounded-full', [active && 'border-primary bg-primary/20'], { 'shadow-lg': active });

  return (
    <div className="flex flex-wrap items-center gap-4">
      <Button variant="outline" className={className} onClick={() => setActive(value => !value)}>
        点我切换样式
      </Button>
      {/* tailwind-merge 会去掉互相冲突的类：px-4 和 rounded-md 没了，保留靠后的 px-6 和 rounded-full */}
      <div className="flex flex-col gap-1 text-xs text-muted-foreground">
        <code>{source}</code>
        <span>结果：{className}</span>
      </div>
    </div>
  );
};
