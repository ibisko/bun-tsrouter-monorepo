import { Switch } from '@packages/ui';
import { useState } from 'react';
import { DemoBlock } from '../showcase';

export const SwitchDemo = () => {
  const [checked, setChecked] = useState(true);

  return (
    <div className="flex flex-col gap-4">
      <DemoBlock title="受控">
        <Switch checked={checked} onCheckedChange={setChecked} />
      </DemoBlock>

      <DemoBlock title="非受控">
        {/* 只传 defaultChecked，状态由组件内部维护 */}
        <Switch defaultChecked />
      </DemoBlock>

      <DemoBlock title="size">
        <Switch size="sm" defaultChecked />

        <Switch defaultChecked />
      </DemoBlock>

      <DemoBlock title="disabled">
        <Switch defaultChecked disabled />
      </DemoBlock>
    </div>
  );
};
