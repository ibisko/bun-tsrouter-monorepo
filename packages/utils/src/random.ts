import { customAlphabet } from 'nanoid';

const presetChat = {
  ab: 'abcdefghijklmnopqrstuvwxyz',
  ab0: 'abcdefghijklmnopqrstuvwxyz01234567890',
  Ab: 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ',
  AB: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  Ab0: 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ01234567890',
  hex: '0123456789abcdef',
};

type Options = {
  type?: 'ab' | 'ab0' | 'Ab' | 'AB' | 'Ab0' | 'hex';
  extendChar?: string;
};

export const nanoid = (len?: number, options?: Options) => {
  const type = options?.type ?? 'Ab0';

  let char = presetChat[type];
  if (!char) {
    throw new Error('未定义该nanoid类型');
  }

  if (options?.extendChar) {
    char += options.extendChar;
  }

  return customAlphabet(char)(len);
};
