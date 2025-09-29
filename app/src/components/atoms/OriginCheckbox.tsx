import { Checkbox, Field, Label } from '@headlessui/react';

import { cn } from '@/lib/utils/cn';

import { OriginInputErrorPopover } from './OriginInputErrorPopover';

export const OriginCheckbox = ({
  className,
  label,
  checked = false,
  onChange,
  error,
}: {
  className?: string;
  label?: string;
  checked?: boolean;
  onChange: (isChecked: boolean) => unknown;
  error?: string | { message: string };
}) => {
  const errorMessage = typeof error === 'string' ? error : error?.message;

  return (
    <Field className="OriginCheckbox flex items-center">
      <Checkbox
        checked={checked}
        onChange={onChange}
        className={cn(
          'relative h-6 w-6',
          'group block rounded border border-neutral-400 bg-background data-[checked]:bg-secondary',
          className,
        )}
      >
        <svg
          className="absolute top-1 right-1 left-1 bottom-1 stroke-foreground opacity-0 group-data-checked:opacity-100"
          viewBox="0 0 14 14"
          fill="none"
        >
          <path
            d="M3 8L6 11L11 3.5"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </Checkbox>
      {label && <Label className="m-2 text-sm">{label}</Label>}
      {errorMessage && <OriginInputErrorPopover error={errorMessage} />}
    </Field>
  );
};
