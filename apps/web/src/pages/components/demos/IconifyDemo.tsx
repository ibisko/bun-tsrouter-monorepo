import { Iconify } from '@/components/iconify';
import { DemoBlock } from '../showcase';

export const IconifyDemo = () => (
  <div className="flex flex-col gap-4">
    <DemoBlock title="Iconify">
      {/* 图标选择器，放一个按钮就够了。回车搜索 iconify-server 的图标，右键 Add 加进 packages/icons； */}
      <Iconify />
    </DemoBlock>
  </div>
);
