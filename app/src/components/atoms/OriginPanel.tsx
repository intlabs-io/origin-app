import React from 'react';

import { cn } from '@/lib/utils/cn';

export type OriginPanelProps = {
  children: React.ReactNode;
  topBar?: React.ReactNode;
  bottomBar?: React.ReactNode;
  scrollContainerClassName?: string;
  scrollContainerStyle?: React.CSSProperties;
} & React.HTMLAttributes<HTMLDivElement>; // extends all div props

export default function OriginPanel({
  children,
  className,
  style,
  topBar,
  bottomBar,
  scrollContainerClassName,
  scrollContainerStyle,
  ...rest // collect all other div props
}: OriginPanelProps) {
  return (
    <div
      className={cn(
        'Panel flex flex-col rounded bg-background p-4 overflow-hidden',
        className,
      )}
      style={style}
      {...rest} // apply remaining props like id, data-*, onClick, etc.
    >
      {topBar}
      <div
        className={cn(
          'flex flex-col shrink grow min-h-[0px] overflow-auto',
          '-mx-2',
          'px-2',
          scrollContainerClassName,
        )}
        style={scrollContainerStyle}
      >
        {children}
      </div>
      {bottomBar}
    </div>
  );
}
