import { cn } from '@/utils/cn';
import type { Columns } from './type';
import { camelCase, upperFirst } from 'lodash-es';

type TableProps<T extends Record<string, any>> = {
  className?: string;
  thClassName?: string;
  tdClassName?: string;
  /** 默认是id */
  primaryKey?: string;
  data?: T[] | readonly T[];
  columns: Columns<T>[];
  onRowClick?: (data: any) => void;
};
export const Table = <T extends Record<string, any> = any>({
  className,
  thClassName,
  tdClassName,
  primaryKey = 'id',
  data,
  columns,
  onRowClick,
}: TableProps<T>) => {
  return (
    <div className={cn('rounded overflow-auto', className)}>
      {/* collapse 模式下单元格边框由 table 统一绘制，不会跟着 sticky 单元格移动，所以改用 separate + spacing-0 */}
      <table className={cn('border-separate border-spacing-0 text-center')}>
        <thead>
          <tr>
            {columns.map((column, index) => (
              <th
                className={cn('border-b bg-popover', column.fixed ? 'sticky z-10' : 'relative')}
                style={{
                  [column.fixed || 'left']: column.fixed ? `${column.stickyOffset}px` : 'auto',
                }}
                key={(column.dataIndex as string) ?? index}>
                <div className={cn('p-2 text-nowrap', thClassName)} style={{ width: column.width !== undefined ? `${column.width}px` : 'auto' }}>
                  {column.tilte || upperFirst(camelCase(column.dataIndex as string | undefined))}
                </div>
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="">
          {data?.map((item, index) => (
            <tr className={cn('relative group')} onClick={() => onRowClick?.(item)} key={item[primaryKey] ?? index}>
              {columns.map(column => {
                return (
                  <td
                    className={cn(
                      'border-b group-hover:bg-popover bg-background',
                      column.fixed ? 'sticky z-10' : 'relative',
                      column.fixed === 'left' && 'border-r',
                      column.fixed === 'right' && 'border-l',
                    )}
                    style={{
                      [column.fixed || 'left']: column.fixed ? `${column.stickyOffset}px` : 'auto',
                    }}
                    key={column.dataIndex as string}>
                    <div
                      className={cn('p-2 truncate', tdClassName)}
                      style={{
                        width: column.width !== undefined ? `${column.width}px` : 'auto',
                      }}>
                      {column.render ? column.render(item) : item[column.dataIndex]}
                    </div>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
