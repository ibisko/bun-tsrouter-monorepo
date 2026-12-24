import z from 'zod';
import { procedure, ServiceError, type Context } from '@packages/tsrouter/server';
import { sleep } from '@packages/utils';

const delaySchema = z.object({
  ms: z.coerce.number().int().min(0).max(1e4),
});

/** 等 ms 毫秒再响应，用来看 client 的 timeout */
export const delay = async ({ ms }: z.output<typeof delaySchema>) => {
  await sleep(ms);
  return { waited: ms };
};

/** 把收到的自定义请求头（x- 开头的）原样返回，用来看 setHeaders 设的有没有带上 */
export const echoHeaders = ({ headers }: Context) => Object.fromEntries([...headers].filter(([key]) => key.startsWith('x-')));

// 发出去的演示凭证，只记在内存里，服务重启就没了
const issuedTokens = new Map<string, number>();
const TOKEN_TTL = 10 * 60 * 1e3;

/** 发一个新的演示凭证 */
export const issueToken = () => {
  // 顺手清掉过期的，免得页面一直开着点的时候越攒越多
  const now = Date.now();
  issuedTokens.forEach((issuedAt, token) => {
    if (now - issuedAt > TOKEN_TTL) issuedTokens.delete(token);
  });
  const token = crypto.randomUUID();
  issuedTokens.set(token, now);
  return { token };
};

/** 请求头 x-token 是刚才发出去的凭证才返回，否则 401：client 收到 401 就会去调 refreshToken */
export const needToken = ({ headers }: Context) => {
  const token = headers.get('x-token');
  if (!token || !issuedTokens.has(token)) {
    throw new ServiceError({ message: '凭证无效或已过期', status: 401 });
  }
  return { msg: '凭证有效', token };
};

export const clientOptionsRouter = {
  delay: procedure.get(delaySchema, delay),
  echoHeaders: procedure.get(echoHeaders),
  issueToken: procedure.get(issueToken),
  needToken: procedure.get(needToken),
};
