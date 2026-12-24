import { Api } from '@/api';
import { CodemirrorEditor } from '@/components/CodemirrorEditor';
import { javascript } from '@codemirror/lang-javascript';
import { Button, Input } from '@packages/ui';
import { ResponseError } from '@packages/tsrouter/client';
import { useState } from 'react';
import { DemoBlock } from '../showcase';

// 页面上摆出来的关键代码，取自后端的 putFile.ts
const backendCode = `// 处理函数和 putFile 是同一个
export const putFileXhrRouter = {
  saveFile: procedure.putFileXhr(saveFile),
};`;

const callCode = `const res = await Api.test.tsRouter.putFileXhr.saveFile.putFileXhr(file, {
  headers: { 'X-FileName': file.name },
  onPercent: percent => console.log(percent),
});
// { fileName: string }；和 putFile 的区别就是多了上传进度`;

export const TsRouterPutFileXhrDemo = () => {
  const [file, setFile] = useState<File>();
  const [percent, setPercent] = useState(0);
  const [result, setResult] = useState('');
  const [running, setRunning] = useState(false);

  const upload = async () => {
    if (!file) return;
    setRunning(true);
    setPercent(0);
    setResult('');
    try {
      const res = await Api.test.tsRouter.putFileXhr.saveFile.putFileXhr(file, {
        headers: { 'X-FileName': file.name },
        onPercent: setPercent,
      });
      setResult(`成功：${JSON.stringify(res)}`);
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
          <Input type="file" className="w-72" onChange={event => setFile(event.target.files?.[0])} />
          <Button size="sm" disabled={!file || running} onClick={upload}>
            上传
          </Button>
          <span className="w-12 text-sm text-muted-foreground">{Math.round(percent)}%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
          <div className="h-full bg-primary transition-[width]" style={{ width: `${percent}%` }} />
        </div>
        <div className="rounded-lg bg-muted p-3 text-sm wrap-anywhere">{result || '选一个文件再点上传。文件大一点才看得到进度'}</div>
      </DemoBlock>
    </div>
  );
};
