import { tsxLanguage } from '@codemirror/lang-javascript';
import { highlightingFor } from '@codemirror/language';
import { highlightTree } from '@lezer/highlight';
import { Decoration, EditorView, StateField, type DecorationSet, type EditorState, type Range } from '@uiw/react-codemirror';

const wrapStart = '<>';
const wrapEnd = '</>';

const parseAsChildren = (code: string) => tsxLanguage.parser.parse(wrapStart + code + wrapEnd);

/** 外面套 <>…</> 按 children 解析，只保留内容那一段的高亮 */
const highlightChildren = (state: EditorState): DecorationSet => {
  const code = state.doc.toString();
  const tree = parseAsChildren(code);
  const ranges: Range<Decoration>[] = [];

  highlightTree(
    tree,
    { style: tags => highlightingFor(state, tags) },
    (from, to, classes) => {
      from -= wrapStart.length;
      to -= wrapStart.length;
      if (classes && from < code.length && to > 0) {
        ranges.push(Decoration.mark({ class: classes }).range(Math.max(from, 0), Math.min(to, code.length)));
      }
    },
    wrapStart.length,
    wrapStart.length + code.length,
  );

  return Decoration.set(ranges, true);
};

/** 这一行到 at 为止只有空白 */
const isLineStart = (code: string, at: number) => !code.slice(code.lastIndexOf('\n', at - 1) + 1, at).trim();

/**
 * 是不是并列的标签：它们只是 children，当文件解析时行首的 < 会被当成小于号
 * 判定：同一个位置按 children 解析是完整元素、当文件解析是比较运算符
 */
export const isTsxChildren = (code: string): boolean => {
  const file = tsxLanguage.parser.parse(code);
  const contentEnd = wrapStart.length + code.length;
  let result = false;

  parseAsChildren(code).iterate({
    enter: ({ from, to, node }) => {
      if (result || node.name !== 'JSXElement' || to > contentEnd) return;
      const first = node.firstChild;
      const complete = first?.name === 'JSXSelfClosingTag' ? first.lastChild?.name === 'JSXSelfCloseEndTag' : node.lastChild?.name === 'JSXCloseTag';
      const start = from - wrapStart.length;
      if (!complete || !isLineStart(code, start)) return;
      const op = file.resolveInner(start, 1);
      result = op.name === 'CompareOp' && op.from === start;
    },
  });

  return result;
};

/** 给并列的标签高亮，什么时候用看 isTsxChildren */
export const tsxChildrenExtensions = StateField.define<DecorationSet>({
  create: highlightChildren,
  update: (_, transaction) => highlightChildren(transaction.state),
  provide: field => EditorView.decorations.from(field),
});
