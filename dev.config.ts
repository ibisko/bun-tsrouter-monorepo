import { defineConfig } from '@packages/tools/dev';

// 首轮构建完成后拉起的进程，顺序就是启动顺序
export default defineConfig([
  { cwd: './apps/server', cmd: 'bun run --watch --no-clear-screen ./src/main.ts' },
  // { cwd: './apps/iconify-server', cmd: 'bun run --watch --no-clear-screen ./src/main.ts' },
  { cwd: './apps/web', cmd: 'bun run dev' },
]);
