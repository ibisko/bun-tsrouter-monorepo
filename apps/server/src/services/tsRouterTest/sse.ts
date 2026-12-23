import z from 'zod';
import { procedure, type SseServiceOptional } from '@packages/tsrouter/server';
import { sleep } from '@packages/utils';

const counterSchema = z.object({
  startCount: z.coerce.number(),
  name: z.string(),
});

/** 连续推 5 条，startCount 逐条加 1 */
export const counter = async ({ startCount, name }: z.output<typeof counterSchema>, { write }: SseServiceOptional) => {
  for (let i = 0; i < 5; i++) {
    await write({ startCount, name });
    startCount++;
  }
};

/** 推 1 条后等 1 秒再抛异常：client 会先收到这条消息，再收到一条 SERVICE_ERROR 事件 */
export const fail = async ({ write }: SseServiceOptional) => {
  await write('first message');
  await sleep(1e3);
  throw new Error('期望异常');
};

export const sseRouter = {
  counter: procedure.sse(counterSchema, counter),
  fail: procedure.sse(fail),
};
