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
  /** 表头吸顶 */
  stickyHeader?: boolean;
  /** 最后一行不画下边框 */
  hideLastRowBorder?: boolean;
};
export const Table = <T extends Record<string, any> = any>({
  className,
  thClassName,
  tdClassName,
  primaryKey = 'id',
  data,
  columns,
  onRowClick,
  stickyHeader,
  hideLastRowBorder,
}: TableProps<T>) => {
  const fill = columns.some(column => column.fill);
  const lastIndex = (data?.length ?? 0) - 1;

  return (
    <div className={cn('isolate rounded overflow-auto', className)}>
      {/* collapse 模式下单元格边框由 table 统一绘制，不会跟着 sticky 单元格移动，所以改用 separate + spacing-0 */}
      <table className={cn('border-separate border-spacing-0 text-center', fill && 'w-full')}>
        <thead>
          <tr>
            {columns.map((column, index) => (
              <th
                className={cn(
                  'border-b bg-popover',
                  column.fixed ? 'sticky z-10' : 'relative',
                  stickyHeader && (column.fixed ? 'top-0 z-30' : 'sticky top-0 z-20'),
                  fill && !column.fill && 'w-px',
                )}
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
                      hideLastRowBorder && index === lastIndex && 'border-b-0',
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
