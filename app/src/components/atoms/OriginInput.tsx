import { Field, Input, Label } from '@headlessui/react';
import { forwardRef } from 'react';

import { cn } from '@/lib/utils/cn';

import { OriginInputErrorPopover } from './OriginInputErrorPopover';

type NativeInputProps = React.ComponentPropsWithoutRef<'input'>;

export interface OriginInputProps extends NativeInputProps {
  label?: string;
  error?: string | { message: string };
  inputClassName?: string;
  inputProps?: Omit<
    React.ComponentPropsWithoutRef<'input'>,
    'value' | 'defaultValue'
  >;
}

export const OriginInput = forwardRef<HTMLInputElement, OriginInputProps>(
  (props, ref) => {
    const {
      value,
      label,
      error,
      className,
      inputClassName,
      defaultValue,
      inputProps: rawInputProps,
      ...rest
    } = props;
    const errorMessage = typeof error === 'string' ? error : error?.message;

    // Extract className from inputProps and create safe props
    const { className: inputPropsClassName, ...safeRawInputProps } =
      rawInputProps || {};

    const safeInputProps = {
      ...safeRawInputProps,
      ...(defaultValue === undefined ? { value } : { defaultValue }),
    };

    return (
      <Field className={cn('OriginInput flex flex-col relative', className)}>
        {label && (
          <Label className="flex text-sm font-medium text-neutral">
            {label}
          </Label>
        )}
        <Input
          {...rest}
          ref={ref}
          // you can't use value param if you want to use react-hook-form - it will error
          // use defaultValue for react-hook-form and value for regular input behaviour
          // you also can't use defaultValue AND value without an error, so I've made that impossible
          {...(defaultValue === undefined ? { value } : { defaultValue })}
          className={cn(
            'px-2 py-2 min-w-[64px]', // flex, size and spacing
            'text-sm bg-background', // basics
            'rounded border', // border
            'focus:outline-2 focus:outline-secondary focus:z-100', // focus
            'disabled:opacity-50 disabled:cursor-not-allowed', // disabled
            error ? 'border-danger' : 'border-neutral-300',
            inputClassName,
            inputPropsClassName,
          )}
          {...safeInputProps}
        />
        {errorMessage && <OriginInputErrorPopover error={errorMessage} />}
      </Field>
    );
  },
);

OriginInput.displayName = 'OriginInput';
