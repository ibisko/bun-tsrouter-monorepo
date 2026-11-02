import z from 'zod';
import { pick } from 'lodash-es';
export { geminiParseStreamJson } from './gemini';
export { createGptStreamParser } from './gpt';
export { createAnthropicStreamParser } from './anthropic';
export { createGptResponsesStreamParser } from './responses';

export type AddTool = {
  name: string;
  description: string;
  parameters: z.ZodType;
};

/** 添加工具 gemini 也同样可用 */
export const createTool = ({ name, description, parameters }: AddTool) => ({
  name,
  description,
  parameters: pick(
    parameters.toJSONSchema({
      target: 'openapi-3.0',
      io: 'input',
    }),
    ['type', 'properties', 'required'],
  ) as any,
});
