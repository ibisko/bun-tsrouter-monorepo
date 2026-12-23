import { afterAll, beforeAll, describe, expect, test } from 'bun:test';
import { ResponseError } from '@packages/tsrouter/client';
import { catchError, expectResponseError, startTestServer, type TestServer } from './testUtils';

let server: TestServer;
beforeAll(() => {
  server = startTestServer();
});
afterAll(() => server.stop());

describe('rest', () => {
  const params = { id: 1, name: 'nnhu' };

  test('无请求参数，正常获取结果', async () => {
    expect(await server.api.test.tsRouter.rest.ping.get()).toEqual({ msg: 'pong' });
  });

  // 每种方法各测一次：GET 的参数走 query，其余走 JSON body
  test('get 带参数，原样返回', async () => {
    expect(await server.api.test.tsRouter.rest.getParams.get(params)).toEqual(params);
  });

  test('post 带参数，原样返回', async () => {
    expect(await server.api.test.tsRouter.rest.postParams.post(params)).toEqual(params);
  });

  test('patch 带参数，原样返回', async () => {
    expect(await server.api.test.tsRouter.rest.patchParams.patch(params)).toEqual(params);
  });

  test('put 带参数，原样返回', async () => {
    expect(await server.api.test.tsRouter.rest.putParams.put(params)).toEqual(params);
  });

  test('delete 带参数，原样返回', async () => {
    expect(await server.api.test.tsRouter.rest.deleteParams.delete(params)).toEqual(params);
  });

  test('参数校验失败', async () => {
    // 故意少传 name。错误信息是 zod 生成的，只检查里面点到了哪个字段
    const error = await catchError(server.api.test.tsRouter.rest.getParams.get({ id: 1 } as never));
    expect(error).toBeInstanceOf(ResponseError);
    expect(error).toHaveProperty('status', 400);
    expect(error).toHaveProperty('message', expect.stringContaining('name'));
  });

  test('server 失败响应', async () => {
    const error = await catchError(server.api.test.tsRouter.rest.fail.get());
    expectResponseError(error, 400, 'Test service error');
  });
});
