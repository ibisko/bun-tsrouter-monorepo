import { cn } from '@/utils/cn';
import { useId } from 'react';

export const inputSelfClass = cn(
  'min-w-0 outline-none',
  // 表单验证错误时
  'aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive',
  'text-sm md:text-sm placeholder:text-sm',
  'autofill:bg-transparent! autofill:text-red-500!',
  'file:text-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium',
  'selection:bg-primary selection:text-primary-foreground',
  'disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50',
  'placeholder:text-muted-foreground',
);

/** 外形+输入样式 */
export const inputWrapperClass = cn(
  'h-9 w-full px-3 py-1 rounded-md shadow-xs transition-[color,box-shadow]',
  'border border-input',
  'bg-transparent',
  'focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]',
);

export type InputProps = React.ComponentProps<'input'> & {
  onEnter?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
};

export function Input({ className, onEnter, ...props }: InputProps) {
  const id = useId();
  return (
    <input
      id={id}
      className={cn(inputSelfClass, inputWrapperClass, className)}
      onKeyDown={e => {
        if (!onEnter) return;
        if (e.code === 'Enter') {
          onEnter(e);
        }
      }}
      {...props}
    />
  );
}
