顾及己见的 monorepo 模板

有意思的在 `./packages/tsrouter` 对 `Bun.Server` routers 的封装，参考了 `trpc`、`elysia`。

# 目录

```
.
├── apps/
│   ├── server/          # 接口服务
│   ├── web/             # 页面，Vite + React 19 + TanStack Router + Tailwind v4
│   └── iconify-server/  # 图标服务，同步 iconify 图标集，生成 React 图标组件
└── packages/
    ├── tsrouter/        # 类型安全的路由，server 定义，client 调用
    ├── ui/              # 组件库 + hooks
    ├── icons/           # 图标，每个图标一个 React 组件
    ├── utils/           # 通用工具
    ├── gpt/             # LLM 对话的上下文管理、tool 定义、流式响应解析
    └── tools/           # 构建监听、字体子集化
```

# 环境

- Bun、pnpm、Node.js v22（vite 跑在 node 上）
- watchman，`pnpm run dev` 靠它监听各个 package 的改动，macos 用 `brew install watchman`
- VS Code 装 `.vscode/extensions.json` 推荐的 `TypeScriptTeam.native-preview`，项目开了 tsgo

# Quick Start

```sh
pnpm i
pnpm run dev
```

- web：http://localhost:5173，vite 默认端口，被占用会往后顺延
- server：http://127.0.0.1:5773，接口都在 `/api` 下

# 开发流程

- `pnpm run dev` 靠 watchman 监听各个 package：先把每个 package 构建一遍（tsdown，ESM + d.ts），再启动 `dev.config.ts` 里的进程，之后改到哪个就重新构建哪个
- 启动哪些进程写在根目录 `dev.config.ts`（每项 `cwd` + `cmd`），改了要重启 `pnpm run dev`
- `dist/` 不进 git，所以单独跑 test / build 之前，要先启动过一次 `pnpm run dev`
- 新增 package：照现有的放一个 `build.config.ts`，再重启 `pnpm run dev`

# apps/server

- 入口 `src/main.ts`，业务写在 `src/services/`，一个业务一个目录，挂到 `src/router/tsrouter.ts` 的路由对象上
- 跨域在 `src/middlewares/cors.ts`，web 直连 server，没走 vite 代理
- 数据库：Prisma 8 + sqlite，表定义在 `prisma/schema/main.prisma`，客户端 `import db from '@/database/prisma'`

在这个目录下：

```sh
pnpm run test     # 测试
pnpm run generate # 改了 prisma/schema 下的 .prisma 后重新生成 contract.json / contract.d.ts
pnpm run diff     # 对比数据库和 contract，要执行的 SQL 写进 diff.sql（可以手改），没差异就是空文件
pnpm run execute  # 在一个事务里执行 diff.sql，然后给数据库签名
```

要搬数据的改动（比如重建表）`pnpm run diff` 会拒绝并给出该用的命令；改名要手写 `ALTER TABLE … RENAME …` 进 `diff.sql`，再 `pnpm run execute`。

# apps/web

- 接口从 `src/api/index.ts` 的 `Api` 调，加页面在 `src/router/appRoute.tsx` 挂路由
- 在这个目录下：`pnpm run dev`、`pnpm run build`、`pnpm run lint`、`pnpm run preview`

# apps/iconify-server

独立的图标服务，默认不参与：`pnpm-workspace.yaml` 里把它排除了，`pnpm run dev` 也不启动。要用它先去掉那条排除并 `pnpm i`，想跟着 `pnpm run dev` 一起启动就再解开 `dev.config.ts` 里那一行的注释。

```sh
cd apps/iconify-server
cp .env.example .env # GITHUB_TOKEN 可不填，填了 GitHub API 的限额高一些
pnpm run diff        # 建表的 SQL 写进 diff.sql
pnpm run execute     # 执行 diff.sql 并签名（命令同 apps/server）
pnpm run dev
```

- web 的图标选择器（`<Iconify />`，示范页 `/iconify`）搜索、预览连本服务，地址配在 `apps/web/.env` 的 `VITE_ICONIFY_SERVER_URL`
- 它用的路由类型是复制来的 `apps/web/src/components/iconify/iconify-server.d.mts`（源文件是本服务的 `dist/main.d.mts`），本服务的接口改了要重新构建、再复制一次
- `iconify-server.service` 是部署用的 systemd 模板

# packages

- `tsrouter`：类型安全的路由，用法看 `packages/tsrouter/README.md`；web 里每个方法都有一页能点的例子，从 `/tsrouter-basic` 开始
- `ui`：组件库 + hooks，`import { Button } from '@packages/ui'`，样式 `import '@packages/ui/styles.css'`，用法看 web 的组件示范页面
- `icons`：每个图标一个文件，导出同名的函数组件，大小 `1em` 跟着字号走，组件名由 `prefix:name` 转成 PascalCase
- `utils`：通用工具，`@packages/utils`、`/server`、`/web`、`/types` 四个入口
- `gpt`：各家 LLM 的适配进度记在 `packages/gpt/README.md`
- `tools`：`watchman/` 见「开发流程」；`fontmin/` 是字体子集化，macos 先 `brew install harfbuzz woff2`，再 `bun run ./packages/tools/fontmin/index.ts`

# 注意

- 删除被监听的目录就会有 watchman 的报错，重新 `pnpm run dev` 前先 `watchman watch-del <项目根目录>`。根目录是往上找到的第一个 `.watchmanconfig`，这个文件别删
- 慎用 `backdrop-blur`，组件滚动的时候很卡
