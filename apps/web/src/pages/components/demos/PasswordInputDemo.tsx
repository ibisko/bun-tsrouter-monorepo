import { PasswordInput } from '@packages/ui';
import { useState } from 'react';

export const PasswordInputDemo = () => {
  const [password, setPassword] = useState('');

  return (
    <div className="flex max-w-sm flex-col gap-2">
      {/* type 和 autoComplete 是组件内部定好的，不用也不能传 */}
      <PasswordInput value={password} onChange={event => setPassword(event.target.value)} placeholder="请输入密码" />
      <PasswordInput disabled placeholder="disabled" />
      <div className="text-sm text-muted-foreground">当前输入：{password}</div>
    </div>
  );
};
