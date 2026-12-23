import { Input } from '@packages/ui';
import { useState } from 'react';
import { toast } from 'sonner';

export const InputDemo = () => {
  const [value, setValue] = useState('');

  return (
    <div className="grid max-w-2xl gap-4 sm:grid-cols-2">
      <Input placeholder="基础输入框" />
      <Input defaultValue="defaultValue" />
      {/* onEnter：按下回车时触发 */}
      <Input
        value={value}
        onChange={event => setValue(event.target.value)}
        placeholder="输入后按回车"
        onEnter={() => toast.info(`你输入了：${value}`)}
      />
      <Input type="password" defaultValue="password" />
      <Input type="file" />
      <Input disabled placeholder="disabled" />
      {/* 校验失败时加上 aria-invalid，边框会变红 */}
      <Input aria-invalid placeholder="校验失败：aria-invalid" />
      <Input readOnly defaultValue="readOnly" />
    </div>
  );
};
