/**
 * 「基本使用」页面上直接摆出来的代码
 * 都取自真实文件，只留关键的几行；注释越少越好，这个页面要的是一眼看完
 */
export const tsRouterBasicCode = {
  defineRoute: `const createItemSchema = z.object({ name: z.string().min(1) });

export const createItem = procedure.post(createItemSchema, async ({ name }) => {
  const item = { id: items.length + 1, name };
  items.push(item);
  return item;
};

export const listItems = async () => items;

export const firstExampleRouter = {
  list: procedure.get(listItems),
  create: createItem,
};`,

  mountServer: `const mainRouterTree = { test: { tsRouter: { firstExample: firstExampleRouter } } };
export const mainRouter = createRouter({ prefix: '/api', router: mainRouterTree });

Bun.serve({ routes: mainRouter });`,

  exportAppRouter: `// 构建成 apps/server/dist/main.d.mts 给前端用，后端一改就重新生成
export type AppRouter = ReplaceSpecificLeaf<typeof mainRouterTree>;`,

  createApi: `import type { AppRouter } from '@apps/server/client';

const ins = new TsRouter({ baseUrl: import.meta.env.VITE_BASE_URL!, prefix: '/api' });

export const Api = createAppRouter<AppRouter>(ins);`,

  call: `const item = await Api.test.tsRouter.firstExample.create.post({ name: 'tsrouter' });
// { id: number; name: string }，和后端自动同步，前端没写

const list = await Api.test.tsRouter.firstExample.list.get();

// 试一下：后端 createItem 多 return 一个字段，保存后这里就有了`,
};
