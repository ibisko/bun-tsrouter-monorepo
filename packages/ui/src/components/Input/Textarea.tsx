import type { MaybePromise } from 'bun';
import { cn } from '@/utils/cn';
import { useRef, useCallback, useEffect, useState } from 'react';
import { inputSelfClass, inputWrapperClass } from './BaseInput';
import { useMergedRefs } from '@/main';

export type TextareaProps = Omit<React.ComponentProps<'textarea'>, 'value' | 'defaultValue'> & {
  maxRows?: number;
  value?: string;
  onTextChange?: (text: string) => void;
};

export function Textarea({ className, rows = 3, maxRows = 8, value, onTextChange, ref, ...props }: TextareaProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const mergedRef = useMergedRefs(ref, textareaRef);

  const [val, setVal] = useState(value ?? '');
  const composingRef = useRef(false);

  useEffect(() => {
    setVal(value ?? '');
    adjustHeight();
  }, [value]);

  const adjustHeight = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    const lineHeight = parseFloat(getComputedStyle(el).lineHeight);
    const maxHeight = maxRows ? lineHeight * maxRows : Infinity;
    el.style.height = `${Math.min(el.scrollHeight, maxHeight)}px`;
    el.style.overflowY = el.scrollHeight > maxHeight ? 'auto' : 'hidden';
  };

  return (
    <textarea
      ref={mergedRef}
      className={cn(inputSelfClass, inputWrapperClass, 'h-auto resize-none', className)}
      rows={rows}
      value={val}
      onInput={async e => {
        const target = e.target as HTMLTextAreaElement;
        const text = target.value;
        setVal(text);
        if (composingRef.current) return;
        onTextChange?.(text);
      }}
      onCompositionStart={() => (composingRef.current = true)}
      onCompositionEnd={e => {
        composingRef.current = false;
        const target = e.target as HTMLTextAreaElement;
        onTextChange?.(target.value);
      }}
      {...props}
      spellCheck={false}
    />
  );
}
