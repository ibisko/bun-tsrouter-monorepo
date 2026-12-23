import { procedure, ServiceError } from '@packages/tsrouter/server';
import { hashFile } from '@packages/utils/server';
import { saveTmpFile } from './tmp';

/** 把收到的字段原样返回；缺少 name 时抛出 ServiceError */
export const echoFields = async (formData: FormData) => {
  if (!formData.get('name')) throw new ServiceError({ message: '缺少 name' });
  return Object.fromEntries(formData);
};

/** 把上传的文件存到 __tmp，返回文件名 */
export const saveFile = async (formData: FormData) => {
  const file = formData.get('file');
  if (!(file instanceof File)) throw new ServiceError({ message: '缺少 file' });
  await saveTmpFile(file.name, file.stream());
  return { fileName: file.name };
};

/** 带校验的上传：表单里的 hash 要和文件内容算出来的一致，再把文件存到 __tmp */
export const saveFileWithHash = async (formData: FormData) => {
  const file = formData.get('file');
  const hash = formData.get('hash');
  if (!hash) {
    throw new ServiceError({ message: '缺少hash' });
  }
  if (!(file instanceof File)) {
    throw new ServiceError({ message: '缺少file' });
  }

  const checkHash = await hashFile(file, 'sha1');
  if (checkHash !== hash) {
    throw new ServiceError({ message: '文件hash不相同', data: { hash, checkHash } });
  }

  await saveTmpFile(file.name, file.stream());
};

export const postFormDataRouter = {
  echoFields: procedure.postFormData(echoFields),
  saveFile: procedure.postFormData(saveFile),
  saveFileWithHash: procedure.postFormData(saveFileWithHash),
};
