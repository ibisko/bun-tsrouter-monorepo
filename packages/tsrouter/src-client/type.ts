import z from 'zod';
import type { Func, IsPlainObject } from '@packages/utils/types';
import type { Method } from '@/types';
import { RestApiMethod } from '@packages/utils';
import type { MaybePromise } from 'bun';

export type TsRouterOptions = {
  baseUrl: string;
  prefix?: string;
  timeout?: number;
  setHeaders?: (headers: Headers) => MaybePromise<void>;
  refreshToken?: (abort: () => void) => Promise<void>;
  onResponseError?: (error: unknown) => MaybePromise<void>;
};

export type MethodOptions = {
  query?: Record<string, string>;
  headers?: Record<string, string>;
  /** 用于 Controller 中断 */
  signal?: AbortSignal;
  timeout?: number;
  skipRefreshToken?: boolean;
};

export type XhrMethodOptions = MethodOptions & {
  onPercent?: (percent: number) => void;
};

export abstract class TsRouterClass {
  abstract baseUrl: string;
  abstract isRefreshing: boolean;
  abstract prefix?: string;
  abstract timeout: number;
  abstract interceptDuringRefreshResolves: { resolve: (val?: unknown) => void; reject: (error: Error) => void }[];
  abstract setHeaders: TsRouterOptions['setHeaders'];
  abstract refreshToken: TsRouterOptions['refreshToken'];
  abstract onResponseError: TsRouterOptions['onResponseError'];
  abstract refreshTokenHandle: () => Promise<void>;
}

// =============== 基础和扩展方法 ===============

/** 用于在 server 导出，在 clinet 使用的 AppRouter */
export type ReplaceSpecificLeaf<T> = NonNullable<
  // prettier-ignore
  // $作为前一个路径的函数参数
  keyof T extends "*"             ? Record<string, ReplaceSpecificLeaf<T[keyof T]>> :
  keyof T extends `$${string}`    ? Record<string, ReplaceSpecificLeaf<T[keyof T]>> :
  T extends ProcedureDef<infer M> ? { [K in M]: T["_func"] } :
  IsPlainObject<T> extends true   ? { [K in keyof T]: ReplaceSpecificLeaf<T[K]> } :
                                    T
>;

// prettier-ignore
export type ProcedureDef<M extends Method, T extends z.ZodObject | Func = any, R = any> = {
  _method: M;
  _func:
  M extends 'sse'      ? StandardHandler<T, SseHandlerCallback> :
  M extends 'postFormData' ? (formData: FormData, options?: MethodOptions) => Promise<R> :
  M extends 'putFile'  ? (file: BodyInit, options?: MethodOptions) => Promise<R> :
  M extends 'putFileXhr'  ? (file: XMLHttpRequestBodyInit, options?: XhrMethodOptions) => Promise<R> :
  M extends 'download' ? StandardHandler<T, Response> :
  M extends 'ws' ? WsHandler<T> :
  M extends RestApiMethod ? StandardHandler<T, R> : never;
};

// ========== 这里定义 client 中不同 method 对应的提示类型 ===========

type StandardHandler<T, R> =
  // prettier-ignore
  T extends z.ZodObject ? (params: z.input<T>, options?: MethodOptions) => Promise<R>
                        : (parmas?: null, options?: MethodOptions) => Promise<R>;

// ws 没有 options：浏览器的 WebSocket 发不了自定义请求头，signal、timeout 也都没实现
type WsHandler<T> =
  // prettier-ignore
  T extends z.ZodObject ? (params: z.input<T>) => Promise<WebSocket>
                        : () => Promise<WebSocket>;

/** sse 推来的一条消息。不从 eventsource-parser 引它的类型：下游生成声明时，具名引的第三方类型会让 sse 变成 any */
export type SseMessage = {
  event?: string;
  id?: string;
  data: string;
};

type SseHandlerCallback = (onEvent: (data: SseMessage) => void) => Promise<void>;
