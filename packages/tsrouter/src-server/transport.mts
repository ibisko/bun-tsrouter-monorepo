import build from 'pino-abstract-transport';
import SonicBoom from 'sonic-boom';
import path from 'path';
import { readdir, rename, unlink } from 'fs/promises';

const MAX_FILE_SIZE = 200 * 1024 * 1024; // 200MB
const COMPRESS_DAYS = 3;

type Options = {
  dirPath?: string;
  /** 文件夹里日志文件总大小的上限（字节），到了就不再写文件 */
  maxDirSize?: number;
  /** 归档的日志放满多少天才压缩 */
  compressDays?: number;
};

export default async (options: Options) => {
  let sbh: SonicBoomHandle;
  if (options.dirPath) {
    sbh = new SonicBoomHandle(options.dirPath, options.maxDirSize ?? Infinity, options.compressDays ?? COMPRESS_DAYS);
    await sbh.create();
  }

  return build(
    async transform => {
      for await (const item of transform) {
        await sbh.write(item);
      }
    },
    {
      // 要把 promise 交回去，pino 靠它等文件真正关掉
      close: () => sbh.endFile(),
    },
  );
};

class SonicBoomHandle {
  private dirPath: string;
  private maxDirSize: number;
  private compressDays: number;
  private sonicBoom?: SonicBoom;
  private todayEndTimestamp = getDayEndTimestamp();
  private fileSize = 0; // 当前 app.log 的字节数
  private archiveSize = 0; // 文件夹里已归档日志的总字节数，不含 app.log

  constructor(dirPath: string, maxDirSize: number, compressDays: number) {
    this.dirPath = dirPath;
    this.maxDirSize = maxDirSize;
    this.compressDays = compressDays;
  }

  async create() {
    const dest = path.join(this.dirPath, 'app.log');

    const sonicBoom = new SonicBoom({
      dest,
      mkdir: true,
      sync: false, // 异步写入，吞吐高
    });
    this.sonicBoom = sonicBoom;
    // 写失败直接忽略，避免把 worker 打崩
    sonicBoom.on('error', () => {});

    await new Promise<void>((resolve, reject) => {
      const onReady = () => {
        sonicBoom.off('error', onError);
        resolve();
      };
      const onError = (err: Error) => {
        sonicBoom.off('ready', onReady);
        reject(err);
      };
      sonicBoom.once('ready', onReady);
      sonicBoom.once('error', onError);
    });

    const existing = Bun.file(dest);
    this.fileSize = existing.size;
    this.todayEndTimestamp = getDayEndTimestamp(new Date(existing.size > 0 ? existing.lastModified : Date.now()));
    // 每次打开 app.log 都重新统计：启动时拿到已有归档的大小，轮转后拿到新归档的大小
    this.archiveSize = await this.scanArchiveSize();
  }

  // 文件夹里除 app.log 以外的文件总大小，也就是归档占的空间
  private async scanArchiveSize() {
    const files = await readdir(this.dirPath);
    let total = 0;
    for (const file of files) {
      if (file !== 'app.log') {
        total += Bun.file(path.join(this.dirPath, file)).size;
      }
    }
    return total;
  }

  // 大小轮转出来的文件太大，立刻压缩；跨天轮转的只改名，放满 compressDays 天由 compressAged 压
  private async rotation(compress: boolean) {
    if (this.fileSize === 0) {
      this.todayEndTimestamp = getDayEndTimestamp();
      return;
    }

    // 文件名里的日期取这批日志所属的那天：跨天轮转在零点之后才触发，文件里写的是前一天的日志
    const day = formatDay(this.todayEndTimestamp);
    const appLog = path.join(this.dirPath, 'app.log');

    await this.endFile();
    // 文件夹目录，匹配当天的文件名后缀
    const seq = await this.nextSeq(day);
    if (compress) {
      await gzipFileStream(appLog, path.join(this.dirPath, `app.${day}.${seq}.log.gz`));
      // app.log 清空内容
      await Bun.file(appLog).write('');
    } else {
      await rename(appLog, path.join(this.dirPath, `app.${day}.${seq}.log`));
    }
    this.todayEndTimestamp = getDayEndTimestamp();
    await this.create();
  }

  // compressDays 天前及更早的 app.日期.序号.log 压成 .gz
  private async compressAged() {
    const date = new Date();
    date.setDate(date.getDate() - this.compressDays);
    const expired = formatDay(date.getTime());

    const files = await readdir(this.dirPath);
    for (const file of files) {
      const match = /^app\.(\d{4}-\d{2}-\d{2})\.\d+\.log$/.exec(file);
      if (!match || match[1] > expired) continue;

      const filePath = path.join(this.dirPath, file);
      await gzipFileStream(filePath, `${filePath}.gz`);
      await unlink(filePath);
    }
    // 压缩后归档变小，重新统计
    this.archiveSize = await this.scanArchiveSize();
  }

  // 匹配当天已有的轮转文件，序号接着往后排：001、002……
  private async nextSeq(day: string) {
    const files = await readdir(this.dirPath);
    let max = 0;
    for (const file of files) {
      const ROTATED_FILE_RE = /^app\.(\d{4}-\d{2}-\d{2})\.(\d+)\.log(?:\.gz)?$/;
      const match = ROTATED_FILE_RE.exec(file);
      if (match?.[1] === day) {
        max = Math.max(max, Number(match[2]));
      }
    }
    return String(max + 1).padStart(3, '0');
  }

  async write(item: any) {
    // 跨天：先轮转，再压 compressDays 天前的旧日志。放在容量判断前面，满了要靠压缩腾空间
    if (Date.now() > this.todayEndTimestamp) {
      await this.rotation(false);
      await this.compressAged();
    }

    // 文件夹里的日志总量到了上限，不再写文件
    if (this.archiveSize + this.fileSize >= this.maxDirSize) return;

    let line;
    if (typeof item === 'string') {
      line = item + '\n';
    } else {
      line = JSON.stringify(item) + '\n';
    }

    if (this.sonicBoom) {
      const sonicBoom = this.sonicBoom;
      const ok = sonicBoom.write(line);
      if (!ok) {
        // 写失败时不会发 drain，要同时等 error，不然这里永远不返回
        await new Promise(resolve => {
          sonicBoom.once('drain', resolve);
          sonicBoom.once('error', resolve);
        });
      }
    }

    // 大小轮转：写完后文件大小 >= 200MB
    this.fileSize += Buffer.byteLength(line);
    if (this.fileSize >= MAX_FILE_SIZE) {
      await this.rotation(true);
    }
  }

  /** end() 只是把落盘排进异步队列，等到 close 事件才算写完并关掉 fd */
  async endFile() {
    const sonicBoom = this.sonicBoom;
    // 先摘掉句柄，之后不会再往这个实例写
    this.sonicBoom = undefined;
    if (!sonicBoom) return;

    await new Promise<void>((resolve, reject) => {
      sonicBoom.once('close', resolve);
      sonicBoom.once('error', reject);
      sonicBoom.end();
    });
  }
}

const getDayEndTimestamp = (date = new Date()) => {
  const end = new Date(date);
  end.setHours(23, 59, 59, 999);
  return end.getTime();
};

const formatDay = (timestamp: number) => {
  const date = new Date(timestamp);
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
};

const gzipFileStream = async (srcPath: string, dstPath: string) => {
  const inputStream = Bun.file(srcPath).stream();
  const compressedStream = inputStream.pipeThrough(new CompressionStream('gzip'));
  // 先写临时文件，压完再改名：中途被打断时，不会留下一个名字合法、内容残缺的 .gz
  const tmpPath = `${dstPath}.tmp`;
  await Bun.write(tmpPath, compressedStream);
  await rename(tmpPath, dstPath);
};
