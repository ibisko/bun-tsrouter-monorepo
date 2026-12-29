import { javascript } from '@codemirror/lang-javascript';
import { json } from '@codemirror/lang-json';
import { useMemo } from 'react';
import { CodemirrorEditor } from '.';
import { isTsxChildren, tsxChildrenExtensions } from './tsxExtensions';

const fileExtensions = [javascript({ jsx: true, typescript: true })];
const childrenExtensions = [tsxChildrenExtensions];
const jsonExtensions = [json()];

/** 是不是 JSON。带注释的不算 */
const isJson = (code: string) => {
  try {
    JSON.parse(code);
    return true;
  } catch {
    return false;
  }
};

type TsxCodemirrorEditorProps = {
  className?: string;
  /** 源码。不是字符串就按 JSON 显示 */
  value?: string | Record<any, any>;
  readOnly?: boolean;
  lineWrapping?: boolean;
};
export const TsxCodemirrorEditor = ({ className, value, readOnly, lineWrapping }: TsxCodemirrorEditorProps) => {
  // 同 JsonCodemirrorEditor:不是字符串就转成 JSON。日志里的字段都是 any,数组之类直接进 isTsxChildren 会抛错,整页被错误边界重建
  // JSON.stringify(undefined) 返回的不是字符串,所以再兜一个空串
  const code = typeof value === 'string' ? value : (JSON.stringify(value, null, 4) ?? '');
  // 严格符合 JSON 的用 JSON 高亮，键和值分开着色。带注释的 json() 会报错，走下面的 TS 语法
  const extensions = useMemo(() => {
    if (isJson(code)) return jsonExtensions;
    return isTsxChildren(code) ? childrenExtensions : fileExtensions;
  }, [code]);
  return <CodemirrorEditor className={className} value={code} extensions={extensions} readOnly={readOnly} lineWrapping={lineWrapping} />;
};
