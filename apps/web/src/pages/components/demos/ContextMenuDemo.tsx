import { CodiconSearchLarge, MaterialSymbolsSaveOutlineRounded } from '@packages/icons';
import { ContextMenu } from '@packages/ui';
import { useState } from 'react';
import { toast } from 'sonner';
import { DemoBlock } from '../showcase';

// customMenu 里可以放任意内容，这里是一段提示文字
const customMenu = <div className="mt-1 border-t border-foreground/15 p-1.5 text-center text-xs text-muted-foreground">customMenu 追加的内容</div>;

export const ContextMenuDemo = () => {
  const [lastAction, setLastAction] = useState('还没点过菜单');

  return (
    <div className="flex flex-col gap-4">
      <DemoBlock title="用法" className="flex-col items-stretch gap-3 text-sm text-muted-foreground">
        {/* ContextMenu 会把 ref 和 onContextMenu 合并到子元素上，所以子元素要是一个 DOM 元素。
            menus 描述菜单项：prefix / suffix 在行的左右两侧。
            onClick 拿到的是关闭菜单的函数，点了不会自动关，要自己调 */}
        <ContextMenu
          menuClassName="min-w-44"
          menus={[
            {
              key: 'open',
              title: '打开',
              prefix: <CodiconSearchLarge className="size-4" />,
              suffix: '⌘ O',
              onClick: hideMenu => {
                setLastAction('点了「打开」');
                hideMenu();
              },
            },
            {
              key: 'save',
              title: '保存',
              prefix: <MaterialSymbolsSaveOutlineRounded className="size-4" />,
              onClick: hideMenu => {
                toast.success('已保存');
                hideMenu();
              },
            },
            {
              // render：这一行完全自己画
              key: 'custom',
              render: <div className="p-1.5 text-xs text-muted-foreground">render 出来的一行</div>,
            },
          ]}
          // customMenu：追加在所有菜单项后面的自定义内容
          customMenu={customMenu}>
          <div className="grid h-32 cursor-context-menu place-items-center rounded-lg border border-dashed">在这个区域点击右键</div>
        </ContextMenu>
        <div>{lastAction}</div>
      </DemoBlock>
    </div>
  );
};
