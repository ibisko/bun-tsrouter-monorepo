import { Pagination, Table } from '@packages/ui';
import { useState } from 'react';

const TAKE = 5;
const TOTAL = 42;

const allRows = Array.from({ length: TOTAL }, (_, index) => ({ id: index + 1, name: `记录 ${index + 1}` }));

export const PaginationDemo = () => {
  // skip 是已经跳过的条数，不是页码；当前页和总页数组件内部自己算
  const [skip, setSkip] = useState(0);

  return (
    <div className="flex max-w-md flex-col gap-3">
      <Table columns={[{ tilte: 'ID', dataIndex: 'id' }, { tilte: '名称', dataIndex: 'name' }]} data={allRows.slice(skip, skip + TAKE)} />
      <Pagination skip={skip} take={TAKE} total={TOTAL} onChange={setSkip} />
    </div>
  );
};
