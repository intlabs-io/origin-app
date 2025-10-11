import { Popover, PopoverButton, PopoverPanel } from '@headlessui/react';
import { AlertTriangleIcon } from 'lucide-react';

import { cn } from '@/lib/utils/cn';

export const OriginInputErrorPopover = ({
  error,
}: {
  error: string | undefined;
}) => (
  <Popover className={'absolute bottom-2 right-2 flex items-center'}>
    <PopoverButton>
      <AlertTriangleIcon className="w-5 h-5 text-danger" />
    </PopoverButton>
    <PopoverPanel
      anchor="bottom"
      className={cn(
        'flex flex-col', // flex
        'bg-background p-2 overflow-hidden z-10', // basics
        'rounded  border border-danger shadow-lg', // border and shadow
      )}
    >
      <h3 className="text-xs font-medium text-danger">Error</h3>
      <span className="text-xs">{error}</span>
    </PopoverPanel>
  </Popover>
);
