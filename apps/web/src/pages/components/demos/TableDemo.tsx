import { Button, Table, cn } from '@packages/ui';
import { useState } from 'react';
import { DemoBlock } from '../showcase';

type User = {
  id: number;
  name: string;
  email: string;
  phone: string;
  department: string;
  age: number;
  status: 'active' | 'disabled';
  createdAt: string;
};

const names = ['张三', '李四', '王五', '赵六', '孙七', '周八'];
const departments = ['研发', '设计', '运营', '市场'];

const users: User[] = Array.from({ length: 12 }, (_, index): User => {
  const id = index + 1;
  return {
    id,
    name: names[index % names.length],
    email: `user${id}@example.com`,
    phone: `1380000${String(id).padStart(4, '0')}`,
    department: departments[index % departments.length],
    age: 20 + (index % 5) * 3,
    status: index % 3 === 0 ? 'active' : 'disabled',
    createdAt: `2026-0${(index % 9) + 1}-15`,
  };
});

export const TableDemo = () => {
  const [selectedId, setSelectedId] = useState<number>();

  return (
    <div className="flex flex-col gap-4">
      <DemoBlock title="用法" className="flex-col items-stretch gap-3">
        {/* 行的类型从 data 推出来，columns 里的 render 和 onRowClick 拿到的就是 User。
            外层是 overflow-auto 容器，限高限宽后左右固定列和上下滚动才会生效 */}
        <Table
          className="max-h-72 w-full"
          columns={[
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
            { tilte: '手机号', dataIndex: 'phone', width: 130 },
            { tilte: '部门', dataIndex: 'department', width: 80 },
            { tilte: '年龄', dataIndex: 'age', width: 80 },
            // render：这一格自己画，拿到的是整行的数据
            {
              tilte: '状态',
              dataIndex: 'status',
              width: 100,
              render: user => (
                <span
                  className={cn(
                    'rounded-full px-2 py-0.5 text-xs',
                    user.status === 'active' ? 'bg-primary/15 text-primary' : 'bg-muted-foreground/15 text-muted-foreground',
                  )}>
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
                  <Button size="sm" variant="ghost" onClick={event => event.stopPropagation()}>
                    编辑
                  </Button>
                  <Button size="sm" variant="ghost" className="text-destructive" onClick={event => event.stopPropagation()}>
                    删除
                  </Button>
                </div>
              ),
            },
          ]}
          data={users}
          // 点击行
          onRowClick={user => setSelectedId(user.id)}
        />
      </DemoBlock>
    </div>
  );
};
