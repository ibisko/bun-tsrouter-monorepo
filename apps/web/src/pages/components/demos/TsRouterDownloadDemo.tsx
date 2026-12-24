import { Api } from '@/api';
import { CodemirrorEditor } from '@/components/CodemirrorEditor';
import { javascript } from '@codemirror/lang-javascript';
import { Button, Input } from '@packages/ui';
import { ResponseError } from '@packages/tsrouter/client';
import { useState } from 'react';
import { DemoBlock } from '../showcase';

// 页面上摆出来的关键代码，取自后端的 download.ts
const backendCode = `const fileNameSchema = z.object({ fileName: z.string() });

export const byName = procedure.download(fileNameSchema, async ({ fileName }, ctx) => {
  const file = Bun.file(path.join(process.cwd(), fileName));
  if (!(await file.exists())) throw new ServiceError({ message: '文件不存在' });
  const stat = await file.stat();
  ctx.resHeaders.set('content-length', \`\${stat.size}\`);
  return file.stream();
};

export const downloadRouter = {
  byName,
};`;

const callCode = `const response = await Api.test.tsRouter.download.byName.download({ fileName });
// 返回原始 Response，body 是文件流

const url = URL.createObjectURL(await response.blob());
const a = document.createElement('a');
a.href = url;
a.download = fileName;
a.click();`;

export const TsRouterDownloadDemo = () => {
  const [fileName, setFileName] = useState('package.json');
  const [result, setResult] = useState('');
  const [running, setRunning] = useState(false);

  const download = async () => {
    setRunning(true);
    setResult('');
    try {
      const response = await Api.test.tsRouter.download.byName.download({ fileName });
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      a.click();
      setResult(`成功：${blob.size} 字节`);
    } catch (error) {
      setResult(`抛出：${error instanceof ResponseError ? error.message : String(error)}`);
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <DemoBlock title="后端" className="flex-col items-stretch">
        <CodemirrorEditor
          className="w-full overflow-hidden"
          height="auto"
          value={backendCode}
          extensions={[javascript({ jsx: true, typescript: true })]}
        />
      </DemoBlock>

      <DemoBlock title="前端：调用" className="flex-col items-stretch gap-3">
        <CodemirrorEditor
          className="w-full overflow-hidden"
          height="auto"
          value={callCode}
          extensions={[javascript({ jsx: true, typescript: true })]}
        />
        <div className="flex flex-wrap items-center gap-3">
          <Input className="w-72" value={fileName} onChange={event => setFileName(event.target.value)} placeholder="文件名" onEnter={download} />
          <Button size="sm" disabled={!fileName || running} onClick={download}>
            下载
          </Button>
        </div>
        <div className="rounded-lg bg-muted p-3 text-sm wrap-anywhere">{result || '点「下载」会真的下载一个文件'}</div>
      </DemoBlock>
    </div>
  );
};
