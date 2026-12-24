import type { AppRouter } from '@apps/server/client';
import { Button, InputGroup, Switch, cn } from '@packages/ui';
import { createAppRouter, RefreshFailed, ResponseError, TsRouter } from '@packages/tsrouter/client';
import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { DemoBlock } from '../showcase';
import { tsRouterOptionsCode } from './tsRouterOptionsCode';
import { CodemirrorEditor } from '@/components/CodemirrorEditor';
import { javascript } from '@codemirror/lang-javascript';

/** 演示用的凭证。一开始故意是过期的，这样能看到完整的刷新流程 */
const EXPIRED_TOKEN = 'expired-token';
let token = EXPIRED_TOKEN;

type DemoApiConfig = {
  /** 超时时间，毫秒 */
  timeout: number;
  /** setHeaders 里加的那个演示请求头的值 */
  demoHeaderValue: string;
  /** 换凭证时直接放弃 */
  giveUpRefresh: boolean;
  /** 回调被调用时记一笔，页面底部按顺序显示 */
  log: (message: string) => void;
};

/** 把抛出的错误变成一句话 */
const describeError = (error: unknown) => {
  if (error instanceof ResponseError) return `${error.message}（status ${error.status}）`;
  // RefreshFailed 没带 message
  if (error instanceof RefreshFailed) return 'RefreshFailed（凭证没换到）';
  // 超时抛的是 DOMException，name 是 TimeoutError
  if (error instanceof DOMException) return `${error.message}（${error.name}）`;
  return error instanceof Error ? error.message : String(error);
};

/** 页面上摆出来的关键写法在 tsRouterOptionsCode.ts；这里是实际在跑的，多了输入框的值和日志 */
const createDemoApi = ({ timeout, demoHeaderValue, giveUpRefresh, log }: DemoApiConfig) => {
  const api = createAppRouter<AppRouter>(
    new TsRouter({
      baseUrl: import.meta.env.VITE_BASE_URL!,
      prefix: '/api',

      // 超时时间（毫秒），默认 60 秒。等这么久还没收到响应就抛错
      timeout,

      // 每个请求发出前都会调，用来加公共请求头
      setHeaders: headers => {
        headers.set('x-demo', demoHeaderValue);
        headers.set('x-token', token);
      },

      // 收到 401 时调。正常返回的话，刚才那个请求会自动重试；抛错会先重试 3 次，都失败才抛 RefreshFailed
      async refreshToken(abort) {
        log('refreshToken：收到 401，去换一个新凭证');
        // 明知换了也没用就调 abort()，直接放弃、不重试
        if (giveUpRefresh) return abort();

        // 换凭证的这个请求自己要跳过刷新逻辑，不然它会一直等自己刷新完
        const res = await api.test.tsRouter.clientOptions.issueToken.get(null, { skipRefreshToken: true });
        token = res.token;
        log(`refreshToken：拿到新凭证 ${token}，刚才的请求会自动重试`);
      },

      // 请求出错时先调它。调完错误照常抛出，调用方还是得 catch
      onResponseError: error => {
        log(`onResponseError：${describeError(error)}`);
      },
    }),
  );

  return api;
};

/** 一个参数一块：类型签名、说明、关键代码、试用的控件 */
const OptionBlock = ({ signature, description, code, children }: { signature: string; description: string; code: string; children: ReactNode }) => (
  <div className="flex flex-col gap-2 border-b pb-4 last:border-b-0 last:pb-0 w-full">
    <code className="text-sm font-semibold wrap-anywhere">{signature}</code>
    <div className="text-sm text-muted-foreground">{description}</div>
    <CodemirrorEditor className="w-full overflow-hidden" height="auto" value={code} extensions={[javascript({ jsx: true, typescript: true })]} />
    {children}
  </div>
);

export const TsRouterOptionsDemo = () => {
  // 超时先按字符串存，输入框清空的时候不会被打断
  const [timeoutText, setTimeoutText] = useState('500');
  const [demoHeaderValue, setDemoHeaderValue] = useState('hello');
  const [giveUpRefresh, setGiveUpRefresh] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [result, setResult] = useState<{ ok: boolean; text: string } | null>(null);
  const [running, setRunning] = useState(false);

  const log = useCallback((message: string) => setLogs(prev => [...prev, message]), []);

  // 配置改了就重新建一个 client
  const api = useMemo(
    () => createDemoApi({ timeout: Math.max(0, Number(timeoutText) || 0), demoHeaderValue, giveUpRefresh, log }),
    [timeoutText, demoHeaderValue, giveUpRefresh, log],
  );

  /** 清掉上一次的记录再发请求，成功还是抛错都显示在结果里 */
  const run = async (request: () => Promise<unknown>) => {
    setLogs([]);
    setResult(null);
    setRunning(true);
    const start = performance.now();
    let outcome: { ok: boolean; text: string };
    try {
      outcome = { ok: true, text: `成功：${JSON.stringify(await request())}` };
    } catch (error) {
      outcome = { ok: false, text: `抛出：${describeError(error)}` };
    } finally {
      setRunning(false);
    }
    setResult({ ...outcome, text: `${outcome.text}，用时 ${Math.round(performance.now() - start)}ms` });
  };

  // 每次都从过期的凭证开始，这样每次都能看到完整流程
  const requestWithExpiredToken = () => {
    token = EXPIRED_TOKEN;
    return run(() => api.test.tsRouter.clientOptions.needToken.get());
  };

  return (
    <DemoBlock title="需要后端在跑" className="flex-col items-stretch gap-4">
      <OptionBlock
        signature="timeout?: number"
        description="超时时间，单位毫秒，默认 60 秒。等这么久还没收到响应就抛错。"
        code={tsRouterOptionsCode.timeout}>
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <InputGroup
            type="number"
            className="w-44"
            value={timeoutText}
            onChange={event => setTimeoutText(event.target.value)}
            suffixSlot={<span className="mr-3 shrink-0 text-muted-foreground">毫秒</span>}
          />
          <Button size="sm" disabled={running} onClick={() => run(() => api.test.tsRouter.clientOptions.delay.get({ ms: 2000 }))}>
            请求一个要等 2 秒的接口
          </Button>
        </div>
      </OptionBlock>

      <OptionBlock
        signature="setHeaders?: (headers: Headers) => void"
        description="每个请求发出前都会调，用来加公共请求头。"
        code={tsRouterOptionsCode.setHeaders}>
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <InputGroup
            className="w-56"
            value={demoHeaderValue}
            onChange={event => setDemoHeaderValue(event.target.value)}
            prefixSlot={<span className="ml-3 shrink-0 text-muted-foreground">x-demo:</span>}
          />
          <Button size="sm" disabled={running} onClick={() => run(() => api.test.tsRouter.clientOptions.echoHeaders.get())}>
            请求，看服务端收到了哪些请求头
          </Button>
        </div>
      </OptionBlock>

      <OptionBlock
        signature="refreshToken?: (abort: () => void) => Promise<void>"
        description="收到 401 时调。不配的话，401 就直接抛出来。"
        code={tsRouterOptionsCode.refreshToken}>
        <div className="flex flex-wrap items-center gap-4 text-sm">
          <Button size="sm" disabled={running} onClick={requestWithExpiredToken}>
            带一个过期的凭证去请求
          </Button>
          {/* 用 label 包住，点文字也能切换 */}
          <label className="flex items-center gap-2">
            <Switch checked={giveUpRefresh} onCheckedChange={setGiveUpRefresh} />
            换凭证时直接放弃（调 abort）
          </label>
        </div>
      </OptionBlock>

      <OptionBlock
        signature="onResponseError?: (error: unknown) => void"
        description="请求出错时先调它，适合统一弹提示。"
        code={tsRouterOptionsCode.onResponseError}>
        <Button className="self-start" size="sm" disabled={running} onClick={() => run(() => api.test.tsRouter.rest.fail.get())}>
          请求一个会报错的接口
        </Button>
      </OptionBlock>

      {/* 回调的调用过程 + 请求结果 */}
      <div className="flex flex-col gap-1 rounded-lg bg-muted p-3 text-sm sticky bottom-2 ring-2 ring-primary">
        {logs.length === 0 && !result ? (
          <span className="text-muted-foreground">点上面的按钮，这里按顺序显示回调的调用过程和请求结果</span>
        ) : (
          <>
            {logs.map((item, index) => (
              // 每次点击都会清空重来，用序号当 key 就行
              <div key={index}>
                <span className="text-muted-foreground">{index + 1}.</span> {item}
              </div>
            ))}
            {result && <div className={cn('wrap-anywhere', result.ok ? 'text-green-600' : 'text-destructive')}>结果：{result.text}</div>}
          </>
        )}
      </div>
    </DemoBlock>
  );
};
