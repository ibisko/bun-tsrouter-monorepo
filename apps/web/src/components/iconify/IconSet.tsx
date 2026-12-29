import React, { useMemo, useRef } from 'react';
import { cn, TableFetchWaterfallGallery } from '@packages/ui';
import { IconifyApi } from './api';
import { Icon } from './Icon';

type IconSetProps = {
  className?: string;
  palette?: boolean;
  kw?: string;
  currentCategoryId?: string;
  currentTags: string[];
  currentIconSets: { prefix: string; name: string }[];
  onClick?: (data: TableItem) => void;
};

export const IconSetGallery = ({ className, palette, kw, currentCategoryId, currentTags, currentIconSets, onClick }: IconSetProps) => {
  return (
    <TableFetchWaterfallGallery<TableItem>
      keyField="prefix"
      className={cn('gap-2 grid-cols-1', className)}
      api={({ skip, take }) =>
        IconifyApi.iconSet.list.post({
          skip,
          take,
          kw,
          palette: palette,
          categoryId: currentCategoryId,
          tags: currentTags,
        })
      }
      render={data => <IconSetItem data={data} onClick={() => onClick?.(data)} current={currentIconSets.some(item => item.prefix === data.prefix)} />}
    />
  );
};

type TableItem = Awaited<ReturnType<typeof IconifyApi.iconSet.list.post>>['data'][number];

type IconSetItemProps = {
  data: TableItem;
  current?: boolean;
  onClick: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => void;
};

export const IconSetItem = ({ data, current, onClick }: IconSetItemProps) => {
  const samplesWrapperRef = useRef<HTMLDivElement>(null);

  const samples = useMemo(() => {
    return data.samples;
  }, []);

  return (
    <div
      className={cn(
        'grid h-20 cursor-pointer grid-cols-[1fr_auto] gap-6 rounded-md p-2',
        current ? 'bg-primary/40' : 'bg-background hover:bg-accent',
      )}
      onClick={e => {
        const dom = e.target as HTMLDivElement;
        const samplesWrapperDom = samplesWrapperRef.current as HTMLDivElement;
        if (samplesWrapperDom.contains(dom)) return;
        onClick(e);
      }}>
      <div className="overflow-hidden">
        <div className="truncate">{data.name}</div>
        <div className="text-sm text-muted-foreground">{data.prefix}</div>
        <div className="text-sm text-muted-foreground">{data._count.icons}</div>
      </div>

      <div className="grid grid-cols-3 gap-1" ref={samplesWrapperRef}>
        {samples.map(id => (
          <Icon className="size-6" id={id} key={id} />
        ))}
      </div>
    </div>
  );
};
