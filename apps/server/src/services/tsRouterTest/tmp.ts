import { promises as fs } from 'fs';
import path from 'path';

const tmpDir = path.join(process.cwd(), '__tmp');

/** __tmp 下某个文件的绝对路径 */
export const tmpFile = (fileName: string) => path.join(tmpDir, fileName);

/** 把文件流写到 __tmp 下，目录不存在就先建 */
export const saveTmpFile = async (fileName: string, stream: ReadableStream<Uint8Array>) => {
  await fs.mkdir(tmpDir, { recursive: true });
  const writer = Bun.file(tmpFile(fileName)).writer();
  for await (const chunk of stream) {
    await writer.write(chunk);
  }
  await writer.end();
};
