import { StreamlineUltimateBrowserPageLayout } from '@packages/icons';
import { SwitchSlider } from '@packages/ui';
import { useState } from 'react';
import { DemoBlock } from '../showcase';

export const SwitchSliderDemo = () => {
  // value 和 onChange 是必传的，只能受控使用
  const [view, setView] = useState('grid');
  const [range, setRange] = useState('week');

  return (
    <div className="flex flex-col gap-4">
      <DemoBlock title="基础用法">
        {/* value 和 onChange 必传，只能受控使用 */}
        <SwitchSlider
          value={range}
          onChange={setRange}
          options={[
            { label: '今天', value: 'day' },
            { label: '7 天', value: 'week' },
            { label: '30 天', value: 'month' },
            { label: '全年', value: 'year' },
          ]}
        />
      </DemoBlock>

      <DemoBlock title="label">
        {/* label 可以是 ReactElement */}
        <SwitchSlider
          value={view}
          onChange={setView}
          options={[
            { label: '列表', value: 'list' },
            {
              label: (
                <span className="flex items-center gap-1">
                  <StreamlineUltimateBrowserPageLayout className="size-4" />
                  网格
                </span>
              ),
              value: 'grid',
            },
          ]}
        />
      </DemoBlock>
    </div>
  );
};
