import z from 'zod';
import { procedure } from '@packages/tsrouter/server';

/**
 * echo（无参数）
 * service 在握手时执行一次，返回的才是这条连接自己的 handler（open / message / close ...）
 * 注意 handler 要写成块体：直接 => ws.send() 会把 send 的返回值当成返回类型，类型对不上
 */
export const ws1 = procedure.ws(({ logger }) => ({
  open: ws => {
    ws.send('连接成功');
  },

  // 文本消息是 string，二进制消息是 Buffer
  message: (ws, data) => {
    ws.send(typeof data === 'string' ? `echo: ${data}` : data);
  },

  // 客户端断开、服务端自己 close() 都会走到这里
  close: (ws, code, reason) => {
    logger.info({ code, reason });
  },
}));

const ws2Schema = z.object({
  name: z.string().min(1),
});

/**
 * 带参数：握手是一个 GET 请求，参数走 query，用 zod 校验，用法同 procedure.get
 * - 校验不过：握手返回 400，浏览器只收到 error + close(1006)，具体原因要看 server 日志
 * - ctx 只在握手阶段有（headers、ip、logger ...），返回 handler 之后要用的值先存进闭包
 * - ws.data 被 wsid 占用，连接级的状态同样只能放闭包
 */
export const ws2 = procedure.ws(ws2Schema, ({ name }, { ip, logger }) => ({
  open: ws => {
    logger.info({ msg: '连接建立', name, ip });
    ws.send(JSON.stringify({ type: 'welcome', msg: `欢迎 ${name}` }));
  },

  // 收到的消息是 string，要自己 parse
  message: (ws, data) => {
    const { text } = JSON.parse(String(data));
    // 握手参数 name 在闭包里，handler 随时能用
    ws.send(JSON.stringify({ type: 'reply', name, text }));
  },
}));

/**
 * 服务端主动推送：每 500ms 推一条，推满 5 条后服务端主动关闭
 * close 里要用到 timer，所以定义在 service 的闭包里，每条连接各一份
 */
export const ws3 = procedure.ws(({ logger }) => {
  let timer: ReturnType<typeof setInterval> | undefined;

  return {
    open: ws => {
      let count = 0;
      timer = setInterval(() => {
        count++;
        ws.send(JSON.stringify({ count, time: Date.now() }));
        if (count >= 5) ws.close(4000, '推送完毕');
      }, 500);
    },

    // 客户端中途断开也会进来，这里把 timer 清掉
    close: (ws, code, reason) => {
      clearInterval(timer);
      logger.info({ code, reason });
    },
  };
});

const ws4Schema = z.object({
  room: z.string().min(1),
  name: z.string().min(1),
});

/**
 * 广播（房间）：用 Bun 自带的 subscribe / publish，不用自己维护连接列表
 * - publish 默认不发给自己（publishToSelf 默认 false）
 * - topic 只在当前这个 Bun.serve 实例内有效，reusePort 多进程时别的进程上的连接收不到
 */
export const ws4 = procedure.ws(ws4Schema, ({ room, name }) => ({
  open: ws => {
    ws.subscribe(room);
  },
  message: (ws, data) => {
    ws.publish(room, `${name}: ${data}`);
  },
}));
