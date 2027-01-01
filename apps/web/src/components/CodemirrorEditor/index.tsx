import CodeMirror, { EditorView, type Extension } from '@uiw/react-codemirror';
import { cn } from '@packages/ui';
import { useSnapshot } from 'valtio';
import { themeStore } from '@/stores/theme';
import { vscodeDarkInit, vscodeLightInit } from '@uiw/codemirror-theme-vscode';
import { useMemo, useState, type ComponentProps } from 'react';
import { foldGutter } from '@codemirror/language';

export type EditorProps = ComponentProps<typeof CodeMirror> & {
  className?: string;
  height?: 'auto' | `${number}px` | `${number}%`;
  value?: string;
  readOnly?: boolean;
  extensions?: Extension[];
  lineWrapping?: boolean;
  showLineNumbers?: boolean;
};

// 折叠栏的箭头。默认的 ⌄ 不在字体里，浏览器随便找个字体顶上，又小又低，所以换成 svg
const foldArrows = foldGutter({
  markerDOM: open => {
    const span = document.createElement('span');
    span.innerHTML = `<svg class="block size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${open ? 'm6 9 6 6 6-6' : 'm9 18 6-6-6-6'}"/></svg>`;
    return span;
  },
});

export const CodemirrorEditor = ({ className, height = '100%', extensions = [], lineWrapping, showLineNumbers = false, ...props }: EditorProps) => {
  const { isDark } = useSnapshot(themeStore);
  const [_lineWrapping, setLineWrapping] = useState(() => extensions.includes(EditorView.lineWrapping) || lineWrapping);
  const mergedExtensions = useMemo(() => {
    const keyboardEvent = EditorView.domEventHandlers({
      keydown: event => {
        // option+z 换行
        if (event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey && event.code === 'KeyZ') {
          setLineWrapping(value => !value);
          return true;
        }
        return false;
      },
    });
    const exts = extensions.filter(extension => extension !== EditorView.lineWrapping);
    const result = [keyboardEvent, foldArrows, ...exts];
    if (_lineWrapping) result.push(EditorView.lineWrapping);
    return result;
  }, [extensions, _lineWrapping]);

  return (
    <CodeMirror
      {...props}
      className={cn(
        '[&_.cm-gutters:not(:hover)_span]:opacity-0 [&_.cm-gutters_span]:transition-opacity',
        '[&_.cm-foldGutter_.cm-gutterElement]:flex [&_.cm-foldGutter_.cm-gutterElement]:items-center',
        '[&_.cm-scroller]:scrollbar-visible',
        className,
      )}
      height={height}
      basicSetup={{
        autocompletion: false,
        lineNumbers: showLineNumbers,
        foldGutter: false,
      }}
      extensions={mergedExtensions}
      theme={
        isDark
          ? vscodeDarkInit({
              settings: {
                gutterBackground: '#121314',
                foreground: '#ccc',
                background: '#121314',
                fontFamily: 'LXGWWenKaiMono, monospace',
              },
            })
          : vscodeLightInit({
              settings: {
                gutterBackground: '#f8f8f8',
                background: '#f8f8f8',
                fontFamily: 'LXGWWenKaiMono, monospace',
              },
            })
      }
    />
  );
};
