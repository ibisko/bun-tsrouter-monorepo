import { GPT } from '@/types';
import { mergeWith, omit } from 'lodash-es';

export const createGptStreamParser = () => {
  const contents: {
    id: string;
    object: string;
    role: string;
    thinking?: string;
    content?: string;
    tools?: GPT.ToolCall[];
    delta: any;
    usage?: any;
  } = {
    id: '',
    object: '',
    role: '',
    delta: {},
  };

  const feed = (chunk: string) => {
    const chunkJson = JSON.parse(chunk) as GPT.StreamResponse;
    contents.object = chunkJson.object;
    contents.id = chunkJson.id;

    if (chunkJson.usage) {
      contents.usage = chunkJson.usage;
    }

    for (const item of chunkJson.choices) {
      if (item.delta.tool_calls) {
        (contents.tools || (contents.tools = [])).push(...item.delta.tool_calls);
      }

      contents.delta = mergeWith(contents.delta, omit(item.delta, 'role', 'tool_calls'), (a, b) => {
        if ([typeof a, typeof b].every(item => item === 'string')) {
          return a + b;
        }
        return b;
      });
    }
  };

  return {
    feed,
    contents,
  };
};
