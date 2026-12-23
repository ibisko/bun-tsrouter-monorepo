import { Button, LoadingDiv } from '@packages/ui';
import { useState } from 'react';

const loadFor = (setLoading: (loading: boolean) => void) => {
  setLoading(true);
  setTimeout(() => setLoading(false), 1500);
};

export const LoadingDivDemo = () => {
  const [fullLoading, setFullLoading] = useState(false);
  const [localLoading, setLocalLoading] = useState(false);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-3">
        <Button size="sm" disabled={fullLoading} onClick={() => loadFor(setFullLoading)}>
          默认遮罩，加载 1.5 秒
        </Button>
        <Button size="sm" variant="outline" disabled={localLoading} onClick={() => loadFor(setLocalLoading)}>
          局部遮罩，加载 1.5 秒
        </Button>
      </div>

      {/* 遮罩默认是 fixed 定位、背景透明；maskColor 改背景色，maskClassName 可以改定位和背景 */}
      <LoadingDiv loading={fullLoading} maskClassName="bg-background/70">
        <div className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">默认遮罩比这个容器大得多，会盖住整个面板，点上面的按钮试试。</div>
      </LoadingDiv>

      <LoadingDiv loading={localLoading} maskClassName="absolute bg-background/70">
        <div className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">传 maskClassName 为 absolute 时，遮罩只盖住 LoadingDiv 自己。</div>
      </LoadingDiv>
    </div>
  );
};
