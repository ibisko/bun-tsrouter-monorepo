import { tsxLanguage } from '@codemirror/lang-javascript';
import { highlightingFor } from '@codemirror/language';
import { highlightTree } from '@lezer/highlight';
import { Decoration, EditorView, StateField, type DecorationSet, type EditorState, type Range } from '@uiw/react-codemirror';

const wrapStart = '<>';
const wrapEnd = '</>';

/** 按某个元素的 children 来高亮：外面虚拟套一层 fragment 解析，只取中间那一段。类名问编辑器当前的主题要，颜色和正常高亮一致 */
const highlightChildren = (state: EditorState): DecorationSet => {
  const code = state.doc.toString();
  const tree = tsxLanguage.parser.parse(wrapStart + code + wrapEnd);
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

/**
 * 几个并列的标签用的扩展
 * 它们只是某个元素的 children，当成文件解析会出错：解析器把下一行的 < 当成小于号，跟上一行粘成一个表达式，后面的标签全高亮错。所以按 children 来高亮
 */
export const tsxChildrenExtensions = StateField.define<DecorationSet>({
  create: highlightChildren,
  update: (_, transaction) => highlightChildren(transaction.state),
  provide: field => EditorView.decorations.from(field),
});
