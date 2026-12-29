import { promises as fs } from 'fs';
import { afterAll, describe, expect, test } from 'bun:test';
import { createAppRouter, TsRouter } from '@packages/tsrouter/client';
import { createLogger, createRouter, websocketHandler, type ReplaceSpecificLeaf } from '@packages/tsrouter/server';
import { corsMiddleware, optionsService } from '@/middlewares/cors';
import { loggerRouter } from './logger';
import { catchError, expectResponseError } from './testUtils';
import { tmpFile } from './tmp';

// 日志写进 __tmp 下的一个目录，跑完整个删掉
const dirPath = tmpFile(`logger.test.${crypto.randomUUID()}`);
const routerTree = { test: { tsRouter: { logger: loggerRouter } } };
const routes = createRouter({ prefix: '/api', router: routerTree, logger: createLogger({ dirPath }), middlewares: [corsMiddleware], optionsService });
const server = Bun.serve({ port: 0, routes, websocket: websocketHandler });
const api = createAppRouter<ReplaceSpecificLeaf<typeof routerTree>>(new TsRouter({ baseUrl: server.url.href, prefix: '/api' }));

afterAll(async () => {
  server.stop(true);
  await fs.rm(dirPath, { recursive: true, force: true });
});

type Line = { level: number; req: { method: string; url: string }; reqId: number; step?: string; msg?: string; costMs?: number; data?: unknown };

const logFile = Bun.file(`${dirPath}/app.log`);

/** app.log 里已经写进去的行。文件是异步写的：不够 count 行就等一等，最多等 2 秒 */
const readLog = async (count: number) => {
  let lines: Line[] = [];
  for (let i = 0; i < 100 && lines.length < count; i++) {
    if (await logFile.exists())
      lines = (await logFile.text())
        .split('\n')
        .filter(Boolean)
        .map(line => JSON.parse(line));
    if (lines.length < count) await Bun.sleep(20);
  }
  return lines;
};

describe('logger', () => {
  test('service 里记的：带着请求方法、路径、reqId，字段和消息都在', async () => {
    expect(await api.test.tsRouter.logger.logLevel.get({ level: 'warn' })).toEqual({ msg: '记了一条 warn' });

    // 一个请求两行：进来的那行，service 里记的那行
    const lines = await readLog(2);
    expect(lines).toHaveLength(2);
    expect(lines[0]).toMatchObject({ level: 30, req: { method: 'GET', url: '/api/test/ts-router/logger/log-level' } });
    expect(lines[1]).toMatchObject({ level: 40, reqId: lines[0].reqId, step: 'service', costMs: 12, msg: '示例日志' });
  });

  test('debug 不写：默认级别是 info', async () => {
    await api.test.tsRouter.logger.logLevel.get({ level: 'debug' });

    // 只多了进来的那一行
    expect(await readLog(3)).toHaveLength(3);
  });

  test('service 抛 ServiceError：自己没记，也有一条 error，step 是 service', async () => {
    const error = await catchError(api.test.tsRouter.logger.fail.get());
    expectResponseError(error, 400, '示例：service 出错');

    const lines = await readLog(5);
    expect(lines).toHaveLength(5);
    expect(lines[4]).toMatchObject({ level: 50, reqId: lines[3].reqId, step: 'service', msg: '示例：service 出错', data: { need: 1 } });
  });
});
