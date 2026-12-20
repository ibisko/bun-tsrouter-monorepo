import { constants as osConstants } from 'os';

const children: { pid: number; exited: Promise<number> }[] = [];

/** 按进程组结束子进程，孙进程（bun run dev 起的 vite）也在同一个组里 */
const killChildren = (signal: NodeJS.Signals) => {
  for (const { pid } of children) {
    try {
      process.kill(-pid, signal);
    } catch {
      // 这个进程组里已经没有进程了
    }
  }
};

/** watcher 退出时（含被信号终止、崩溃）把子进程整组结束，避免留下孤儿进程 */
const killChildrenOnExit = () => {
  // 崩溃这类来不及等的退出路径，直接强杀
  process.on('exit', () => killChildren('SIGKILL'));
  // detached 的子进程收不到终端的 Ctrl-C，由这里把收到的信号原样转发；退出码沿用“被信号终止”的约定
  for (const signal of ['SIGINT', 'SIGTERM', 'SIGHUP'] as const) {
    process.on(signal, async () => {
      killChildren(signal);
      // 子进程自己接管了信号又不退出的（比如 SIGTERM 触发的优雅关闭卡住），最多等 3 秒
      await Promise.race([Promise.all(children.map(child => child.exited)), Bun.sleep(3000)]);
      process.exit(128 + osConstants.signals[signal]);
    });
  }
};

export const spawnHandle = async (cmds: string, cwd: string) => {
  // 起第一个子进程前注册一次收尾
  if (children.length === 0) killChildrenOnExit();
  const proc = Bun.spawn(cmds.split(/\s+/), {
    cwd: cwd,
    // 各自成为一个进程组，才能连同孙进程（bun run dev 起的 vite）整组结束
    detached: true,
    stdout: 'inherit',
    stderr: 'inherit',
  });
  children.push(proc);
  await proc.exited;
};
