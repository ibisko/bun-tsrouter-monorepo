import { MdiWeb } from '@packages/icons';
import { Select } from '@packages/ui';
import { useState } from 'react';
import { DemoBlock } from '../showcase';

export const SelectDemo = () => {
  // 点右侧的 × 清空时，onChange 收到的是 undefined
  const [fruit, setFruit] = useState<string>();
  const [scope, setScope] = useState('web');

  return (
    <div className="flex flex-col gap-4">
      <DemoBlock title="基础用法" className="flex-col items-stretch">
        {/* options 是 { label, value } 数组。没选中时显示 placeholder；点右侧的 × 清空时，onChange 收到 undefined */}
        <Select
          placeholder="Select a fruit"
          value={fruit}
          onChange={setFruit}
          options={[
            { label: 'apple', value: 'apple' },
            { label: 'banana', value: 'banana' },
            { label: 'pineapple', value: 'pineapple' },
          ]}
        />
      </DemoBlock>

      <DemoBlock title="label" className="flex-col items-stretch">
        {/* label 可以是 ReactNode */}
        <Select
          value={scope}
          onChange={setScope}
          options={[
            { label: '本地', value: 'local' },
            {
              label: (
                <span className="flex items-center gap-2">
                  <MdiWeb className="size-4" />
                  网页
                </span>
              ),
              value: 'web',
            },
          ]}
        />
      </DemoBlock>
    </div>
  );
};
