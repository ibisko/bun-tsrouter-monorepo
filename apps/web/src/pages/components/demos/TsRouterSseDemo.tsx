import { Api } from '@/api';
import { CodemirrorEditor } from '@/components/CodemirrorEditor';
import { javascript } from '@codemirror/lang-javascript';
import { Button, cn } from '@packages/ui';
import { ResponseError } from '@packages/tsrouter/client';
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

export const sseRouter = {
  counter,
};`;

// 页面上摆出来的关键代码。下面实际跑的那份把收到的内容放进了 state
const callCode = `const listen = await Api.test.tsRouter.sse.counter.sse({
  startCount: 0,
  name: 'tsrouter',
});
await listen(event => console.log(JSON.parse(event.data)));
// 参数类型来自 schema；event.data 是字符串，要自己 parse`;

type Status = 'idle' | 'listening' | 'done' | 'failed';
const statusText: Record<Status, string> = { idle: '未开始', listening: '接收中…', done: '已结束', failed: '失败' };

export const TsRouterSseDemo = () => {
  const [events, setEvents] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>('idle');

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
        <CodemirrorEditor
          className="w-full overflow-hidden"
          height="auto"
          value={backendCode}
          extensions={[javascript({ jsx: true, typescript: true })]}
        />
      </DemoBlock>

      <DemoBlock title="前端：调用" className="flex-col items-stretch gap-3">
        <CodemirrorEditor
          className="w-full overflow-hidden"
          height="auto"
          value={callCode}
          extensions={[javascript({ jsx: true, typescript: true })]}
        />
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
    </div>
  );
};
