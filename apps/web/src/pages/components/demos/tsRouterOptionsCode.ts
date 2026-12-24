/**
 * 「TsRouter 参数配置」页面上直接摆出来的代码
 * 每个参数只留关键写法；示例里实际跑的那份多了输入框、日志这些界面上的东西，在 TsRouterOptionsDemo.tsx
 */
export const tsRouterOptionsCode = {
  timeout: `const api = createAppRouter<AppRouter>(
  new TsRouter({
    baseUrl: import.meta.env.VITE_BASE_URL!,
    prefix: '/api',
    // 超时时间（毫秒），默认 60 秒。等这么久还没收到响应就抛错
    timeout: 500,
  }),
);

// 单个请求可以临时改：这次最多等 3 秒
api.test.tsRouter.clientOptions.delay.get({ ms: 2000 }, { timeout: 3000 });`,

  setHeaders: `new TsRouter({
  // ...baseUrl、prefix 同上
  // 每个请求发出前都会调，用来加公共请求头
  setHeaders: headers => {
    headers.set('x-demo', 'hello');
  },
});

// 单个请求自己传的 headers 会盖过 setHeaders 设的
api.test.tsRouter.clientOptions.echoHeaders.get(null, { headers: { 'x-demo': 'world' } });`,

  refreshToken: `let token = 'expired-token';

const api = createAppRouter<AppRouter>(
  new TsRouter({
    // ...baseUrl、prefix 同上
    setHeaders: headers => headers.set('x-token', token),

    // 收到 401 时调。正常返回的话，刚才那个请求会自动重试
    async refreshToken(abort) {
      // 明知换了也没用（比如刷新用的凭证也过期了）就调 abort()，直接放弃、不重试

      // 换凭证的这个请求自己要跳过刷新逻辑（skipRefreshToken），不然它会一直等自己刷新完
      const res = await api.test.tsRouter.clientOptions.issueToken.get(null, { skipRefreshToken: true });
      token = res.token;
    },
  }),
);`,

  onResponseError: `new TsRouter({
  // ...baseUrl、prefix 同上
  // 请求出错时先调它，适合统一弹提示。调完错误照常抛出，调用方还是得自己 catch
  onResponseError: error => {
    toast.error(error instanceof ResponseError ? error.message : '请求失败');
  },
});`,
};
