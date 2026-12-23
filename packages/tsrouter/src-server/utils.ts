import z from 'zod';
import type { BunServeHandler, Context, RouterSetup } from './type';
import { MiddlewareError, ServiceError, ValidationError } from './error';

export const parseZodSchema = async (request: Bun.BunRequest, zodSchema: z.ZodObject) => {
  let param;
  if (request.method.toUpperCase() === 'GET') {
    const url = new URL(request.url);
    param = url.searchParams.toJSON();
  } else {
    param = await request.json();
  }

  const resparse = z.safeParse(zodSchema, param);
  if (resparse.error) {
    throw new ValidationError(z.prettifyError(resparse.error));
  }
  return resparse.data as z.output<typeof zodSchema>;
};

let reqId = 0;
type BunServeHandlerParameters = Parameters<BunServeHandler>;
type Callback = (request: BunServeHandlerParameters[0], server: BunServeHandlerParameters[1], ctx: Context) => ReturnType<BunServeHandler>;
export const trycatchAndMiddlewaresHandle = (method: string, callback: Callback): RouterSetup => {
  return (routePath, logger, middlewares, optionsService) => {
    const methodService: BunServeHandler = async (request, server) => {
      reqId++;
      const reqLogger = logger.child({
        req: {
          method: request.method.toUpperCase(),
          url: new URL(request.url).pathname,
        },
        reqId,
      });

      const resHeaders = new Headers();
      resHeaders.set('Content-Type', 'application/json');

      const pattern = new URLPattern({ pathname: routePath });
      const match = pattern.exec(request.url);
      const params = match!.pathname.groups;

      const ctx: Context = {
        url: request.url,
        params: params,
        ip: server.requestIP(request),
        headers: request.headers,
        resHeaders,
        body: request.body,
        logger: reqLogger,
      };

      try {
        for (const mid of middlewares) {
          await mid(request, ctx);
        }
        ctx.logger.info({});
        ctx.logger = ctx.logger.child({ step: 'service' });
        return await callback(request, server, ctx);
      } catch (error) {
        if (error instanceof MiddlewareError) {
          ctx.logger.error({
            step: 'middleware',
            func: error.func,
            msg: error.message,
            reason: error.reason,
            data: error.data,
          });
          return new Response(error.message, {
            status: error.status,
            headers: ctx.resHeaders,
          });
        } else if (error instanceof ValidationError) {
          ctx.logger.error({ step: 'validation', msg: error.message });
          return new Response(error.message, { status: 400, headers: ctx.resHeaders });
        } else if (error instanceof ServiceError) {
          ctx.logger.error({
            step: 'service',
            msg: error.message,
            reason: error.reason,
            data: error.data,
          });
          return new Response(error.message, { status: error.status, headers: ctx.resHeaders });
        } else if (error instanceof Error) {
          ctx.logger.error({
            step: 'serviceAccident',
            msg: error.message,
            data: { stack: error.stack },
          });
          return new Response(error.message, { status: 500, headers: ctx.resHeaders });
        } else {
          ctx.logger.error({
            step: 'serviceAccident',
            msg: '未知异常',
            data: { error },
          });
          return new Response('未知异常', { status: 500, headers: ctx.resHeaders });
        }
      }
    };

    const route: Record<string, BunServeHandler> = {
      [method.toUpperCase()]: methodService,
    };

    if (optionsService) {
      route['OPTIONS'] = optionsService;
    }

    return route;
  };
};

export const responseToString = (response: any) => {
  if (typeof response === 'string') {
    return response;
  } else if (response instanceof ReadableStream) {
    return response;
  } else if (response === undefined) {
    return JSON.stringify({ msg: 'ok' });
  } else {
    return JSON.stringify(response);
  }
};
