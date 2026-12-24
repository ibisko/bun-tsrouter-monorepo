import { PasswordInput } from '@packages/ui';
import { useState } from 'react';
import { DemoBlock } from '../showcase';

export const PasswordInputDemo = () => {
  const [password, setPassword] = useState('');

  return (
    <div className="flex flex-col gap-4">
      <DemoBlock title="用法" className="flex-col items-stretch">
        {/* type 和 autoComplete 是组件内部定好的，不用也不能传。右侧的小眼睛切换是否明文 */}
        <PasswordInput value={password} onChange={event => setPassword(event.target.value)} placeholder="请输入密码" />

        <PasswordInput disabled placeholder="disabled" />
      </DemoBlock>
    </div>
  );
};
