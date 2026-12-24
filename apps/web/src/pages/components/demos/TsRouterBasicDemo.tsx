import { Api } from '@/api';
import { CodemirrorEditor } from '@/components/CodemirrorEditor';
import { javascript } from '@codemirror/lang-javascript';
import { Button, Input, cn } from '@packages/ui';
import { ResponseError } from '@packages/tsrouter/client';
import { useState } from 'react';
import { DemoBlock } from '../showcase';
import { tsRouterBasicCode } from './tsRouterBasicCode';

/** 把抛出的错误变成一句话 */
const describeError = (error: unknown) =>
  error instanceof ResponseError ? `${error.message}（status ${error.status}）` : error instanceof Error ? error.message : String(error);

export const TsRouterBasicDemo = () => {
  const [name, setName] = useState('tsrouter');
  const [result, setResult] = useState<{ ok: boolean; text: string } | null>(null);
  const [running, setRunning] = useState(false);

  /** 发一次请求，成功还是抛错都显示在结果里 */
  const run = async (action: string, request: () => Promise<unknown>) => {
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
    setResult({ ...outcome, text: `${action}，${outcome.text}，用时 ${Math.round(performance.now() - start)}ms` });
  };

  const createItem = () => run('新增', () => Api.test.tsRouter.firstExample.create.post({ name }));
  const listItems = () => run('获取列表', () => Api.test.tsRouter.firstExample.list.get());

  return (
    <div className="flex flex-col gap-4">
      <DemoBlock title="后端：定义接口" className="flex-col items-stretch">
        <CodemirrorEditor
          className="w-full overflow-hidden"
          height="auto"
          value={tsRouterBasicCode.defineRoute}
          extensions={[javascript({ jsx: true, typescript: true })]}
        />
      </DemoBlock>

      <DemoBlock title="后端：挂到 Bun.server" className="flex-col items-stretch">
        <CodemirrorEditor
          className="w-full overflow-hidden"
          height="auto"
          value={tsRouterBasicCode.mountServer}
          extensions={[javascript({ jsx: true, typescript: true })]}
        />
      </DemoBlock>

      <DemoBlock title="后端：导出类型" className="flex-col items-stretch">
        <CodemirrorEditor
          className="w-full overflow-hidden"
          height="auto"
          value={tsRouterBasicCode.exportAppRouter}
          extensions={[javascript({ jsx: true, typescript: true })]}
        />
      </DemoBlock>

      <DemoBlock title="前端：创建 Api" className="flex-col items-stretch">
        <CodemirrorEditor
          className="w-full overflow-hidden"
          height="auto"
          value={tsRouterBasicCode.createApi}
          extensions={[javascript({ jsx: true, typescript: true })]}
        />
      </DemoBlock>

      <DemoBlock title="前端：调用" className="flex-col items-stretch gap-3">
        <CodemirrorEditor
          className="w-full overflow-hidden"
          height="auto"
          value={tsRouterBasicCode.call}
          extensions={[javascript({ jsx: true, typescript: true })]}
        />
        <div className="flex flex-wrap items-center gap-3">
          <Input className="w-56" value={name} onChange={event => setName(event.target.value)} placeholder="名称" onEnter={createItem} />
          <Button size="sm" disabled={running} onClick={createItem}>
            新增
          </Button>
          <Button size="sm" variant="outline" disabled={running} onClick={listItems}>
            获取列表
          </Button>
        </div>
        <div className="rounded-lg bg-muted p-3 text-sm">
          {result ? (
            <div className={cn('wrap-anywhere', result.ok ? 'text-green-600' : 'text-destructive')}>{result.text}</div>
          ) : (
            <span className="text-muted-foreground">点上面的按钮。名称留空再新增会被后端拦下</span>
          )}
        </div>
      </DemoBlock>
    </div>
  );
};
