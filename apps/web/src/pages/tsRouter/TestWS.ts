import { Api } from '@/api';

const TIMEOUT = 1e3 * 10;

/** 不相等就抛错，卡片显示 failed */
const equal = (actual: unknown, expected: unknown) => {
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    throw new Error(`期望 ${JSON.stringify(expected)}，实际 ${JSON.stringify(actual)}`);
  }
};

/**
 * ws 测试用的收件箱：收到的消息按顺序排队，next() 依次取一条，先到的不会丢
 * 连接断开、等待超时都会抛错，卡片显示 failed
 */
class Inbox {
  private state: 'connecting' | 'open' | 'closed' = 'connecting';
  /** 是否 open 过（握手被拒时没有 open，直接 close） */
  hasOpened = false;
  private closeEvent?: CloseEvent;
  /** 收到但还没被 next() 取走的消息 */
  private queue: MessageEvent['data'][] = [];
  /** 等状态变化、等消息的回调，状态一变或消息一到就逐个检查 */
  private waiters = new Set<() => void>();
  readonly socket: WebSocket;

  constructor(socket: WebSocket) {
    this.socket = socket;
    socket.addEventListener(
      'open',
      () => {
        this.hasOpened = true;
        this.state = 'open';
        this.check();
      },
      { once: true },
    );
    socket.addEventListener(
      'close',
      (event) => {
        this.closeEvent = event;
        this.state = 'closed';
        this.check();
      },
      { once: true },
    );
    socket.addEventListener('message', (event) => {
      this.queue.push(event.data);
      this.check();
    });
  }

  /** 等条件成立，超时抛错 */
  private until(condition: () => boolean, message: string) {
    if (condition()) return Promise.resolve();
    return new Promise<void>((resolve, reject) => {
      const waiter = () => {
        if (!condition()) return;
        clearTimeout(timer);
        this.waiters.delete(waiter);
        resolve();
      };
      const timer = setTimeout(() => {
        this.waiters.delete(waiter);
        reject(new Error(message));
      }, TIMEOUT);
      this.waiters.add(waiter);
    });
  }

  private check = () => {
    this.waiters.forEach((waiter) => waiter());
  };

  send = (data: Parameters<WebSocket['send']>[0]) => {
    this.socket.send(data);
  };

  close = (code?: number, reason?: string) => {
    this.socket.close(code, reason);
  };

  /** 等连接建立；没 open 就 close 了（比如握手被拒）抛错 */
  opened = async () => {
    await this.until(() => this.state !== 'connecting', '等待 open 超时');
    if (this.state !== 'open') throw new Error('连接没建立就关闭了');
  };

  /** 等连接关闭，返回 close 事件（code、reason、wasClean） */
  closed = async () => {
    await this.until(() => this.state === 'closed', '等待 close 超时');
    return this.closeEvent!;
  };

  /** 取下一条消息；连接已断开且没有存货、或者超时，抛错 */
  next = async () => {
    await this.until(() => this.queue.length > 0 || this.state === 'closed', '等待消息超时');
    if (!this.queue.length) throw new Error('连接已断开，没有更多消息');
    return this.queue.shift()!;
  };

  /** 接下来 ms 毫秒内不该收到消息，收到了抛错 */
  silence = (ms: number) =>
    new Promise<void>((resolve, reject) => {
      const onMessage = () => {
        clearTimeout(timer);
        reject(new Error('期望收不到消息，但收到了'));
      };
      const timer = setTimeout(() => {
        this.socket.removeEventListener('message', onMessage);
        resolve();
      }, ms);
      this.socket.addEventListener('message', onMessage);
    });
}

export const wsTest1 = async () => {
  const ws = new Inbox(await Api.test.tsRouter.ws1.ws());
  await ws.opened();
  equal(await ws.next(), '连接成功');

  ws.send('hello');
  equal(await ws.next(), 'echo: hello');

  // 二进制：浏览器默认按 Blob 收，改成 ArrayBuffer 好比较
  ws.socket.binaryType = 'arraybuffer';
  ws.send(new Uint8Array([1, 2, 3]));
  equal([...new Uint8Array((await ws.next()) as ArrayBuffer)], [1, 2, 3]);

  ws.close(1000, 'bye');
  const event = await ws.closed();
  equal([event.code, event.wasClean], [1000, true]);
};

export const wsTest2 = async () => {
  const ws = new Inbox(await Api.test.tsRouter.ws2.ws({ name: 'nnhu' }));
  await ws.opened();
  equal(await ws.next(), JSON.stringify({ type: 'welcome', msg: '欢迎 nnhu' }));

  ws.send(JSON.stringify({ text: 'hello' }));
  equal(await ws.next(), JSON.stringify({ type: 'reply', name: 'nnhu', text: 'hello' }));

  ws.close();
  await ws.closed();
};

export const wsTest3 = async () => {
  // 握手被拒（400）：浏览器拿不到响应内容，只有 error + close(1006)，具体原因要看 server 日志
  // 控制台里那条 "WebSocket handshake: Unexpected response code: 400" 就是这里触发的
  const ws = new Inbox(await Api.test.tsRouter.ws2.ws({ name: '' }));
  const event = await ws.closed();
  equal([ws.hasOpened, event.code, event.wasClean], [false, 1006, false]);
};

export const wsTest4 = async () => {
  const ws = new Inbox(await Api.test.tsRouter.ws3.ws());
  await ws.opened();
  for (let i = 1; i <= 5; i++) {
    equal(JSON.parse(await ws.next()).count, i);
  }
  const event = await ws.closed();
  equal([event.code, event.reason, event.wasClean], [4000, '推送完毕', true]);
};

export const wsTest5 = async () => {
  const ws = new Inbox(await Api.test.tsRouter.ws3.ws());
  await ws.opened();
  // 收到第 1 条就断开，服务端要在 close 里把 timer 清掉（看 server 日志里的 client close）
  await ws.next();
  ws.close(1000, 'client close');
  const event = await ws.closed();
  equal([event.code, event.wasClean], [1000, true]);
};

export const wsTest6 = async () => {
  // 每次用不同的房间名，多个标签页同时跑也互不干扰
  const room = `room-${Math.random().toString(36).slice(2)}`;
  const a = new Inbox(await Api.test.tsRouter.ws4.ws({ room, name: 'a' }));
  const b = new Inbox(await Api.test.tsRouter.ws4.ws({ room, name: 'b' }));
  const c = new Inbox(await Api.test.tsRouter.ws4.ws({ room: `${room}-other`, name: 'c' }));
  await Promise.all([a.opened(), b.opened(), c.opened()]);

  a.send('hello');
  equal(await b.next(), 'a: hello');
  // publish 默认不发给自己，别的房间也收不到
  await Promise.all([a.silence(300), c.silence(300)]);

  a.close();
  b.close();
  c.close();
};
