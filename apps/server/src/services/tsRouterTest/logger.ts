import z from 'zod';
import { procedure, ServiceError } from '@packages/tsrouter/server';

const levelSchema = z.object({
  level: z.enum(['debug', 'info', 'warn', 'error']),
});

/** 用 ctx.logger 按指定的级别记一条。它带上了请求方法、路径和 reqId，写在第一个参数里的字段会并进这一行 */
export const logLevel = procedure.get(levelSchema, ({ level }, { logger }) => {
  logger[level]({ costMs: 12 }, '示例日志');
  return { msg: `记了一条 ${level}` };
});

/** 一行日志都没写。出错时框架自己会记一条 error，不用在 service 里再记 */
export const fail = () => {
  throw new ServiceError({ message: '示例：service 出错', data: { need: 1 } });
};

export const loggerRouter = {
  logLevel,
  fail: procedure.get(fail),
};
