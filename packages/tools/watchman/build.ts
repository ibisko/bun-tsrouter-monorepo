import path from 'path';
import chalk from 'chalk';
import plimit from 'p-limit';
import { build } from 'tsdown';
import type { InlineConfig } from 'tsdown';

export const tsdownDefaultOptions: InlineConfig = {
  format: ['esm'],
  dts: { generator: 'tsgo' },
  deps: { neverBundle: true },
  clean: false,
  logLevel: 'warn',
};

export const tsdownServerOptions: InlineConfig = {
  format: ['esm'],
  dts: { dtsOnly: true, generator: 'tsgo' },
  clean: false,
  logLevel: 'warn',
};

export const startTimer = (prefix: string) => {
  const start = performance.now();
  return () => {
    const ms = ~~(performance.now() - start);
    const d = ms < 1e3 ? `${ms}ms` : `${ms / 1e3}s`;
    console.log(`${chalk.gray(prefix)} - ${chalk.greenBright(d)}`);
  };
};

/** build.config.ts 里每一项的参数 */
export type BuildConfigParam = {
  watch: string;
  entry: string;
  outDir?: string;
  onlyDts?: boolean;
};

type BuildWrapperParam = BuildConfigParam & {
  cwd: string;
};

export class TsdownActions {
  plimit = plimit(1);

  constructor(private readonly rootDir: string) {}

  protected buildWrapper = ({ cwd, watch, entry, outDir, onlyDts }: BuildWrapperParam) => {
    const relativePath = path.join(cwd, watch);
    return {
      relativePath: relativePath,
      action: () =>
        this.plimit(async () => {
          const endTimer = startTimer(relativePath);
          const dir = path.join(this.rootDir, cwd);
          const options = onlyDts ? tsdownServerOptions : tsdownDefaultOptions;
          await build({
            ...options,
            entry: entry,
            outDir: outDir,
            cwd: dir,
          });
          endTimer();
        }),
    };
  };
}
