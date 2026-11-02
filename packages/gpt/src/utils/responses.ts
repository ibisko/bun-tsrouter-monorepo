import { GptResponsesResponse } from '@/types/gptResponses';

export const createGptResponsesStreamParser = () => {
  const contents: any = {};

  const feed = (chunk: string) => {
    const item = JSON.parse(chunk) as GptResponsesResponse.StreamResponse;
    if (item.type === 'response.completed') {
      Object.assign(contents, item.response);
    }
  };

  return {
    feed,
    contents,
  };
};
