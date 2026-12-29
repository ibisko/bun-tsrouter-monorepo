/**
 * 「日志」页面上直接摆出来的代码
 * 都取自真实文件，只留关键的几行；注释越少越好，这个页面要的是一眼看完
 */
export const tsRouterLoggerCode = {
  createLogger: `export const logger = createLogger({
  pretty: true, // 控制台用 pino-pretty 打印
  dirPath: path.join(process.cwd(), 'log'), // 同时写进 log/app.log，不传就只打控制台
  maxDirSize: 10 * 1024 ** 3, // 目录里日志文件的总上限（字节），到了就不再写文件
});`,

  logInService: `const levelSchema = z.object({ level: z.enum(['debug', 'info', 'warn', 'error']) });

// ctx.logger 带着请求方法、路径和 reqId
export const logLevel = procedure.get(levelSchema, ({ level }, { logger }) => {
  logger[level]({ costMs: 12 }, '示例日志'); // 对象里的字段并进这一行
  return { msg: \`记了一条 \${level}\` };
});`,

  console: `[12/29 17:18:30] INFO: GET {"req":{"url":"/api/test/ts-router/logger/log-level"},"reqId":3}
[12/29 17:18:30] WARN: GET示例日志 {"req":{"url":"/api/test/ts-router/logger/log-level"},"reqId":3,"step":"service","costMs":12}`,

  autoError: `// service 里一行日志都没写
export const fail = () => {
  throw new ServiceError({ message: '示例：service 出错', data: { need: 1 } });
};

// 框架记的：
// [12/29 17:18:30] ERROR: GET示例：service 出错 {"req":{"url":"/api/test/ts-router/logger/fail"},"reqId":4,"step":"service","data":{"need":1}}`,
};
