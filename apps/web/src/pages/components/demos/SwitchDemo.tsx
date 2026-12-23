import { Switch } from '@packages/ui';
import { useState } from 'react';

export const SwitchDemo = () => {
  const [checked, setChecked] = useState(true);

  return (
    <div className="flex flex-wrap items-center gap-6">
      {/* 用 label 包住，点文字也能切换 */}
      <label className="flex items-center gap-2 text-sm">
        <Switch checked={checked} onCheckedChange={setChecked} />
        受控：{String(checked)}
      </label>
      <label className="flex items-center gap-2 text-sm">
        <Switch size="sm" defaultChecked />
        size="sm"
      </label>
      <label className="flex items-center gap-2 text-sm">
        <Switch defaultChecked disabled />
        disabled
      </label>
    </div>
  );
};
