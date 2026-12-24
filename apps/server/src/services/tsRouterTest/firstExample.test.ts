import { afterAll, beforeAll, describe, expect, test } from 'bun:test';
import { ResponseError } from '@packages/tsrouter/client';
import { catchError, startTestServer, type TestServer } from './testUtils';

let server: TestServer;
beforeAll(() => {
  server = startTestServer();
});
afterAll(() => server.stop());

describe('firstExample', () => {
  // 数据存在模块的内存里，所以只断言相对变化
  test('create：返回新增的那条，list 里多出它', async () => {
    const before = await server.api.test.tsRouter.firstExample.list.get();
    const item = await server.api.test.tsRouter.firstExample.create.post({ name: 'tsrouter' });
    expect(item).toEqual({ id: before.length + 1, name: 'tsrouter' });
    expect(await server.api.test.tsRouter.firstExample.list.get()).toEqual([...before, item]);
  });

  test('create：参数校验失败', async () => {
    // 类型是对的（string），但过不了 schema 的 min(1)。错误信息是 zod 生成的，只检查里面点到了哪个字段
    const error = await catchError(server.api.test.tsRouter.firstExample.create.post({ name: '' }));
    expect(error).toBeInstanceOf(ResponseError);
    expect(error).toHaveProperty('status', 400);
    expect(error).toHaveProperty('message', expect.stringContaining('name'));
  });
});
