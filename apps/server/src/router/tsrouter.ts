import path from 'path';
import { createRouter, createLogger, procedure, ReplaceSpecificLeaf } from '@packages/tsrouter/server';
import { authRouter } from '@/services/auth';
import { getUserInfo } from '@/services/users';
import { tsRouter } from '@/services/tsRouterTest';
import { authMiddleware } from '@/middlewares/auth';
import { uploadFile1 } from '@/services/tsRouterTest/upload';
import { trigger } from '@/middlewares/limitRate';
import { corsMiddleware, optionsService } from '@/middlewares/cors';

export const logger = createLogger({
  dirPath: path.join(process.cwd(), 'log'),
  maxDirSize: 10 * 1024 ** 3,
});

// 权限路由
const mainAuthRouterTree = {
  user: {
    getUserInfo: procedure.get(getUserInfo),
  },
};

// 白名单路由
const mainWhiteListRouterTree = {
  auth: authRouter,

  upload: {
    file: procedure.postFormData(uploadFile1),
  },

  test: {
    tsRouter: tsRouter,
  },
};

export const mainAuthRouter = createRouter({
  prefix: '/api',
  logger,
  middlewares: [trigger, corsMiddleware, authMiddleware],
  router: mainAuthRouterTree,
  optionsService,
});

export const mainWhiteListRouter = createRouter({
  prefix: '/api',
  logger,
  middlewares: [trigger, corsMiddleware],
  router: mainWhiteListRouterTree,
  optionsService,
});

export type AppRouter = ReplaceSpecificLeaf<typeof mainAuthRouterTree & typeof mainWhiteListRouterTree>;
