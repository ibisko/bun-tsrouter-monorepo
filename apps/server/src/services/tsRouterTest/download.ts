import path from 'path';
import z from 'zod';
import { procedure, ServiceError } from '@packages/tsrouter/server';

const fileNameSchema = z.object({
  fileName: z.string(),
});

/** 按文件名返回项目根目录下的文件流，文件不存在抛出 ServiceError */
export const byName = procedure.download(fileNameSchema, async ({ fileName }, ctx) => {
  const file = Bun.file(path.join(process.cwd(), fileName));
  if (!(await file.exists())) throw new ServiceError({ message: '文件不存在' });
  const stat = await file.stat();
  ctx.resHeaders.set('content-length', `${stat.size}`);
  return file.stream();
});

export const downloadRouter = {
  byName,
};
