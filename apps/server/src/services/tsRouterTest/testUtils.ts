import { expect } from 'bun:test';
import { createAppRouter, ResponseError, TsRouter } from '@packages/tsrouter/client';
import { createLogger, createRouter, websocketHandler, type ReplaceSpecificLeaf } from '@packages/tsrouter/server';
import { corsMiddleware, optionsService } from '@/middlewares/cors';
import { tsRouterTestRouter } from './index';

// 和线上的路由同样的挂法：/api/test/tsRouter/...
const routerTree = { test: { tsRouter: tsRouterTestRouter } };
export type TestRouter = ReplaceSpecificLeaf<typeof routerTree>;

/**
 * 起一个只挂了测试接口的服务（随机端口），再用真实的 client 连它，所以 client 和 server 是一起测的
 * 不经过 main.ts：那样要把线上路由、日志这些都拉起来，跟这里要测的东西无关
 * 返回的 url 用来给用例里自己建的 client 连
 */
export const startTestServer = () => {
  // 用例里会故意触发各种错误，日志全部关掉，免得刷屏
  const logger = createLogger();
  logger.level = 'silent';

  const routes = createRouter({ prefix: '/api', router: routerTree, logger, middlewares: [corsMiddleware], optionsService });
  const server = Bun.serve({ port: 0, routes, websocket: websocketHandler });
  const api = createAppRouter<TestRouter>(new TsRouter({ baseUrl: server.url.href, prefix: '/api' }));

  return { api, url: server.url.href, stop: () => server.stop(true) };
};

export type TestServer = ReturnType<typeof startTestServer>;

/** sse 连接上收到的一条事件 */
type SseListen = Awaited<ReturnType<TestServer['api']['test']['tsRouter']['sse']['counter']['sse']>>;
export type SseEvent = Parameters<Parameters<SseListen>[0]>[0];

/** 拿到 promise 抛出的错误；没抛的话返回 undefined */
export const catchError = async (promise: Promise<unknown>) => {
  try {
    await promise;
  } catch (error) {
    return error;
  }
};

/** 断言 client 抛的是 ResponseError，并且 status、message 都对得上 */
export const expectResponseError = (error: unknown, status: number, message: string) => {
  expect(error).toBeInstanceOf(ResponseError);
  expect(error).toHaveProperty('status', status);
  expect(error).toHaveProperty('message', message);
};

/** 断言连接是被 abort 的 */
export const expectAbortError = (error: unknown) => {
  expect(error).toBeInstanceOf(DOMException);
  expect((error as DOMException).name).toBe('AbortError');
};
