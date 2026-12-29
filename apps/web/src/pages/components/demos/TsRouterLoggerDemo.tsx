import { Api } from '@/api';
import { TsxCodemirrorEditor } from '@/components/CodemirrorEditor/TsxCodemirrorEditor';
import { Button, cn } from '@packages/ui';
import { ResponseError } from '@packages/tsrouter/client';
import { useState } from 'react';
import { DemoBlock } from '../showcase';
import { tsRouterLoggerCode } from './tsRouterLoggerCode';

const levels = ['debug', 'info', 'warn', 'error'] as const;

/** 把抛出的错误变成一句话 */
const describeError = (error: unknown) =>
  error instanceof ResponseError ? `${error.message}（status ${error.status}）` : error instanceof Error ? error.message : String(error);

export const TsRouterLoggerDemo = () => {
  const [result, setResult] = useState<{ ok: boolean; text: string } | null>(null);
  const [running, setRunning] = useState(false);

  /** 发一次请求，成功还是抛错都显示在结果里 */
  const run = async (request: () => Promise<unknown>) => {
    setResult(null);
    setRunning(true);
    let outcome: { ok: boolean; text: string };
    try {
      outcome = { ok: true, text: `成功：${JSON.stringify(await request())}` };
    } catch (error) {
      outcome = { ok: false, text: `抛出：${describeError(error)}` };
    } finally {
      setRunning(false);
    }
    setResult(outcome);
  };

  return (
    <div className="flex flex-col gap-4">
      <DemoBlock title="后端：创建 logger，传给 createRouter" className="flex-col items-stretch">
        <TsxCodemirrorEditor className="w-full overflow-hidden" value={tsRouterLoggerCode.createLogger} readOnly />
      </DemoBlock>

      <DemoBlock title="后端：service 里记一条" className="flex-col items-stretch gap-3">
        <TsxCodemirrorEditor className="w-full overflow-hidden" value={tsRouterLoggerCode.logInService} readOnly />
        <div className="flex flex-wrap items-center gap-3">
          {levels.map(level => (
            <Button
              key={level}
              size="sm"
              variant="outline"
              disabled={running}
              onClick={() => run(() => Api.test.tsRouter.logger.logLevel.get({ level }))}>
              记一条 {level}
            </Button>
          ))}
        </div>
        <div className="text-sm text-muted-foreground">debug 不会打出来：默认级别是 info</div>
      </DemoBlock>

      <DemoBlock title="跑着 pnpm run dev 的终端里看到的" className="flex-col items-stretch gap-3">
        <TsxCodemirrorEditor className="w-full overflow-hidden" value={tsRouterLoggerCode.console} lineWrapping readOnly />
        <div className="text-sm text-muted-foreground">同一个请求的日志 reqId 相同。写了 dirPath 的话，同样的内容以 JSON 再写一份进 log/app.log</div>
      </DemoBlock>

      <DemoBlock title="出错不用自己记" className="flex-col items-stretch gap-3">
        <TsxCodemirrorEditor className="w-full overflow-hidden" value={tsRouterLoggerCode.autoError} readOnly />
        <div className="text-sm text-muted-foreground">
          step 说明在哪一步出的错：middleware、validation（参数校验）、service、serviceAccident（没料到的异常）
        </div>
        <Button className="self-start" size="sm" variant="outline" disabled={running} onClick={() => run(() => Api.test.tsRouter.logger.fail.get())}>
          请求一个会报错的接口
        </Button>
      </DemoBlock>

      {/* 请求结果 */}
      <div className="sticky bottom-2 rounded-lg bg-muted p-3 text-sm ring-2 ring-primary">
        {result ? (
          <div className={cn('wrap-anywhere', result.ok ? 'text-green-600' : 'text-destructive')}>{result.text}</div>
        ) : (
          <span className="text-muted-foreground">点上面的按钮，日志在后端的终端里</span>
        )}
      </div>
    </div>
  );
};
