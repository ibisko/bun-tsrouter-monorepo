import { Descriptions, type DescriptionsData } from '@packages/ui';
import { DemoBlock } from '../showcase';

// title 会被当作 key，所以不能重复；value 可以是 ReactNode
const data: DescriptionsData[] = [
  { id: 1, title: '名称', value: '@packages/ui' },
  { id: 2, title: '版本', value: '1.0.0' },
  { id: 3, title: '标签', value: <span className="rounded-full bg-primary/15 px-2 py-0.5 text-xs text-primary">React</span> },
  { id: 4, title: '依赖', value: 'react、radix-ui、floating-ui' },
];

export const DescriptionsDemo = () => (
  <div className="flex flex-col gap-4">
    <DemoBlock title="data" className="flex-col items-start">
      {/* data 的每一项是一个 { id, title, value }，value 可以是 ReactNode */}
      <Descriptions
        data={[
          { id: 1, title: '名称', value: '@packages/ui' },
          { id: 2, title: '版本', value: '1.0.0' },
          { id: 3, title: '标签', value: <span className="text-primary">React</span> },
        ]}
      />
    </DemoBlock>

    <DemoBlock title="thWidth / hideLine" className="flex-col items-start">
      {/* thWidth 是标题列的宽度；hideLine 去掉行与行之间的分割线 */}
      <Descriptions data={data} thWidth={80} hideLine />
    </DemoBlock>
  </div>
);
