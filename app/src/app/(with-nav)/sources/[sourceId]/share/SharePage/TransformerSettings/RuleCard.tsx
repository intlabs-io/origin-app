'use client';

import { Trash2Icon } from 'lucide-react';

import { cn } from '@/lib/utils/cn';

export const RuleCard = ({
  ruleIndex,
  didPressDelete,
  children,
}: {
  ruleIndex: number;
  didPressDelete: () => unknown;
  children: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        'border rounded flex flex-col space-y-2 p-2 ',
        'pt-1', // padding on top is set to only 1 to compensat for padding on the trash button
      )}
    >
      <div className="flex items-center">
        <h2 className="text-lg flex-grow">Rule {ruleIndex + 1}</h2>
        <div
          className="py-1 px-2 rounded-md cursor-pointer text-neutral hover:text-neutral"
          onClick={() => didPressDelete()}
        >
          <Trash2Icon className="currentColor" width={20} height={20} />
        </div>
      </div>
      {children}
    </div>
  );
};
