# tsrouter

对 `Bun.Server` routers 的封装，参考了 `trpc`、`elysia`。server 用嵌套对象定义路由，web 拿着同一个对象调用，参数和返回值都有类型。

```ts
// apps/server/src/services/demo/rest.ts
import z from 'zod';
import { procedure } from '@packages/tsrouter/server';

const paramsSchema = z.object({
  id: z.coerce.number(),
  name: z.string(),
});

export const ping = procedure.get(() => ({ msg: 'pong' }));
export const echoParams = procedure.get(paramsSchema, params => params);

// 对象的 key 就是路径的一段
export const restRouter = {
  ping,
  echoParams,
};
```

```ts
// apps/server/src/router/tsrouter.ts
const mainRouterTree = {
  demo: { rest: restRouter },
};

export const mainRouter = createRouter({
  prefix: '/api',
  logger,
  middlewares: [corsMiddleware],
  router: mainRouterTree,
  optionsService,
});

// 给 web 用的类型。main.ts 里 Bun.serve({ routes: mainRouter, websocket })，再把它 export 出去
export type AppRouter = ReplaceSpecificLeaf<typeof mainRouterTree>;
```

```ts
// apps/web/src/api/index.ts
import type { AppRouter } from '@apps/server/client';
import { createAppRouter, TsRouter } from '@packages/tsrouter/client';

const ins = new TsRouter({ baseUrl: import.meta.env.VITE_BASE_URL!, prefix: '/api' });
export const Api = createAppRouter<AppRouter>(ins);

// 对象的 key 就是路径，最后一位是请求方法
await Api.demo.rest.ping.get();
// GET 的参数走 query，其余方法走 JSON body
await Api.demo.rest.echoParams.get({ id: 1, name: 'a' });
```

## 路径规则

- key 转成 kebab-case 当路径：`{ demo: { rest: … } }` → `/api/demo/rest/…`
- key 以 `$` 开头是动态参数：`$id` → `/:id`
- key 不能叫 `get` / `post` / `ws` 这些名字，client 把它们留给了请求方法

## 请求方法

| server                           | client                                                | 说明                                                                           |
| -------------------------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------ |
| `procedure.get / post / …`       | `.get() / .post() / …`                                | 第一个参数传 zod schema（可省略），校验后的参数交给 service                    |
| `procedure.sse`                  | `.sse()` 返回 `listen(onEvent)`                       | service 的最后一个参数是 `{ write }`，`await write(data)` 推一条               |
| `procedure.ws`                   | `.ws()` 返回 `WebSocket`                              | 握手时执行一次 service，返回这条连接的 handler（`open` / `message` / `close`） |
| `procedure.postFormData`         | `.postFormData(formData)`                             | 上传表单                                                                       |
| `procedure.putFile / putFileXhr` | `.putFile(file)` / `.putFileXhr(file, { onPercent })` | 请求体直接是文件流                                                             |
| `procedure.download`             | `.download()` 返回 `Response`                         | 本质是 get，service 返回文件流                                                 |

- 除了 ws，都能在最后一个参数传 `{ query, headers, signal, timeout, skipRefreshToken }`

## 在组件里用 sse

`useSse` 把调用绑在组件上，组件卸载时自动断开：

```ts
import { useSse } from '@packages/tsrouter/client';

const { listen, close } = useSse(Api.test.tsRouter.sse.counter.sse);
await listen({ startCount: 0, name: 'tsrouter' }, event => console.log(JSON.parse(event.data)));
```

- 同时只有一条连接，再 `listen` 会先关掉上一条；`close()` 可以提前断开
- 服务端推完、被 `close()`、组件卸载，`listen` 都正常返回；其余错误照常抛

## 错误

- service 里抛 `ServiceError({ message, status?, data? })`，`status` 默认 400；参数校验不过也是 400，其余异常返回 500
- web 收到的是 `ResponseError`，`status`、`message` 原样带过来

## 日志

`createLogger` 创建一个 pino logger，传给 `createRouter`：

```ts
// apps/server/src/router/tsrouter.ts
export const logger = createLogger({
  pretty: true, // 控制台用 pino-pretty 打印
  dirPath: path.join(process.cwd(), 'log'), // 同时写进 log/app.log，不传就只打控制台
  maxDirSize: 10 * 1024 ** 3, // 目录里日志文件的总上限，到了就不再写文件
});
```

service 的最后一个参数是 ctx，`ctx.logger` 是带着请求方法、路径、`reqId` 的子 logger：

```ts
// apps/server/src/services/tsRouterTest/logger.ts
export const logLevel = procedure.get(levelSchema, ({ level }, { logger }) => {
  logger[level]({ costMs: 12 }, '示例日志'); // 对象里的字段并进这一行
  return { msg: `记了一条 ${level}` };
});
```

- 不用自己记的：每个请求进来记一条 info，出错记一条 error，`step` 是 middleware / validation / service / serviceAccident
- 默认级别是 info，debug 不输出；改 `logger.level`
- `app.log` 满 200 MB 归档成 `app.日期.序号.log.gz`；跨天归档成 `app.日期.序号.log`，放满 `compressDays` 天（默认 3）后在跨天时压成 `.log.gz`

每种方法的完整写法看 `apps/server/src/services/tsRouterTest/`，测试在旁边的 `*.test.ts`。web 里 tsrouter 的每个方法、`new TsRouter` 的各个参数、日志都有一页能点的例子，从 `/tsrouter-basic` 开始。
