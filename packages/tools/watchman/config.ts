import type { BuildConfigParam, TsdownActions } from './build';

export const defineConfig = (params: BuildConfigParam | BuildConfigParam[]) => (cwd: string) => {
  return function (this: TsdownActions) {
    if (Array.isArray(params)) {
      return params.map(item => this.buildWrapper({ ...item, cwd }));
    } else {
      return [this.buildWrapper({ ...params, cwd })];
    }
  };
};
