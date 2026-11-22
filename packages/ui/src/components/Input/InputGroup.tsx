import { useId } from 'react';
import { cn } from '@/utils/cn';
import { InputProps, inputSelfClass, inputWrapperClass } from './BaseInput';

type InputGroupProps = InputProps & {
  prefixSlot?: React.ReactNode;
  suffixSlot?: React.ReactNode;
};

export function InputGroup({ className, prefixSlot, suffixSlot, onEnter, ...props }: InputGroupProps) {
  const id = useId();
  return (
    <div className={cn(inputWrapperClass, inputSelfClass, 'flex items-center', prefixSlot && 'pl-0', suffixSlot && 'pr-0', className)}>
      {prefixSlot}
      <input
        id={id}
        className={cn(inputSelfClass, 'flex-1')}
        onKeyDown={e => {
          if (!onEnter) return;
          if (e.code === 'Enter') {
            onEnter(e);
          }
        }}
        {...props}
      />
      {suffixSlot}
    </div>
  );
}
