import { Api } from '@/api';
import { CodemirrorEditor } from '@/components/CodemirrorEditor';
import { javascript } from '@codemirror/lang-javascript';
import { Button, Input } from '@packages/ui';
import { useEffect, useState } from 'react';
import { DemoBlock } from '../showcase';

// 页面上摆出来的关键代码，取自后端的 ws.ts
const backendCode = `// service 在握手时跑一次，返回这条连接自己的 handler（open / message / close）
export const wsRouter = {
  echo: procedure.ws(() => ({
    open: ws => {
      ws.send('连接成功');
    },
    message: (ws, data) => {
      ws.send(typeof data === 'string' ? \`echo: \${data}\` : data);
    },
  })),
};`;

// 页面上摆出来的关键代码。下面实际跑的那份把收发的消息放进了 state
const callCode = `const ws = await Api.test.tsRouter.ws.echo.ws();
ws.addEventListener('message', event => console.log(event.data));

ws.send('hello');
// 返回的就是原生 WebSocket，收发都用它自己的 API`;

export const TsRouterWsDemo = () => {
  const [ws, setWs] = useState<WebSocket>();
  const [messages, setMessages] = useState<string[]>([]);
  const [text, setText] = useState('hello');

  // 组件卸载时断开
  useEffect(() => () => ws?.close(), [ws]);

  const connect = async () => {
    const socket = await Api.test.tsRouter.ws.echo.ws();
    socket.addEventListener('message', event => setMessages(prev => [...prev, `后端：${event.data}`]));
    socket.addEventListener('close', () => {
      setWs(undefined);
      setMessages(prev => [...prev, '已断开']);
    });
    setWs(socket);
  };

  const send = () => {
    ws?.send(text);
    setMessages(prev => [...prev, `前端：${text}`]);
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
          <Button size="sm" disabled={!!ws} onClick={connect}>
            连接
          </Button>
          <Button size="sm" variant="outline" disabled={!ws} onClick={() => ws?.close()}>
            关闭
          </Button>
          <Input
            className="w-56"
            value={text}
            onChange={event => setText(event.target.value)}
            placeholder="发送的内容"
            disabled={!ws}
            onEnter={send}
          />
          <Button size="sm" variant="outline" disabled={!ws} onClick={send}>
            发送
          </Button>
        </div>
        <div className="flex flex-col gap-1 rounded-lg bg-muted p-3 text-sm wrap-anywhere">
          {messages.length > 0 ? (
            // 只往后追加，用序号当 key 就行
            messages.map((message, index) => <div key={index}>{message}</div>)
          ) : (
            <span className="text-muted-foreground">点「连接」，后端会先推一条</span>
          )}
        </div>
      </DemoBlock>
    </div>
  );
};
