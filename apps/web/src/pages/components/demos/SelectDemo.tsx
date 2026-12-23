import { MdiLocal, MdiWeb } from '@packages/icons';
import { Select } from '@packages/ui';
import { useState } from 'react';

const fruits = ['apple', 'banana', 'blueberry', 'grapes', 'pineapple'];

export const SelectDemo = () => {
  // 点右侧的 × 清空时，onChange 收到的是 undefined
  const [fruit, setFruit] = useState<string>();
  const [scope, setScope] = useState('web');

  return (
    <div className="grid max-w-xl gap-4 sm:grid-cols-2">
      <Select className="w-full" placeholder="Select a fruit" value={fruit} onChange={setFruit} options={fruits.map(item => ({ label: item, value: item }))} />
      {/* label 可以是 ReactNode */}
      <Select
        className="w-full"
        value={scope}
        onChange={setScope}
        options={[
          {
            label: (
              <span className="flex items-center gap-2">
                <MdiWeb className="size-4" />
                网页
              </span>
            ),
            value: 'web',
          },
          {
            label: (
              <span className="flex items-center gap-2">
                <MdiLocal className="size-4" />
                本地
              </span>
            ),
            value: 'local',
          },
        ]}
      />
      <div className="text-sm text-muted-foreground sm:col-span-2">
        当前选择：{fruit ?? '未选择'} / {scope}
      </div>
    </div>
  );
};
