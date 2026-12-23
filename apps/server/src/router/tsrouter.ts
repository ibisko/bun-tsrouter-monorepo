import path from 'path';
import { createRouter, createLogger, procedure, ReplaceSpecificLeaf } from '@packages/tsrouter/server';
import { authRouter } from '@/services/auth';
import { getUserInfo } from '@/services/users';
import { tsRouterTestRouter } from '@/services/tsRouterTest';
import { saveFileWithHash } from '@/services/tsRouterTest/postFormData';
import { authMiddleware } from '@/middlewares/auth';
import { corsMiddleware, optionsService } from '@/middlewares/cors';

export const logger = createLogger({
  dirPath: path.join(process.cwd(), 'log'),
  maxDirSize: 10 * 1024 ** 3,
  pretty: true,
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
    file: procedure.postFormData(saveFileWithHash),
  },

  test: {
    tsRouter: tsRouterTestRouter,
  },
};

export const mainAuthRouter = createRouter({
  prefix: '/api',
  logger,
  middlewares: [corsMiddleware, authMiddleware],
  router: mainAuthRouterTree,
  optionsService,
});

export const mainWhiteListRouter = createRouter({
  prefix: '/api',
  logger,
  middlewares: [corsMiddleware],
  router: mainWhiteListRouterTree,
  optionsService,
});

export type AppRouter = ReplaceSpecificLeaf<typeof mainAuthRouterTree & typeof mainWhiteListRouterTree>;
