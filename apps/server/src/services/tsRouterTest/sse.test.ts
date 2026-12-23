import { afterAll, beforeAll, describe, expect, test } from 'bun:test';
import { catchError, expectAbortError, startTestServer, type SseEvent, type TestServer } from './testUtils';

let server: TestServer;
beforeAll(() => {
  server = startTestServer();
});
afterAll(() => server.stop());

// 把一次连接收到的事件全部读完
const collect = async (listen: (onEvent: (event: SseEvent) => void) => Promise<void>) => {
  const events: SseEvent[] = [];
  await listen(event => events.push(event));
  return events;
};

describe('sse', () => {
  test('正常获取结果', async () => {
    const listen = await server.api.test.tsRouter.sse.counter.sse({ startCount: 3, name: 'nnhu' });
    const events = await collect(listen);
    expect(events.map(event => JSON.parse(event.data))).toEqual([
      { startCount: 3, name: 'nnhu' },
      { startCount: 4, name: 'nnhu' },
      { startCount: 5, name: 'nnhu' },
      { startCount: 6, name: 'nnhu' },
      { startCount: 7, name: 'nnhu' },
    ]);
    expect(events.map(event => event.id)).toEqual(['0', '1', '2', '3', '4']);
  });

  test('连接上就断开', async () => {
    const abortController = new AbortController();
    const listen = await server.api.test.tsRouter.sse.counter.sse({ startCount: 0, name: 'nnhu' }, { signal: abortController.signal });
    abortController.abort();

    const error = await catchError(listen(() => {}));
    expectAbortError(error);
  });

  test('响应过程 server 发生错误', async () => {
    // 服务端推 1 条后抛异常：这条消息照常收到，异常变成一条 SERVICE_ERROR 事件，然后连接结束
    const listen = await server.api.test.tsRouter.sse.fail.sse();
    const events = await collect(listen);
    expect(events).toHaveLength(2);
    expect(events[0]).toMatchObject({ event: 'message', data: 'first message' });
    expect(events[1]).toMatchObject({ event: 'SERVICE_ERROR', data: '期望异常' });
  });

  test('响应过程突然中断', async () => {
    const abortController = new AbortController();
    const listen = await server.api.test.tsRouter.sse.fail.sse(null, { signal: abortController.signal });

    let count = 0;
    const error = await catchError(
      listen(() => {
        count++;
        // 收到第一条就断，服务端还在等的那 1 秒里不会再有消息
        abortController.abort();
      }),
    );
    expect(count).toBe(1);
    expectAbortError(error);
  });
});
