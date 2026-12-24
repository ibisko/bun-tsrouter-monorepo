import CodeMirror, { EditorView, type Extension } from '@uiw/react-codemirror';
import { cn } from '@packages/ui';
import { useSnapshot } from 'valtio';
import { themeStore } from '@/stores/theme';
import { vscodeDarkInit, vscodeLightInit } from '@uiw/codemirror-theme-vscode';
import { useMemo, useState, type ComponentProps } from 'react';

export type EditorProps = ComponentProps<typeof CodeMirror> & {
  className?: string;
  height?: 'auto' | `${number}px` | `${number}%`;
  value?: string;
  readOnly?: boolean;
  extensions?: Extension[];
  lineWrapping?: boolean;
};

export const CodemirrorEditor = ({ className, height = '100%', extensions = [], lineWrapping, ...props }: EditorProps) => {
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
    const result = [keyboardEvent, ...exts];
    if (_lineWrapping) result.push(EditorView.lineWrapping);
    return result;
  }, [extensions, _lineWrapping]);

  return (
    <CodeMirror
      {...props}
      className={cn('[&_.cm-scroller]:scrollbar-visible', className)}
      height={height}
      basicSetup={{
        autocompletion: false,
      }}
      extensions={mergedExtensions}
      theme={
        isDark
          ? vscodeDarkInit({
              settings: {
                gutterBackground: '#121314',
                foreground: '#ccc',
                background: '#121314',
                fontFamily: '霞鹜文楷等宽',
              },
            })
          : vscodeLightInit({
              settings: {
                gutterBackground: '#f8f8f8',
                background: '#f8f8f8',
                fontFamily: '霞鹜文楷等宽',
              },
            })
      }
    />
  );
};
