import { CodemirrorEditor } from '@/components/CodemirrorEditor';
import { javascript } from '@codemirror/lang-javascript';
import { Icon } from '@/components/iconify/Icon';
import { Iconify } from '@/components/iconify';
import { DemoBlock } from '../showcase';

// 页面上摆出来的关键代码。图标库的搜索、取图标走 iconify-server，本项目已有的图标走 apps/server
const apiCode = `import { IconifyApi } from '@/components/iconify/api';
import { Api } from '@/api';

// 搜索图标，返回里不带 svg 内容
const res = await IconifyApi.icon.list.post({ skip: 0, take: 20, kw: 'folder upload' });

// 按 id 取图标，带 svg 内容（body）
const icons = await IconifyApi.icon.getIcons.post({ icons: res.data.map(item => item.id) });

// 本项目 packages/icons 里已有的图标
const local = await Api.iconifyLocal.listIcon.post({ skip: 0, take: 20 });`;

export const IconifyDemo = () => (
  <div className="flex flex-col gap-4">
    <DemoBlock title="Iconify">
      {/* 图标选择器，放一个按钮就够了。回车搜索 iconify-server 的图标，右键 Add 加进 packages/icons；
          Local Icon 是本项目已有的图标，点开能看代码 */}
      <Iconify />
    </DemoBlock>

    <DemoBlock title="Icon" className="flex-col items-stretch gap-3">
      {/* 单个图标。id 是 iconify-server 里的图标 id，fileName 是 packages/icons/src 里的文件名。
          点图标打开代码，可以加到项目里 */}
      <div className="flex gap-6">
        <Icon id={200216} className="size-10" />
        <Icon fileName="LucideX.tsx" className="size-10" />
      </div>
    </DemoBlock>

    <DemoBlock title="接口" className="flex-col items-stretch">
      <CodemirrorEditor className="w-full overflow-hidden" height="auto" value={apiCode} extensions={[javascript({ jsx: true, typescript: true })]} />
    </DemoBlock>
  </div>
);
