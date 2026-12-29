import { Api } from '@/api';
import { TsxCodemirrorEditor } from '@/components/CodemirrorEditor/TsxCodemirrorEditor';
import { Button, Input } from '@packages/ui';
import { ResponseError } from '@packages/tsrouter/client';
import { useState } from 'react';
import { DemoBlock } from '../showcase';

// 页面上摆出来的关键代码，取自后端的 postFormData.ts
const backendCode = `export const saveFile = async (formData: FormData) => {
  const file = formData.get('file');
  if (!(file instanceof File)) throw new ServiceError({ message: '缺少 file' });
  await saveTmpFile(file.name, file.stream());
  return { fileName: file.name };
};

export const postFormDataRouter = {
  saveFile: procedure.postFormData(saveFile),
};`;

const callCode = `const formData = new FormData();
formData.append('file', file);

const res = await Api.test.tsRouter.postFormData.saveFile.postFormData(formData);
// { fileName: string }，和后端自动同步`;

export const TsRouterPostFormDataDemo = () => {
  const [file, setFile] = useState<File>();
  const [result, setResult] = useState('');
  const [running, setRunning] = useState(false);

  const upload = async () => {
    if (!file) return;
    setRunning(true);
    setResult('');
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await Api.test.tsRouter.postFormData.saveFile.postFormData(formData);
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
        <TsxCodemirrorEditor className="w-full overflow-hidden" value={backendCode} readOnly />
      </DemoBlock>

      <DemoBlock title="前端：调用" className="flex-col items-stretch gap-3">
        <TsxCodemirrorEditor className="w-full overflow-hidden" value={callCode} readOnly />
        <div className="flex flex-wrap items-center gap-3">
          <Input type="file" className="w-72" onChange={event => setFile(event.target.files?.[0])} />
          <Button size="sm" disabled={!file || running} onClick={upload}>
            上传
          </Button>
        </div>
        <div className="rounded-lg bg-muted p-3 text-sm wrap-anywhere">{result || '选一个文件再点上传，文件会存到后端的 __tmp 目录'}</div>
      </DemoBlock>
    </div>
  );
};
