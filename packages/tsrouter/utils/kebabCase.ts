export const toKebabCase = (value: string) => {
  return value.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
};

export const parseRoutePath = (keyPath: string) => {
  if (keyPath.startsWith('/')) {
    keyPath = keyPath.slice(1);
  }

  if (keyPath === '*') return '*';

  if (keyPath.startsWith('$')) {
    return `:${toKebabCase(keyPath.slice(1))}`;
  } else {
    return toKebabCase(keyPath);
  }
};
