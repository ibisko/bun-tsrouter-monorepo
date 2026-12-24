import path from 'path';
import { createRouter, createLogger, procedure, ReplaceSpecificLeaf } from '@packages/tsrouter/server';
import { tsRouterTestRouter } from '@/services/tsRouterTest';
import { saveFileWithHash } from '@/services/tsRouterTest/postFormData';
import { corsMiddleware, optionsService } from '@/middlewares/cors';

export const logger = createLogger({
  dirPath: path.join(process.cwd(), 'log'),
  maxDirSize: 10 * 1024 ** 3,
  pretty: true,
});

const mainRouterTree = {
  upload: {
    file: procedure.postFormData(saveFileWithHash),
  },

  test: {
    tsRouter: tsRouterTestRouter,
  },
};

export const mainRouter = createRouter({
  prefix: '/api',
  logger,
  middlewares: [corsMiddleware],
  router: mainRouterTree,
  optionsService,
});

export type AppRouter = ReplaceSpecificLeaf<typeof mainRouterTree>;
