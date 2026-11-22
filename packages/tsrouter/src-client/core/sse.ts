import { createParser, type EventSourceMessage } from 'eventsource-parser';
import { MethodOptions, TsRouterClass } from '../type';
import { warpperRefreshTokenCatch } from '../utils';
import { baseFetch } from './baseFetch';

export const createSseMethod =
  (tsRouter: TsRouterClass) =>
  async (path: string[], body: any, options: MethodOptions = {}) => {
    options.headers ??= {};
    Object.assign(options.headers, { accept: 'text/event-stream' });

    const fn = () => baseFetch(tsRouter, { method: 'POST', path, body, options });
    const response = options.skipRefreshToken ? await fn() : await warpperRefreshTokenCatch(tsRouter, fn);
    if (!response.body) throw new Error('no body');

    return async (onEvent: (data: EventSourceMessage) => void) => {
      const parser = createParser({ onEvent });
      for await (const chunk of response.body!.pipeThrough(new TextDecoderStream())) {
        parser.feed(chunk);
      }
    };
  };
