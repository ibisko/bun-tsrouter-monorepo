/**
 * 根目录 dev.config.ts 里的每一项
 * `cwd` 相对项目根，`cmd` 按空白切开交给 Bun.spawn
 */
export type DevConfigParam = {
  cwd: string;
  cmd: string;
};

export const defineConfig = (params: DevConfigParam[]) => params;
