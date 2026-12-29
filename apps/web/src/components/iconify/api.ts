// 类型是 apps/iconify-server 构建出的 dist/main.d.mts，复制成了旁边这份；那边的接口改了要重新复制
import type { AppRouter } from './iconify-server.d.mts';
import { createAppRouter, TsRouter } from '@packages/tsrouter/client';

const ins = new TsRouter({
  baseUrl: import.meta.env.VITE_ICONIFY_SERVER_URL!,
  prefix: '/api',
});

export const IconifyApi = createAppRouter<AppRouter>(ins);
