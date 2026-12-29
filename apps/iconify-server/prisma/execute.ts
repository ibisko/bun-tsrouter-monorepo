// pnpm execute 的第一步：在一个事务里执行 diff.sql（pnpm diff 生成、可以手改的那个文件），
// 任何一条出错就全部回滚。核对和签名不在这里，package.json 里接在后面的 prisma db sign 负责
import { readFileSync } from 'node:fs';
import { SQL } from 'bun';

const sql = readFileSync(new URL('../diff.sql', import.meta.url), 'utf8');
if (sql.trim()) {
  const db = new SQL(process.env.DATABASE_URL!, { adapter: 'sqlite' });
  try {
    await db.begin(tx => tx.unsafe(sql));
    console.log('diff.sql 已执行');
  } catch (error) {
    console.error('diff.sql 执行失败，已回滚：', error instanceof Error ? error.message : error);
    process.exitCode = 1;
  } finally {
    await db.close();
  }
}
