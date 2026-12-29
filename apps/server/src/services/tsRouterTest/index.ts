import { restRouter } from './rest';
import { clientOptionsRouter } from './clientOptions';
import { postFormDataRouter } from './postFormData';
import { putFileRouter, putFileXhrRouter } from './putFile';
import { downloadRouter } from './download';
import { sseRouter } from './sse';
import { wsRouter } from './ws';
import { firstExampleRouter } from './firstExample';
import { loggerRouter } from './logger';

/**
 * 专门用来测试 tsrouter 的接口，挂在 /api/test/tsRouter 下
 * 命名规则：key 写成「做了什么」，不写序号；同一种行为的成功、失败各写一个
 * key 不能叫 get / post / ws 这些名字：client 把它们留给了请求方法
 */
export const tsRouterTestRouter = {
  rest: restRouter,
  postFormData: postFormDataRouter,
  putFile: putFileRouter,
  putFileXhr: putFileXhrRouter,
  download: downloadRouter,
  sse: sseRouter,
  ws: wsRouter,
  // 配合前端「TsRouter 参数配置」示例用的接口
  clientOptions: clientOptionsRouter,
  // 配合前端「基本使用」示例用的接口
  firstExample: firstExampleRouter,
  // 配合前端「日志」示例用的接口
  logger: loggerRouter,
};
