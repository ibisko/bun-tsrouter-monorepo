import { afterAll, beforeAll, describe, expect, test } from 'bun:test';
import { catchError, expectResponseError, startTestServer, type TestServer } from './testUtils';

let server: TestServer;
beforeAll(() => {
  server = startTestServer();
});
afterAll(() => server.stop());

// download 返回的是原始 Response：分块读出来再拼成文本
const readText = async (body: ReadableStream<Uint8Array>) => {
  const decoder = new TextDecoder();
  let text = '';
  for await (const chunk of body) {
    text += decoder.decode(chunk, { stream: true });
  }
  return text;
};

describe('download', () => {
  test('下载 package.json', async () => {
    const response = await server.api.test.tsRouter.download.byName.download({ fileName: 'package.json' });
    expect(response.headers.get('content-length')).toBe(String((await Bun.file('package.json').stat()).size));

    const json = JSON.parse(await readText(response.body!));
    expect(json.name).toBe('@apps/server');
  });

  test('文件不存在', async () => {
    const error = await catchError(server.api.test.tsRouter.download.byName.download({ fileName: 'not-exist.json' }));
    expectResponseError(error, 400, '文件不存在');
  });
});
