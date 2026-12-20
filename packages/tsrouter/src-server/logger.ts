import pino from 'pino';
export type Logger = pino.Logger;

type LoggerOptions = {
  dirPath?: string;
  /** 文件夹里日志文件总大小的上限（字节），到了就不再写文件 */
  maxDirSize?: number;
};

/**
 * 创建日志
 * - 监听进程 SIGUSR1 信号触发重置写入日志的句柄
 */
export function createLogger(options: LoggerOptions = {}): Logger {
  const targets: pino.TransportTargetOptions[] = [
    {
      target: 'pino-pretty',
      options: {
        colorize: true,
        translateTime: 'SYS:mm/dd HH:MM:ss', // 可读的本地时间，不写的话是时间戳
        messageFormat: '{req.method} {reqId} {msg}', // 消息模板，可以引用日志里的字段
        singleLine: true, // 对象和消息同一行，错误仍然是多行
        ignore: 'pid,hostname,reqId,req.method', // 不显示的字段
      },
    },
  ];

  if (options.dirPath) {
    targets.push({
      target: './transport.mjs',
      options: { dirPath: options.dirPath, maxDirSize: options.maxDirSize },
    });
  }

  return pino(pino.transport({ targets }));
}
