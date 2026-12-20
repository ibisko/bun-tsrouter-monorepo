import path from 'path';
import { promises as fs } from 'fs';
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

  spawnHandle('bun run --watch --no-clear-screen ./src/main.ts', path.join(RootDir, './apps/server'));
  spawnHandle('bun run dev', path.join(RootDir, './apps/web'));
}

// todo init
async function init() {
  const cwd = process.cwd();
  const pnpmWrokspaceYamlFilePath = path.join(cwd, 'pnpm-workspace.yaml');
  if (!(await fs.exists(pnpmWrokspaceYamlFilePath))) {
    throw new Error('当前目录不存在 pnpm-workspace.yaml');
  }
  const tsdownActions = new TsdownActions(cwd);
  const buildConfigs = await repo(tsdownActions);
  for (const item of buildConfigs) {
    item.action();
  }
}

async function main() {
  if (process.argv.includes('--dev')) {
    await dev();
  } else if (process.argv.includes('--init')) {
    await init();
  } else {
    console.log(`unkow options`);
  }
}

main();
