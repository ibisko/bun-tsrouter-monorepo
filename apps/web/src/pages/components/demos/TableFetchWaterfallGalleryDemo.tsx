import { CodemirrorEditor } from '@/components/CodemirrorEditor';
import { javascript } from '@codemirror/lang-javascript';
import { Switch, TableFetchWaterfallGallery } from '@packages/ui';
import type { TableResponse } from '@packages/utils/types';
import { useMemo, useState } from 'react';
import { DemoBlock } from '../showcase';

type Picture = { id: number; height: number; hue: number };
type Params = { skip: number; take: number };

const TOTAL = 80;

// 本地模拟一个分页接口：延迟 600ms，按 skip / take 返回
const mockApi = async ({ skip, take }: Params): Promise<TableResponse<Picture>> => {
  await new Promise(resolve => setTimeout(resolve, 600));
  return {
    skip,
    take,
    total: TOTAL,
    data: Array.from({ length: take }, (_, index) => skip + index)
      .filter(id => id < TOTAL)
      .map(id => ({ id, height: 80 + ((id * 37) % 110), hue: (id * 47) % 360 })),
  };
};

// 页面上摆出来的关键代码。实际跑的 api 是上面的 mockApi
const apiCode = `// api 收到 { skip, take }，返回 { skip, take, total, data }
type Params = { skip: number; take: number };
type FetchPictures = (params: Params) => Promise<TableResponse<Picture>>;

const fetchPictures: FetchPictures = async ({ skip, take }) => {
  // 实际项目里换成 tsrouter 的分页接口
  // ...
};`;

// 页面上摆出来的关键代码。下面实际跑的那份多了卡片样式和失败开关
const usageCode = `// 滚到底部自动请求下一页，底部显示 loading；失败显示重试按钮，全部加载完后消失
<TableFetchWaterfallGallery
  className="h-96 grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4"
  take={12}
  api={fetchPictures}
  render={picture => (
    <div style={{ height: picture.height }}>
      {picture.id}
    </div>
  )}
/>`;

export const TableFetchWaterfallGalleryDemo = () => {
  const [fail, setFail] = useState(false);

  // 打开开关后只失败一次，点重试就能加载出来
  const api = useMemo(() => {
    let failFirst = fail;
    return (params: Params) => {
      if (failFirst) {
        failFirst = false;
        return Promise.reject(new Error('模拟请求失败'));
      }
      return mockApi(params);
    };
  }, [fail]);

  return (
    <div className="flex flex-col gap-4">
      <DemoBlock title="用法" className="flex-col items-stretch gap-3">
        <label className="flex items-center gap-2 text-sm text-muted-foreground">
          <Switch checked={fail} onCheckedChange={setFail} />
          模拟请求失败
        </label>
        {/* 切换开关时重新挂载，列表加载完后开关照样有效 */}
        <TableFetchWaterfallGallery
          key={String(fail)}
          className="h-96 grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4"
          take={12}
          api={api}
          render={picture => (
            <div
              className="flex items-center justify-center rounded-lg text-sm font-medium text-white"
              style={{ height: picture.height, background: `hsl(${picture.hue} 70% 45%)` }}>
              {picture.id}
            </div>
          )}
        />
        <CodemirrorEditor
          className="w-full overflow-hidden"
          height="auto"
          value={apiCode}
          extensions={[javascript({ jsx: true, typescript: true })]}
        />
        <CodemirrorEditor
          className="w-full overflow-hidden"
          height="auto"
          value={usageCode}
          extensions={[javascript({ jsx: true, typescript: true })]}
        />
      </DemoBlock>
    </div>
  );
};
