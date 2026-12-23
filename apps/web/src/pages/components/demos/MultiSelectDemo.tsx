import { MultiSelect } from '@packages/ui';
import { useState } from 'react';

// options 有两种写法，可以混着用：带 label + value 的是普通项，带 groupName + children 的是分组项。
// 注意分组只是用来组织数据，下拉列表里不会显示 groupName
const options = [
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
];

export const MultiSelectDemo = () => {
  const [value, setValue] = useState<string[]>(['react']);
  const [tags, setTags] = useState<string[]>([]);

  return (
    <div className="flex max-w-xl flex-col gap-4">
      {/* value 和 onChange 的类型靠泛型参数定 */}
      <MultiSelect<string> className="w-full" placeholder="选择技术栈" value={value} onChange={setValue} options={options} />
      <div className="text-sm text-muted-foreground">已选择：{value.join(', ') || '无'}</div>

      {/* clearable 为 false 时右侧一直显示箭头，选中的标签可以单个点 × 移除 */}
      <MultiSelect<string> className="w-full" placeholder="不可一键清空" value={tags} onChange={setTags} options={options} clearable={false} />
    </div>
  );
};
