import { useCallback, useEffect, useRef } from 'react';
import type { MethodOptions, SseMessage } from '../type';

type SseOnEvent = (data: SseMessage) => void;
type SseCaller<P> = (params: P, options?: MethodOptions) => Promise<(onEvent: SseOnEvent) => Promise<void>>;

/** 同时只有一条，再 listen 会先关掉上一条；组件卸载时自动 close。被关掉的那条算正常结束，不抛 AbortError */
export const useSse = <P>(caller: SseCaller<P>) => {
  // Api 上的方法每次取都是新函数，存进 ref，返回的 listen / close 才能保持不变
  const callerRef = useRef(caller);
  callerRef.current = caller;
  const controllerRef = useRef<AbortController>(undefined);

  const close = useCallback(() => {
    controllerRef.current?.abort();
  }, []);

  useEffect(() => close, [close]);

  const listen = useCallback(async (params: P, onEvent: SseOnEvent, options: Omit<MethodOptions, 'signal'> = {}) => {
    controllerRef.current?.abort();
    const current = new AbortController();
    controllerRef.current = current;
    try {
      const start = await callerRef.current(params, { ...options, signal: current.signal });
      await start(event => {
        if (!current.signal.aborted) onEvent(event);
      });
    } catch (error) {
      if (!current.signal.aborted) throw error;
    }
  }, []);

  return { listen, close };
};
