import { TsRouterClass } from '../type';
import { Query } from './baseFetch';

export const createWebsocket = (tsRouter: TsRouterClass) => async (path: string[], query?: Query) => {
  if (tsRouter.prefix) path = [tsRouter.prefix, ...path];
  const pathname = path.join('/');
  const url = new URL(pathname, tsRouter.baseUrl);
  if (query) {
    Object.entries(query).forEach(([key, val]) => {
      url.searchParams.append(key, val);
    });
  }
  return new WebSocket(url);
};
