import { Api } from '@/api';
import { TsxCodemirrorEditor } from '@/components/CodemirrorEditor/TsxCodemirrorEditor';
import { Button, cn } from '@packages/ui';
import { ResponseError, useSse } from '@packages/tsrouter/client';
import { useState } from 'react';
import { DemoBlock } from '../showcase';

// 页面上摆出来的关键代码，取自后端的 sse.ts
const backendCode = `const counterSchema = z.object({ startCount: z.coerce.number(), name: z.string() });

export const counter = procedure.sse(counterSchema, async ({ startCount, name }, { write }) => {
  for (let i = 0; i < 5; i++) {
    await write({ startCount, name });
    startCount++;
  }
};

const intervalSchema = z.object({ interval: z.coerce.number().int().min(100).max(1e4) });

export const keepCounting = procedure.sse(intervalSchema, async ({ interval }, { write, signal }) => {
  for (let count = 0; !signal.aborted; count++) {
    await write({ count });
    await sleep(interval);
  }
};

export const sseRouter = {
  counter,
  keepCounting,
};`;

// 页面上摆出来的关键代码。下面实际跑的那份把收到的内容放进了 state
const callCode = `const listen = await Api.test.tsRouter.sse.counter.sse({
  startCount: 0,
  name: 'tsrouter',
});
await listen(event => console.log(JSON.parse(event.data)));
// 参数类型来自 schema；event.data 是字符串，要自己 parse`;

// 页面上摆出来的关键代码。下面实际跑的那份多了「停止」和「收起」
const useSseCode = `import { useSse } from '@packages/tsrouter/client';

const { listen, close } = useSse(Api.test.tsRouter.sse.keepCounting.sse);

const start = async () => {
  await listen({ interval: 1000 }, event => console.log(JSON.parse(event.data)));
};
// 组件卸载时自动 close，想提前断开就调 close()`;

const Counting = () => {
  const [count, setCount] = useState<number>();
  const [error, setError] = useState('');
  const { listen, close } = useSse(Api.test.tsRouter.sse.keepCounting.sse);

  const start = async () => {
    setCount(0);
    setError('');
    try {
      await listen({ interval: 1000 }, event => setCount(JSON.parse(event.data).count));
    } catch (error) {
      setError(error instanceof ResponseError ? error.message : String(error));
    }
    setCount(undefined);
  };

  return (
    <div className="flex flex-wrap items-center gap-3 text-sm">
      <Button size="sm" disabled={count !== undefined} onClick={start}>
        开始
      </Button>
      <Button size="sm" variant="outline" disabled={count === undefined} onClick={close}>
        停止
      </Button>
      {count !== undefined ? <span className="text-muted-foreground">收到 {count}</span> : error && <span className="text-destructive">{error}</span>}
    </div>
  );
};

type Status = 'idle' | 'listening' | 'done' | 'failed';
const statusText: Record<Status, string> = { idle: '未开始', listening: '接收中…', done: '已结束', failed: '失败' };

export const TsRouterSseDemo = () => {
  const [events, setEvents] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>('idle');
  const [mounted, setMounted] = useState(true);

  const start = async () => {
    setEvents([]);
    setStatus('listening');
    try {
      const listen = await Api.test.tsRouter.sse.counter.sse({ startCount: 0, name: 'tsrouter' });
      await listen(event => setEvents(prev => [...prev, event.data]));
      setStatus('done');
    } catch (error) {
      setEvents(prev => [...prev, `抛出：${error instanceof ResponseError ? error.message : String(error)}`]);
      setStatus('failed');
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <DemoBlock title="后端" className="flex-col items-stretch">
        <TsxCodemirrorEditor className="w-full overflow-hidden" value={backendCode} readOnly />
      </DemoBlock>

      <DemoBlock title="前端：调用" className="flex-col items-stretch gap-3">
        <TsxCodemirrorEditor className="w-full overflow-hidden" value={callCode} readOnly />
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <Button size="sm" disabled={status === 'listening'} onClick={start}>
            开始
          </Button>
          <span className={cn('text-muted-foreground', status === 'failed' && 'text-destructive')}>
            {statusText[status]}，收到 {events.length} 条
          </span>
        </div>
        {events.length > 0 && (
          <div className="flex flex-col gap-1 rounded-lg bg-muted p-3 font-mono text-xs">
            {events.map((event, index) => (
              // 每次开始都会清空重来，用序号当 key 就行
              <div key={index}>{event}</div>
            ))}
          </div>
        )}
      </DemoBlock>

      <DemoBlock title="前端：组件卸载时关闭" className="flex-col items-stretch gap-3">
        <TsxCodemirrorEditor className="w-full overflow-hidden" value={useSseCode} readOnly />
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <Button size="sm" variant="outline" onClick={() => setMounted(!mounted)}>
            {mounted ? '收起' : '展开'}
          </Button>
          <span className="text-muted-foreground">收起就是卸载，连接跟着断开</span>
        </div>
        {mounted && (
          <div className="rounded-lg bg-muted p-3">
            <Counting />
          </div>
        )}
      </DemoBlock>
    </div>
  );
};
