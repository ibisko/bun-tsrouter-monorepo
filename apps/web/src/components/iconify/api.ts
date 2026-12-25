import type { AppRouter } from '@apps/iconify-server/client';
import { createAppRouter, TsRouter } from '@packages/tsrouter/client';

const ins = new TsRouter({
  baseUrl: import.meta.env.VITE_ICONIFY_SERVER_URL!,
  prefix: '/api',
});

export const IconifyApi = createAppRouter<AppRouter>(ins);
