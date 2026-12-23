import z from 'zod';
import { procedure, ServiceError } from '@packages/tsrouter/server';

const paramsSchema = z.object({
  id: z.coerce.number(),
  name: z.string(),
});

/** 无参数，返回固定内容 */
export const ping = () => ({ msg: 'pong' });

/** 把收到的参数原样返回：GET 取 query，其余方法取 JSON body */
export const echoParams = (params: z.output<typeof paramsSchema>) => params;

/** 主动抛出 ServiceError，client 收到的是 ResponseError（status、message 原样带过去） */
export const fail = () => {
  throw new ServiceError({ message: 'Test service error' });
};

export const restRouter = {
  ping: procedure.get(ping),
  fail: procedure.get(fail),
  // 同一个处理函数每种方法注册一份。key 不能直接叫 get / post：client 把这些名字留给了请求方法
  getParams: procedure.get(paramsSchema, echoParams),
  postParams: procedure.post(paramsSchema, echoParams),
  patchParams: procedure.patch(paramsSchema, echoParams),
  putParams: procedure.put(paramsSchema, echoParams),
  deleteParams: procedure.delete(paramsSchema, echoParams),
};
