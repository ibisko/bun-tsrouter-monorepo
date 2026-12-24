import z from 'zod';
import { procedure } from '@packages/tsrouter/server';

/** 参数用 zod schema 写一遍：运行时拿它校验，前端要传的类型也从它来 */
const createItemSchema = z.object({ name: z.string().min(1) });

// 只存在内存里，服务重启就没了
const items: { id: number; name: string }[] = [];

/** 新增一条。return 的对象就是响应，它的类型也就是前端拿到的类型 */
export const createItem = procedure.post(createItemSchema, async ({ name }) => {
  const item = { id: items.length + 1, name };
  items.push(item);
  return item;
});

/** 全部记录 */
export const listItems = async () => items;

// key 是路径，procedure 后面是请求方法
export const firstExampleRouter = {
  list: procedure.get(listItems),
  create: createItem,
};
