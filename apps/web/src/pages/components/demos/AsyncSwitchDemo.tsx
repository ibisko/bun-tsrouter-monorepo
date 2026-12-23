import { AsyncSwitch } from '@packages/ui';
import { useState } from 'react';
import { toast } from 'sonner';

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const AsyncSwitchDemo = () => {
  const [enabled, setEnabled] = useState(false);
  const [notified, setNotified] = useState(false);
  // 第一次打开会失败一次
  const [willFail, setWillFail] = useState(true);

  return (
    <div className="flex flex-col gap-4 text-sm">
      {/* onCheck 请求期间开关是禁用的；它不会自己改 value，请求成功后由调用方更新 */}
      <label className="flex items-center gap-2">
        <AsyncSwitch
          value={enabled}
          onCheck={async checked => {
            await sleep(1000); // 模拟保存请求
            setEnabled(checked);
          }}
        />
        请求成功后才更新 value
      </label>

      <label className="flex items-center gap-2">
        <AsyncSwitch
          value={notified}
          onCheck={async checked => {
            await sleep(1000);
            if (willFail) {
              setWillFail(false);
              throw new Error('保存失败，再试一次');
            }
            setNotified(checked);
          }}
          onError={error => toast.error((error as Error).message)}
        />
        onCheck 抛错：value 不变，错误交给 onError（这个开关第一次会失败）
      </label>
    </div>
  );
};
