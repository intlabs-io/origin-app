import React from 'react';
import { FieldError, FieldErrorsImpl, Merge } from 'react-hook-form';

import { cn } from '@/lib/utils/cn';

export const TextArea = React.forwardRef<
  HTMLTextAreaElement,
  {
    label?: string;
    className?: string;
    roundedLeft?: boolean;
    roundedRight?: boolean;
    errorMessage?:
      | string
      | FieldError
      | Merge<FieldError, FieldErrorsImpl<Record<string, unknown>>>
      | undefined;
  } & React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(
  (
    { label, className, roundedLeft, roundedRight, errorMessage, ...rest },
    ref,
  ) => {
    TextArea.displayName = 'TextArea';

    // extract error message from a number of possible formats
    let error: string | undefined = undefined;
    if (typeof errorMessage === 'string') {
      error = errorMessage;
    } else if (typeof errorMessage?.message === 'string') {
      error = errorMessage.message;
    } else if (errorMessage) {
      error = 'An error occurred';
    }

    return (
      <div className={cn('TextArea flex flex-col', className)}>
        {label && (
          <label className="block text-sm font-medium text-neutral">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          className={cn(
            'bg-background px-3 py-2 shadow-sm', // base styles
            'placeholder:italic', // textarea-specific styles
            'border border-neutral-300 p-2 w-full', //border
            roundedLeft && 'rounded-l-md',
            roundedRight && 'rounded-r-md',
            !roundedLeft && !roundedRight && 'rounded-md',
            'focus:border-indigo-500 focus:ring-indigo-500', // focus
            'sm:text-sm', // responsive
          )}
          {...rest}
        />
        {error && <p className="text-danger text-sm">{error}</p>}
      </div>
    );
  },
);

export default TextArea;
