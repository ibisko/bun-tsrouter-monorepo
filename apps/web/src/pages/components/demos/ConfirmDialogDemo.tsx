import { Button, ConfirmDialog } from '@packages/ui';
import { useState } from 'react';
import { toast } from 'sonner';
import { DemoBlock } from '../showcase';

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const ConfirmDialogDemo = () => {
  const [deleted, setDeleted] = useState(false);

  return (
    <div className="flex flex-col gap-4">
      <DemoBlock title="onConfirm" className="flex-col items-start gap-3">
        {/* onConfirm 返回 Promise：resolve 后自动关闭 */}
        <ConfirmDialog
          title="删除确认"
          trigger={<Button variant="destructive">删除</Button>}
          cancelBtnText="取消"
          confirmBtnText="确认删除"
          onConfirm={async () => {
            await sleep(800); // 模拟删除请求
            setDeleted(true);
          }}>
          <div className="text-sm">确定要删除这条数据吗？</div>
        </ConfirmDialog>
        {deleted && <span className="text-sm text-muted-foreground">已删除</span>}
      </DemoBlock>

      <DemoBlock title="onError" className="flex-col items-start gap-3">
        {/* onConfirm 抛错（reject）时对话框不关闭，错误交给 onError */}
        <ConfirmDialog
          title="会失败的请求"
          trigger={<Button variant="outline">失败的 onConfirm</Button>}
          onConfirm={async () => {
            await sleep(800);
            throw new Error('删除失败');
          }}
          onError={error => toast.error((error as Error).message)}>
          <div className="text-sm">失败时对话框不关闭。</div>
        </ConfirmDialog>
      </DemoBlock>
    </div>
  );
};
