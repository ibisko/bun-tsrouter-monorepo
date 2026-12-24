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

    const res = await server.api.test.tsRouter.putFile.saveFile.putFile(new File(['abcdefg'], fileName), {
      headers: { 'X-FileName': fileName },
    });
    expect(res).toEqual({ fileName });
    expect(await Bun.file(tmpFile(fileName)).text()).toBe('abcdefg');
  });

  test('上传文件 server 发生错误', async () => {
    const error = await catchError(server.api.test.tsRouter.putFile.saveFile.putFile(new File(['abcdefg'], 'putFile.test.txt')));
    expectResponseError(error, 400, 'no fileName');
  });
});

describe('putFileXhr', () => {
  // bun 里没有 XMLHttpRequest，client 的 putFileXhr 跑不了，这里只确认接口本身收得到 PUT 上来的文件流
  test('接口和 putFile 相同', async () => {
    const fileName = 'putFileXhr.test.txt';
    savedFiles.push(tmpFile(fileName));

    const response = await fetch(`${server.url}/api/test/ts-router/put-file-xhr/save-file`, {
      method: 'PUT',
      headers: { 'X-FileName': fileName, 'Content-Type': 'text/plain' },
      body: 'abcdefg',
    });
    expect(await response.json()).toEqual({ fileName });
    expect(await Bun.file(tmpFile(fileName)).text()).toBe('abcdefg');
  });
});
