import { StreamlineUltimateBrowserPageLayout } from '@packages/icons';
import { SwitchSlider } from '@packages/ui';
import { useState } from 'react';

const ranges = [
  { label: '今天', value: 'day' },
  { label: '7 天', value: 'week' },
  { label: '30 天', value: 'month' },
  { label: '全年', value: 'year' },
];

export const SwitchSliderDemo = () => {
  // value 和 onChange 是必传的，只能受控使用
  const [view, setView] = useState('grid');
  const [range, setRange] = useState('week');

  return (
    <div className="flex flex-wrap items-center gap-4">
      <SwitchSlider
        value={view}
        onChange={setView}
        options={[
          { label: '列表', value: 'list' },
          {
            // label 可以是 ReactElement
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
      <SwitchSlider value={range} onChange={setRange} options={ranges} />
      <span className="text-sm text-muted-foreground">
        当前：{view} / {range}
      </span>
    </div>
  );
};
