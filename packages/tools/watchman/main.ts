import path from 'path';
import { Client } from 'fb-watchman';
import { WatchmanClient } from './watchman';
import { TsdownActions } from './build';
import { spawnHandle } from './spawn';
import { WaitInit } from './WaitInit';
import { repo } from './repo';

async function dev() {
  const waitInit = new WaitInit();
  const mapSubscription = new Map<string, { dirPath: string; actions: (() => Promise<void>)[] }>();
  const _client = new Client();
  _client.on('subscription', async resp => {
    const actions = mapSubscription.get(resp.subscription)?.actions;
    if (!actions) return;
    await Promise.all(actions.map(action => action().catch(error => console.error(error))));
    waitInit.exec(resp.subscription);
  });

  const client = new WatchmanClient(_client);
  await client.capabilityCheck();
  const { watch: RootDir } = await client.watchProject(__dirname);

  // 放在构建前读，dev.config.ts 缺失时不用等首轮构建跑完才报错
  const { default: processes } = await import(path.join(process.cwd(), 'dev.config.ts'));

  const tsdownActions = new TsdownActions(RootDir);
  const buildConfigs = await repo(tsdownActions);
  for (const item of buildConfigs) {
    const subscriptionName = `tsdown:${item.relativePath}`;
    const group = mapSubscription.get(subscriptionName);
    if (group) {
      group.actions.push(item.action);
      continue;
    }
    mapSubscription.set(subscriptionName, { dirPath: path.join(RootDir, item.relativePath), actions: [item.action] });
  }
  // 订阅一建立 watchman 就会发首_build 通知，所以先把同一个 watch 目录的任务归齐，再逐个订阅
  for (const [subscriptionName, { dirPath }] of mapSubscription) {
    waitInit.add(subscriptionName);
    await client.subscribe(dirPath, subscriptionName);
  }

  await waitInit.wait();

  for (const { cmd, cwd } of processes) spawnHandle(cmd, path.join(RootDir, cwd));
}

async function main() {
  if (process.argv.includes('--dev')) {
    await dev();
  } else {
    console.log(`unkow options`);
  }
}

main();
