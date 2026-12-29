// pnpm diff 的输出处理。标准输入是 `prisma db update --dry-run --json` 的结果：
// 把会执行的 SQL 打印出来，同时写进 apps/iconify-server/diff.sql（每次整份覆盖，没差异就是空文件）。
// pnpm execute 执行的就是这个文件；命令失败时把错误写到 stderr，并以非零状态退出
import { writeFileSync } from 'node:fs';

const file = new URL('../diff.sql', import.meta.url);

writeFileSync(file, ''); // 先清空，下面只有拿到能执行的 SQL 才写
process.stdin.setEncoding('utf8');
let raw = '';
for await (const chunk of process.stdin) raw += chunk;

const out = JSON.parse(raw);

if (out.ok) {
  // 预览只有 DDL：重建表时搬数据的 INSERT、update、delete 都不在里面，照着执行会丢数据。
  // 这种计划不写文件，改让 prisma 自己执行
  const ddl = /^(table|column|renameColumn|renameTable|dropTable|dropColumn|index|dropIndex)\./;
  const operations = (out.result?.operations ?? []) as { id: string; label: string }[];
  const moving = operations.filter(operation => !ddl.test(operation.id));
  if (moving.length) {
    for (const operation of moving) console.error(operation.label);
    console.error('\n这些操作要搬数据，预览里没有搬数据的语句，不能照 diff.sql 执行，改用：bunx --bun prisma db update --no-advance-ref');
    process.exit(1);
  }

  const bodies = (out.result?.preview?.statements ?? []) as { body: string }[];
  const statements = bodies.map(statement => statement.body + ';');
  writeFileSync(file, statements.join('\n\n') + (statements.length ? '\n' : ''));
  for (const statement of statements) console.log('\n', statement);
} else {
  if (out.error) {
    console.error([out.error.code, out.error.summary, out.error.why].filter(Boolean).join(': '));
    for (const action of out.error.nextActions ?? []) console.error(`→ ${action.label}`);
  } else console.error(raw);
  process.exitCode = 1;
}
