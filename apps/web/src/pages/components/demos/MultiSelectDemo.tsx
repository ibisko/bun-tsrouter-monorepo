import { MultiSelect } from '@packages/ui';
import { useState } from 'react';
import { DemoBlock } from '../showcase';

export const MultiSelectDemo = () => {
  const [value, setValue] = useState<string[]>(['react']);
  const [grouped, setGrouped] = useState<string[]>([]);
  const [tags, setTags] = useState<string[]>([]);

  return (
    <div className="flex flex-col gap-4">
      <DemoBlock title="基础用法" className="flex-col items-stretch">
        {/* 泛型从 value 推出来，onChange 拿到的也是 T[]。选中的项以标签展示，点标签上的 × 可以单个移除 */}
        <MultiSelect
          placeholder="选择技术栈"
          value={value}
          onChange={setValue}
          options={[
            { label: 'TypeScript', value: 'ts' },
            { label: 'React', value: 'react' },
            { label: 'Vue', value: 'vue' },
          ]}
        />
      </DemoBlock>

      <DemoBlock title="分组" className="flex-col items-stretch">
        {/* 带 groupName + children 的是分组项，可以和平铺的混着用。分组只是组织数据，列表里不显示组名 */}
        <MultiSelect
          placeholder="选择技术栈"
          value={grouped}
          onChange={setGrouped}
          options={[
            { label: 'TypeScript', value: 'ts' },
            {
              groupName: '前端',
              children: [
                { label: 'React', value: 'react' },
                { label: 'Vue', value: 'vue' },
              ],
            },
            {
              groupName: '后端',
              children: [
                { label: 'Bun', value: 'bun' },
                { label: 'Node.js', value: 'node' },
              ],
            },
          ]}
        />
      </DemoBlock>

      <DemoBlock title="clearable" className="flex-col items-stretch">
        {/* clearable 为 false 时右侧一直显示箭头，不能一键清空 */}
        <MultiSelect
          placeholder="不可一键清空"
          value={tags}
          onChange={setTags}
          options={[
            { label: 'React', value: 'react' },
            { label: 'Vue', value: 'vue' },
          ]}
          clearable={false}
        />
      </DemoBlock>
    </div>
  );
};
