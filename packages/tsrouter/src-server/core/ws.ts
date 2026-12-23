import type { Context, ServiceClass, WebSocketData } from '../type';
import type { ProcedureDef } from '@/src-client/type';
import { parseZodSchema, trycatchAndMiddlewaresHandle } from '../utils';
import type { AwaitedReturn, Func } from '@packages/utils/types';
import { nanoid, RestApiMethod } from '@packages/utils';
import { z } from 'zod';

// wsid → 这个连接自己的 handler，握手前登记，断开后移除
const services = new Map<string, WebsocketService>();

class WebsocketServiceClass implements ServiceClass {
  method: RestApiMethod = 'get';

  set(...args: unknown[]) {
    let zodSchema: z.ZodObject | undefined;
    let service: Func;
    if (typeof args[0] !== 'function') {
      zodSchema = args[0] as z.ZodObject;
      service = args[1] as Func;
    } else {
      service = args[0] as Func;
    }

    return trycatchAndMiddlewaresHandle(this.method, async (request, server, ctx) => {
      const wsid = nanoid();
      let s;
      const param = zodSchema ? await parseZodSchema(request, zodSchema) : undefined;
      if (param) {
        s = await service(param, ctx);
      } else {
        s = await service(ctx);
      }
      services.set(wsid, s);
      const ok = server.upgrade(request, { data: { wsid } });
      if (!ok) {
        services.delete(wsid);
        return new Response('需要 WebSocket 升级请求', { status: 400, headers: ctx.resHeaders });
      }
    });
  }
}

type Handle = {
  <S extends NonParamService>(service: S): ProcedureDef<'ws', Func, AwaitedReturn<S>>;
  <T extends z.ZodObject, S extends HasParamService<T>>(schema: T, service: S): ProcedureDef<'ws', T, AwaitedReturn<S>>;
};

type WebsocketService = Bun.WebSocketHandler<WebSocketData>;
type HasParamService<T extends z.ZodObject> = (param: z.output<T>, ctx: Context) => Bun.MaybePromise<WebsocketService>;
type NonParamService = (ctx: Context) => Bun.MaybePromise<WebsocketService>;

export const createWebsocket =
  (): Handle =>
  (...args: unknown[]) => {
    return new WebsocketServiceClass().set(...args) as unknown as ProcedureDef<'ws', Func>;
  };

/** 传给 Bun.serve 的 websocket 选项：Bun 只收一个，这里按 wsid 转发给对应连接的 handler */
export const websocketHandler: WebsocketService = {
  open: (ws, ...args) => services.get(ws.data.wsid)?.open?.(ws, ...args),
  message: (ws, ...args) => services.get(ws.data.wsid)?.message?.(ws, ...args),
  close: async (ws, ...args) => {
    const service = services.get(ws.data.wsid);
    services.delete(ws.data.wsid);
    await service?.close?.(ws, ...args);
  },
  ping: (ws, ...args) => services.get(ws.data.wsid)?.ping?.(ws, ...args),
  pong: (ws, ...args) => services.get(ws.data.wsid)?.pong?.(ws, ...args),
  drain: (ws, ...args) => services.get(ws.data.wsid)?.drain?.(ws, ...args),
  error: (error, ws) => services.get(ws.data.wsid)?.error?.(error, ws),
};
