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

const sha1 = (data: string) => new Bun.CryptoHasher('sha1').update(data).digest('hex');

describe('postFormData', () => {
  test('正常获取结果', async () => {
    const formData = new FormData();
    formData.append('name', 'nnhu');
    formData.append('age', '12');
    expect(await server.api.test.tsRouter.postFormData.echoFields.postFormData(formData)).toEqual({ name: 'nnhu', age: '12' });
  });

  test('server 响应错误', async () => {
    const error = await catchError(server.api.test.tsRouter.postFormData.echoFields.postFormData(new FormData()));
    expectResponseError(error, 400, '缺少 name');
  });

  test('formdata 含 file 上传', async () => {
    const fileName = 'postFormData.test.txt';
    savedFiles.push(tmpFile(fileName));
    const formData = new FormData();
    formData.append('file', new File(['abcdefg'], fileName));

    expect(await server.api.test.tsRouter.postFormData.saveFile.postFormData(formData)).toEqual({ fileName });
    expect(await Bun.file(tmpFile(fileName)).text()).toBe('abcdefg');
  });

  test('带 hash 校验的上传', async () => {
    const fileName = 'saveFileWithHash.test.txt';
    savedFiles.push(tmpFile(fileName));
    const formData = new FormData();
    formData.append('file', new File(['abcdefg'], fileName));
    formData.append('hash', sha1('abcdefg'));

    await server.api.test.tsRouter.postFormData.saveFileWithHash.postFormData(formData);
    expect(await Bun.file(tmpFile(fileName)).text()).toBe('abcdefg');
  });

  test('hash 对不上，server 响应错误', async () => {
    const fileName = 'saveFileWithHash.test.txt';
    savedFiles.push(tmpFile(fileName));
    const formData = new FormData();
    formData.append('file', new File(['abcdefg'], fileName));
    formData.append('hash', 'wrong');

    const error = await catchError(server.api.test.tsRouter.postFormData.saveFileWithHash.postFormData(formData));
    expectResponseError(error, 400, '文件hash不相同');
    expect(await Bun.file(tmpFile(fileName)).exists()).toBe(false);
  });
});
