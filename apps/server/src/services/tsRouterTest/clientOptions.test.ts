import { afterAll, beforeAll, describe, expect, test } from 'bun:test';
import { createAppRouter, RefreshFailed, ResponseError, TsRouter } from '@packages/tsrouter/client';
import { catchError, expectResponseError, startTestServer, type TestRouter, type TestServer } from './testUtils';

let server: TestServer;
beforeAll(() => {
  server = startTestServer();
});
afterAll(() => server.stop());

// 这一组测的是 new TsRouter 的参数，所以每个用例按自己的参数单独建 client；baseUrl 固定指向测试服务
type ClientOptions = Omit<ConstructorParameters<typeof TsRouter>[0], 'baseUrl'>;
const createClient = (options: ClientOptions) => createAppRouter<TestRouter>(new TsRouter({ baseUrl: server.url, prefix: '/api', ...options }));

describe('clientOptions', () => {
  test('delay：等够时间才响应', async () => {
    const start = performance.now();
    expect(await server.api.test.tsRouter.clientOptions.delay.get({ ms: 100 })).toEqual({ waited: 100 });
    expect(performance.now() - start).toBeGreaterThanOrEqual(100);
  });

  test('delay：最多只等 10 秒', async () => {
    // 错误信息是 zod 生成的，只检查状态码
    const error = await catchError(server.api.test.tsRouter.clientOptions.delay.get({ ms: 2e4 }));
    expect(error).toBeInstanceOf(ResponseError);
    expect(error).toHaveProperty('status', 400);
  });

  test('echoHeaders：把自定义请求头原样返回', async () => {
    expect(await server.api.test.tsRouter.clientOptions.echoHeaders.get(null, { headers: { 'x-demo': 'per-request' } })).toEqual({
      'x-demo': 'per-request',
    });
  });

  test('setHeaders：每个请求都带上', async () => {
    const api = createClient({ setHeaders: headers => headers.set('x-demo', 'from-setHeaders') });
    expect(await api.test.tsRouter.clientOptions.echoHeaders.get()).toEqual({ 'x-demo': 'from-setHeaders' });
  });

  test('单个请求传的 headers 盖过 setHeaders', async () => {
    const api = createClient({ setHeaders: headers => headers.set('x-demo', 'from-setHeaders') });
    expect(await api.test.tsRouter.clientOptions.echoHeaders.get(null, { headers: { 'x-demo': 'per-request' } })).toEqual({ 'x-demo': 'per-request' });
  });

  test('timeout：等不到响应就抛错', async () => {
    const api = createClient({ timeout: 50 });
    const start = performance.now();
    const error = await catchError(api.test.tsRouter.clientOptions.delay.get({ ms: 300 }));
    expect(error).toBeInstanceOf(DOMException);
    expect(error).toHaveProperty('name', 'TimeoutError');
    expect(error).toHaveProperty('message', 'Request timed out');
    // 是 client 自己等不及了，不是等 server 等完
    expect(performance.now() - start).toBeLessThan(300);
  });

  test('单个请求传的 timeout 盖过全局的', async () => {
    const api = createClient({ timeout: 50 });
    expect(await api.test.tsRouter.clientOptions.delay.get({ ms: 150 }, { timeout: 1000 })).toEqual({ waited: 150 });
  });

  test('onResponseError：出错时先调它，再把错误抛出来', async () => {
    const received: unknown[] = [];
    const api = createClient({
      onResponseError: error => {
        received.push(error);
      },
    });
    const error = await catchError(api.test.tsRouter.rest.fail.get());
    expectResponseError(error, 400, 'Test service error');
    expect(received).toHaveLength(1);
    expect(received[0]).toBe(error);
  });

  test('onResponseError：请求成功时不调', async () => {
    const received: unknown[] = [];
    const api = createClient({
      onResponseError: error => {
        received.push(error);
      },
    });
    await api.test.tsRouter.rest.ping.get();
    expect(received).toEqual([]);
  });

  test('没配 refreshToken：401 直接抛出来', async () => {
    const api = createClient({ setHeaders: headers => headers.set('x-token', 'expired-token') });
    const error = await catchError(api.test.tsRouter.clientOptions.needToken.get());
    expectResponseError(error, 401, '凭证无效或已过期');
  });

  test('refreshToken：401 后换凭证，原请求自动重试', async () => {
    let token = 'expired-token';
    let refreshCount = 0;
    const api = createClient({
      setHeaders: headers => headers.set('x-token', token),
      async refreshToken() {
        refreshCount++;
        token = (await api.test.tsRouter.clientOptions.issueToken.get(null, { skipRefreshToken: true })).token;
      },
    });
    expect(await api.test.tsRouter.clientOptions.needToken.get()).toEqual({ msg: '凭证有效', token });
    expect(refreshCount).toBe(1);
  });

  test('refreshToken：调 abort 就直接放弃，不重试', async () => {
    let refreshCount = 0;
    const api = createClient({
      async refreshToken(abort) {
        refreshCount++;
        abort();
      },
    });
    const error = await catchError(api.test.tsRouter.clientOptions.needToken.get());
    expect(error).toBeInstanceOf(RefreshFailed);
    expect(refreshCount).toBe(1);
  });

  // refreshToken 抛错时 client 每隔 1 秒会再试一次，所以这个用例要跑 2 秒多
  test('refreshToken：抛错会试满 3 次，都失败才抛 RefreshFailed', async () => {
    let refreshCount = 0;
    const api = createClient({
      async refreshToken() {
        refreshCount++;
        throw new Error('换凭证的接口挂了');
      },
    });
    const error = await catchError(api.test.tsRouter.clientOptions.needToken.get());
    expect(error).toBeInstanceOf(RefreshFailed);
    expect(refreshCount).toBe(3);
  });
});
