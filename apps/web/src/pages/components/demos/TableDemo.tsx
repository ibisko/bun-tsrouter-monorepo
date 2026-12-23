import { Button, Table, cn, type Columns } from '@packages/ui';
import { useState } from 'react';

type User = {
  id: number;
  name: string;
  email: string;
  status: 'active' | 'disabled';
  createdAt: string;
};

const names = ['张三', '李四', '王五', '赵六', '孙七', '周八'];

const users: User[] = Array.from({ length: 12 }, (_, index): User => {
  const id = index + 1;
  return {
    id,
    name: names[index % names.length],
    email: `user${id}@example.com`,
    status: index % 3 === 0 ? 'active' : 'disabled',
    createdAt: `2026-0${(index % 9) + 1}-15`,
  };
});

export const TableDemo = () => {
  const [selectedId, setSelectedId] = useState<number>();

  const columns: Columns<User>[] = [
    // 固定列：fixed 加 stickyOffset，左右两侧的固定列都要给 stickyOffset 才会吸边
    {
      tilte: '姓名',
      dataIndex: 'name',
      width: 120,
      fixed: 'left',
      stickyOffset: 0,
      render: user => <span className={cn(user.id === selectedId && 'font-bold text-primary')}>{user.name}</span>,
    },
    { tilte: '邮箱', dataIndex: 'email', width: 200 },
    {
      tilte: '状态',
      dataIndex: 'status',
      width: 100,
      render: user => (
        <span className={cn('rounded-full px-2 py-0.5 text-xs', user.status === 'active' ? 'bg-primary/15 text-primary' : 'bg-muted-foreground/15 text-muted-foreground')}>
          {user.status}
        </span>
      ),
    },
    { tilte: '创建时间', dataIndex: 'createdAt', width: 120 },
    {
      tilte: '操作',
      dataIndex: 'operation',
      width: 130,
      fixed: 'right',
      stickyOffset: 0,
      render: () => (
        <div className="flex justify-center gap-1">
          <Button size="sm" variant="ghost" className="h-7 px-2 text-xs" onClick={event => event.stopPropagation()}>
            编辑
          </Button>
          <Button size="sm" variant="ghost" className="h-7 px-2 text-xs text-destructive" onClick={event => event.stopPropagation()}>
            删除
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-3">
      {/* 外层是 overflow-auto 容器，限高限宽后左右固定列和上下滚动才会生效 */}
      <Table<User> className="max-h-72 max-w-xl" columns={columns} data={users} onRowClick={user => setSelectedId(user.id)} />
      <div className="text-sm text-muted-foreground">点击行：{selectedId ? `选中了 id 为 ${selectedId} 的用户` : '还没有选中'}</div>
    </div>
  );
};
