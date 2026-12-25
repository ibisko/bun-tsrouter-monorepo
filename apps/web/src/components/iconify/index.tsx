import { Button, Popover } from '@packages/ui';
import { LineMdIconify2StaticTwotone } from '@packages/icons';
import { IconifyPopoverContent } from './IconifyPopoverContent';

type IconifyProps = {
  className?: string;
};
export const Iconify = ({ className }: IconifyProps) => {
  return (
    <Popover
      className="w-80 h-135 p-2 border rounded-xl shadow-xl backdrop-blur-md"
      trigger={({ open }) => (
        <Button className={className} variant={open ? 'default' : 'ghost'} size="icon-sm">
          <LineMdIconify2StaticTwotone className="size-5" />
        </Button>
      )}
      side="right"
      align="start">
      <IconifyPopoverContent className="overflow-auto" />
    </Popover>
  );
};
