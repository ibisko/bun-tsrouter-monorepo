import { Input } from '@packages/ui';
import { useState } from 'react';
import { toast } from 'sonner';
import { DemoBlock } from '../showcase';

export const InputDemo = () => {
  const [value, setValue] = useState('');

  return (
    <div className="flex flex-col gap-4">
      <DemoBlock title="基础用法" className="flex-col items-stretch">
        <Input placeholder="基础输入框" />

        <Input defaultValue="defaultValue" />

        <Input disabled placeholder="disabled" />

        <Input readOnly defaultValue="readOnly" />
      </DemoBlock>

      <DemoBlock title="type" className="flex-col items-stretch">
        <Input type="password" defaultValue="password" />

        <Input type="file" />
      </DemoBlock>

      <DemoBlock title="onEnter" className="flex-col items-stretch">
        {/* 按下回车时触发 */}
        <Input
          value={value}
          onChange={event => setValue(event.target.value)}
          placeholder="输入后按回车"
          onEnter={() => toast.info(`你输入了：${value}`)}
        />
      </DemoBlock>

      <DemoBlock title="aria-invalid" className="flex-col items-stretch">
        {/* 校验失败时加上 aria-invalid，边框会变红 */}
        <Input aria-invalid placeholder="校验失败：aria-invalid" />
      </DemoBlock>
    </div>
  );
};
