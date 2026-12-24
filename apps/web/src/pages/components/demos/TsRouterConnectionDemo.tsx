import { Api } from '@/api';
import { Button, cn } from '@packages/ui';
import { ResponseError } from '@packages/tsrouter/client';
import { useState } from 'react';
import { DemoBlock } from '../showcase';

type Transport = 'REST' | 'SSE' | 'WebSocket';
type Status = 'idle' | 'testing' | 'success' | 'failed';
type Result = { status: Status; detail: string };

const transports: Transport[] = ['REST', 'SSE', 'WebSocket'];

const statusText: Record<Status, string> = { idle: '未测试', testing: '测试中…', success: '成功', failed: '失败' };
const statusClass: Record<Status, string> = {
  idle: 'text-muted-foreground',
  testing: 'text-muted-foreground',
  success: 'text-green-600',
  failed: 'text-destructive',
};

/** 超过 5 秒还没结果就当连不上，不然会一直停在「测试中」 */
const withTimeout = <T,>(promise: Promise<T>) =>
  Promise.race([promise, new Promise<never>((_, reject) => setTimeout(() => reject(new Error('超时')), 5e3))]);

// 每种连接方式各发一次请求，返回一句话说明结果；连不上直接抛错
const checks: Record<Transport, () => Promise<string>> = {
  async REST() {
    return JSON.stringify(await Api.test.tsRouter.rest.ping.get());
  },
  async SSE() {
    let count = 0;
    const listen = await Api.test.tsRouter.sse.counter.sse({ startCount: 0, name: 'web' });
    await listen(() => {
      count++;
    });
    return `收到 ${count} 条事件`;
  },
  async WebSocket() {
    const ws = await Api.test.tsRouter.ws.echo.ws();
    // 连上后服务端先推一条「连接成功」，收到就算连通；没连上只会等到 close
    const first = await new Promise<string>((resolve, reject) => {
      ws.addEventListener('message', event => resolve(String(event.data)), { once: true });
      ws.addEventListener('close', () => reject(new Error('连接被关闭')), { once: true });
    });
    ws.close(1000);
    return first;
  },
};

const initialResults = () =>
  Object.fromEntries(transports.map(transport => [transport, { status: 'idle', detail: '' }])) as Record<Transport, Result>;

export const TsRouterConnectionDemo = () => {
  const [results, setResults] = useState(initialResults);

  const run = async (transport: Transport) => {
    setResults(prev => ({ ...prev, [transport]: { status: 'testing', detail: '' } }));
    const start = performance.now();
    try {
      const detail = await withTimeout(checks[transport]());
      setResults(prev => ({ ...prev, [transport]: { status: 'success', detail: `${detail}，${Math.round(performance.now() - start)}ms` } }));
    } catch (error) {
      const detail =
        error instanceof ResponseError ? `${error.message}（status ${error.status}）` : error instanceof Error ? error.message : String(error);
      setResults(prev => ({ ...prev, [transport]: { status: 'failed', detail } }));
    }
  };

  const testing = transports.some(transport => results[transport].status === 'testing');

  return (
    <DemoBlock title="需要后端在跑" className="flex-col items-stretch">
      <Button className="self-start" disabled={testing} onClick={() => transports.forEach(run)}>
        开始测试
      </Button>

      {transports.map(transport => {
        const { status, detail } = results[transport];
        return (
          <div key={transport} className="flex items-center gap-3 text-sm">
            <span className="w-20 font-medium">{transport}</span>
            <span className={cn('w-14', statusClass[status])}>{statusText[status]}</span>
            <span className="wrap-anywhere text-muted-foreground">{detail}</span>
          </div>
        );
      })}
    </DemoBlock>
  );
};
