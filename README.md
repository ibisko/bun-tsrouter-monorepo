顾及己见的 monorepo 模板

有意思的在 `./packages/tsrouter` 对 `Bun.Server` routers 的封装，参考了 `trpc`、`elysia`。

# 环境

- Bun 运行环境

  ```sh
  # https://bun.com/
  curl -fsSL https://bun.sh/install | bash
  ```

- PNPM 运行环境
  用于 monorepo 管理
  减少磁盘空间占用

- Node.js v22
  用于 prisma 的 preinstall
  用于 vite 运行

- watchman
  https://facebook.github.io/watchman/docs/install

  ```sh
  # macos
  brew install watchman
  ```

- redis
  - 端口密码在 `apps/server/.env` 进行修改

# Quick Start

首次初始化

```sh
# 初次运行，安装依赖，构建
bun run init

# 启动
bun dev
```

# apps/iconify-server

- [x] 每日同步 [iconify](https://github.com/iconify/icon-sets) 仓库的最新图标
- [x] Server 接口服务
- [x] ui组件提供
- [ ] 文档

# Feature Todo

- [ ] 单元测试、集成测试
  - [ ] 全功能检查，提前知道平台异常，如termux
- [ ] git webhook 部署
- [ ] UI 多主题色
- [ ] `socket.io`

# fontmin

缩小字体文件，提取字体的子集

## 前置安装

macos

```sh
# 字体库工具
brew install harfbuzz

# 字体转woff2
brew install woff2
```

```sh
bun run ./scripts/fontmin.ts
# 具体操作可修改
```

## 注意

- vite还是在nodejs上跑的
- bun的monorepo引入packages可以源码.ts文件引入

```sh
# 删除监听的目录就会有 watchman 的报错，删除后重新 `pnpm dev` 即可
watchman watch-del '/Users/xxxx/bun-tsrouter-monorepo'
# 向上找到 .watchmanconfig 为止来作为根目录，就别删这个文件了
```

---

- 慎用 `backdrop-blur` ，组件滚动的时候很卡
