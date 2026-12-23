import { CodiconSearchLarge, MaterialSymbolsSaveOutlineRounded } from '@packages/icons';
import { ContextMenu } from '@packages/ui';
import { useState, type ComponentProps } from 'react';
import { toast } from 'sonner';

// MenuItem 类型没有从 @packages/ui 导出，这里从 props 里取出来用
type MenuItem = NonNullable<ComponentProps<typeof ContextMenu>['menus']>[number];

export const ContextMenuDemo = () => {
  const [lastAction, setLastAction] = useState('还没点过菜单');

  const menus: MenuItem[] = [
    // prefix / suffix 在行的左右两侧；onClick 拿到的是关闭菜单的函数：点了不会自动关，要自己调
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
    // render：这一行完全自己画
    { key: 'custom', render: <div className="p-1.5 text-xs text-muted-foreground">render 出来的一行</div> },
  ];

  return (
    <div className="flex flex-col gap-3">
      {/* ContextMenu 会把 ref 和 onContextMenu 合并到子元素上，所以子元素要是一个 DOM 元素 */}
      <ContextMenu
        menus={menus}
        menuClassName="min-w-44"
        // customMenu：追加在所有菜单项后面的自定义内容
        customMenu={<div className="mt-1 border-t border-foreground/15 p-1.5 text-center text-xs text-muted-foreground">customMenu 追加的内容</div>}>
        <div className="flex h-32 w-full cursor-context-menu items-center justify-center rounded-lg border border-dashed text-sm text-muted-foreground">
          在这个区域点击右键
        </div>
      </ContextMenu>
      <div className="text-sm text-muted-foreground">{lastAction}</div>
    </div>
  );
};
