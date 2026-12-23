import { procedure, ServiceError, type Context } from '@packages/tsrouter/server';
import { saveTmpFile } from './tmp';

/** 把请求体里的文件流存到 __tmp，文件名从 X-FileName 请求头里取 */
export const saveFile = async (stream: ReadableStream<Uint8Array>, ctx: Context) => {
  const fileName = ctx.headers.get('X-FileName');
  if (!fileName) throw new ServiceError({ message: 'no fileName' });
  await saveTmpFile(fileName, stream);
};

export const putFileRouter = {
  saveFile: procedure.putFile(saveFile),
};
