import pLimit from 'p-limit';
import type { MaybePromise } from 'bun';
import { cloneDeep, merge } from 'lodash-es';
import { createWriteStream, type WriteStream } from 'fs';

type LoggerOptions = {
  stdoutPath?: string;
  stderrPath?: string;
  /**
   * 写入文件前的变换回调，返回值作为最终写入的日志数据
   *
   * 注意：回调在 p-limit 串行队列的临界区内执行，禁止调用本 logger（含 child）的任何日志方法并 await，
   * 否则该次调用会排队等待自己释放槽位，造成死锁
   */
  stdout?: (data: Record<string, any>) => MaybePromise<Record<string, any> | void>;
  resetSignal?: NodeJS.Signals;
};

/**
 * 创建日志
 * - 监听进程 SIGUSR1 信号触发重置写入日志的句柄
 */
export function createLogger(options: LoggerOptions = {}) {
  const { stdout, stdoutPath, stderrPath, resetSignal = 'SIGUSR1' } = options;

  const limiter = pLimit(1);
  let stdoutWriter: WriteStream | undefined;
  let stderrWriter: WriteStream | undefined;
  if (stdoutPath) {
    stdoutWriter = createWriter(stdoutPath);
  }
  if (stderrPath) {
    stderrWriter = createWriter(stderrPath);
  }

  const reset = () =>
    limiter(async () => {
      try {
        if (stdoutPath) {
          stdoutWriter?.end();
          stdoutWriter = createWriter(stdoutPath);
        }
        if (stderrPath) {
          stderrWriter?.end();
          stderrWriter = createWriter(stderrPath);
        }
      } catch (error) {
        console.error('logger reset failed', error);
      }
    });

  if (stdoutPath || stderrPath) {
    process.on(resetSignal, reset);
  }

  let dropped = 0;
  const createLoggerData = (params: Record<string, any> = {}) => {
    // 输出
    const output = (lv: LoggerLevel, data: any = {}) =>
      limiter(async () => {
        let logData = { time: 0, lv, ...params, ...data };
        logData.time = Date.now();
        logData.lv = lv;
        try {
          const res = await stdout?.(logData);
          if (stdout && !res) return;
          if (res) logData = res;
          const line = JSON.stringify(logData);

          const isStderr = ['error', 'warn', 'fatal'].includes(lv);
          const writer = isStderr ? stderrWriter || stdoutWriter : stdoutWriter;
          if (writer) {
            if (!writer.writableNeedDrain) {
              if (dropped) {
                console.error(`dropped: ${dropped}`);
                dropped = 0;
              }
              writer.write(line + '\n');
            } else {
              dropped++;
            }
          }
          if (isStderr) {
            console.error(line);
          } else {
            console.log(line);
          }
        } catch (error) {
          console.error('logger write failed', error);
        }
      });

    return {
      child: (e: Record<string, any>) => createLoggerData(merge(cloneDeep(params), e)),
      info: (e?: LoggerErrorParam) => output('info', e),
      warn: (e?: LoggerErrorParam) => output('warn', e),
      error: (e?: LoggerErrorParam) => output('error', e),
      /** 开发调试信息 */
      debug: (e?: LoggerErrorParam) => output('debug', e),
      /** 严重故障，服务可能无法继续正常运行 */
      fatal: (e?: LoggerErrorParam) => output('fatal', e),
      /**
       * 最细粒度的执行过程，通常用于深入排查问题
       * 函数调用、循环每次迭代、详细执行路径
       */
      trace: (e?: LoggerErrorParam) => output('trace', e),
    };
  };

  return createLoggerData();
}

const createWriter = (path: string) => {
  const stream = createWriteStream(path, { flags: 'a+', highWaterMark: 4e6 });
  stream.on('error', error => console.error(`logger stream ${path} error`, error));
  return stream;
};

type LoggerLevel = 'error' | 'warn' | 'info' | 'debug' | 'fatal' | 'trace';
type LoggerErrorParam = {
  step?: 'middleware' | 'validation' | 'service' | 'serviceAccident';
  func?: string;
  msg: string;
  /** 具体原因 */
  reason?: string;
  /** 挂载参数 */
  data?: Record<string, any>;
};

export type Logger = Awaited<ReturnType<typeof createLogger>>;
