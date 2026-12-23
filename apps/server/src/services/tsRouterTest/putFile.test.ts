import { promises as fs } from 'fs';
import { afterAll, afterEach, beforeAll, describe, expect, test } from 'bun:test';
import { tmpFile } from './tmp';
import { catchError, expectResponseError, startTestServer, type TestServer } from './testUtils';

let server: TestServer;
beforeAll(() => {
  server = startTestServer();
});
afterAll(() => server.stop());

// 用例存到 __tmp 的文件，跑完删掉
const savedFiles: string[] = [];
afterEach(async () => {
  await Promise.all(savedFiles.splice(0).map(file => fs.rm(file, { force: true })));
});

describe('putFile', () => {
  test('上传文件', async () => {
    const fileName = 'putFile.test.txt';
    savedFiles.push(tmpFile(fileName));

    await server.api.test.tsRouter.putFile.saveFile.putFile(new File(['abcdefg'], fileName), {
      headers: { 'X-FileName': fileName },
    });
    expect(await Bun.file(tmpFile(fileName)).text()).toBe('abcdefg');
  });

  test('上传文件 server 发生错误', async () => {
    const error = await catchError(server.api.test.tsRouter.putFile.saveFile.putFile(new File(['abcdefg'], 'putFile.test.txt')));
    expectResponseError(error, 400, 'no fileName');
  });
});
