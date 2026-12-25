import path from 'path';

export const RootDir = path.join(process.cwd(), process.env.ROOT_DIR);

/** .prettierrc */
export const PrettierrcJsonFile = path.join(RootDir, process.env.PRETTIERRC_JSONFILE);
