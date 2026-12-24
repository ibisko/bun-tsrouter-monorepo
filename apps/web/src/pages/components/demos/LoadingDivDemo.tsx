import { Button, LoadingDiv } from '@packages/ui';
import { useState } from 'react';
import { DemoBlock } from '../showcase';

const loadFor = (setLoading: (loading: boolean) => void) => {
  setLoading(true);
  setTimeout(() => setLoading(false), 1500);
};

export const LoadingDivDemo = () => {
  const [fullLoading, setFullLoading] = useState(false);
  const [localLoading, setLocalLoading] = useState(false);

  return (
    <div className="flex flex-col gap-4">
      <DemoBlock title="默认遮罩" className="flex-col items-start gap-3 text-sm text-muted-foreground">
        {/* 遮罩默认是 fixed 定位、背景透明，会盖住整个页面；loading 为 true 时显示转圈。
            maskColor 改背景色，maskClassName 可以改定位和背景 */}
        <Button size="sm" disabled={fullLoading} onClick={() => loadFor(setFullLoading)}>
          加载 1.5 秒
        </Button>
        <LoadingDiv loading={fullLoading} maskClassName="bg-background/70">
          <div className="rounded-lg border border-dashed p-4">默认遮罩盖住整个页面。</div>
        </LoadingDiv>
      </DemoBlock>

      <DemoBlock title="局部遮罩" className="flex-col items-start gap-3 text-sm text-muted-foreground">
        {/* maskClassName 改成 absolute，遮罩只盖住 LoadingDiv 自己 */}
        <Button size="sm" variant="outline" disabled={localLoading} onClick={() => loadFor(setLocalLoading)}>
          加载 1.5 秒
        </Button>
        <LoadingDiv loading={localLoading} maskClassName="absolute bg-background/70">
          <div className="rounded-lg border border-dashed p-4">遮罩只盖住 LoadingDiv 自己。</div>
        </LoadingDiv>
      </DemoBlock>
    </div>
  );
};
