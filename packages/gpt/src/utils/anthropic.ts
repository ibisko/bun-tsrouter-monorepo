import type { Anthropic } from '@/types/anthropic';
import { mergeWith } from 'lodash-es';

export const createAnthropicStreamParser = () => {
  const contents: any[] = [];
  let delta = {};

  const feed = (chunk: string) => {
    const item = JSON.parse(chunk) as Anthropic.StreamResponse;
    switch (item.type) {
      case 'content_block_delta':
        delta = mergeWith(delta, item.delta, (a, b, key) => {
          if (key === 'type') {
            if (b === 'signature_delta') return a;
            return b;
          }
          if ([typeof a, typeof b].every(item => item === 'string')) {
            return a + b;
          }
          return b;
        });
        break;
      case 'content_block_start':
        delta = item.content_block;
        break;
      case 'content_block_stop':
        contents.push(delta);
        delta = {};
        break;

      case 'message_start':
        contents.push(item);
        break;
      case 'message_delta':
        contents.push(item);
        break;
      case 'message_stop':
        contents.push(item);
        break;

      case 'ping':
        break;
      default:
        console.error(JSON.stringify(item));
        contents.push(item);
        break;
    }
  };

  return {
    feed,
    contents,
  };
};
