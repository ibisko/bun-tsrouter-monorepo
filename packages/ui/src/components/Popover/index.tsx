import { cn } from '@/utils/cn';
import { PopoverContent } from './popverContent';
import { usePopover } from './usePopover';
import { Slot } from '@radix-ui/react-slot';

type PopoverProps = {
  className?: string;
  /** 传函数时能拿到打开状态 */
  trigger: React.ReactElement | ((state: { open: boolean }) => React.ReactElement);
  side?: 'bottom' | 'top' | 'right' | 'left';
  align?: 'center' | 'start' | 'end';
  offset?: number;
  /** 箭头 icon */
  showArrow?: boolean;
  children: React.ReactNode;
};

// todo 提供 open, onChange 为非 trigger 情况
export const Popover = ({ className, trigger, side, align, offset, showArrow, children }: PopoverProps) => {
  const { triggerRef, visible, onTrigger, ...props } = usePopover({ side, align, offset });

  return (
    <>
      <Slot ref={triggerRef} onClick={onTrigger}>
        {typeof trigger === 'function' ? trigger({ open: visible }) : trigger}
      </Slot>

      {visible && (
        <PopoverContent
          className={cn(
            'bg-popover/95 backdrop-blur-[2px] text-popover-foreground rounded-md shadow-md p-1',
            // 箭头要探出浮层边缘，有箭头时不能裁剪
            className,
          )}
          showArrow={showArrow}
          {...props}>
          {children}
        </PopoverContent>
      )}
    </>
  );
};
