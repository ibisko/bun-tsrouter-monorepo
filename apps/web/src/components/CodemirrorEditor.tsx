import CodeMirror, { type Extension } from '@uiw/react-codemirror';
import { cn } from '@packages/ui';
import { useSnapshot } from 'valtio';
import { themeStore } from '@/stores/theme';
import { vscodeDarkInit, vscodeLightInit } from '@uiw/codemirror-theme-vscode';
import type React from 'react';

type EditorProps = React.ComponentProps<typeof CodeMirror> & {
  className?: string;
  height?: 'auto' | `${number}px` | `${number}%`;
  value?: string;
  readOnly?: boolean;
  extensions?: Extension[];
};

export const CodemirrorEditor = ({ className, height = '100%', extensions = [], ...props }: EditorProps) => {
  const { isDark } = useSnapshot(themeStore);
  return (
    <CodeMirror
      {...props}
      className={cn(className)}
      height={height}
      basicSetup={{
        autocompletion: false,
      }}
      extensions={extensions}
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
