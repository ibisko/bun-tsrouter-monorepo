import { TableFetchWaterfallGallery } from '@packages/ui';
import type { TableResponse } from '@packages/utils/types';

type Picture = { id: number; height: number; hue: number };

const TOTAL = 80;

// 本地模拟一个分页接口：延迟 600ms，按 skip / take 返回。实际项目里换成 tsrouter 的接口就行
const mockApi = async ({ skip, take }: { skip: number; take: number }): Promise<TableResponse<Picture>> => {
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

export const TableFetchWaterfallGalleryDemo = () => (
  // api 收到 { skip, take }：滚到底部自动请求下一页，请求期间底部显示 loading，全部加载完后它消失
  <TableFetchWaterfallGallery
    className="h-96 grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4"
    take={12}
    api={mockApi}
    render={picture => (
      <div className="flex items-center justify-center rounded-lg text-sm font-medium text-white" style={{ height: picture.height, background: `hsl(${picture.hue} 70% 45%)` }}>
        {picture.id}
      </div>
    )}
  />
);
