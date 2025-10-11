import { JSXElementConstructor, ReactElement } from 'react';
import { Controller, RegisterOptions, useFormContext } from 'react-hook-form';

import FormError from './FormError';

export default function FormController<T>({
  name,
  validation,
  render,
  className,
  defaultValue,
}: {
  name: string;
  validation: RegisterOptions;
  render: (
    onChange: (value: T) => void,
    value: T,
  ) => ReactElement<HTMLElement, string | JSXElementConstructor<HTMLElement>>;
  className?: string;
  defaultValue?: T;
}) {
  const {
    control,
    formState: { errors },
  } = useFormContext();
  return (
    <div className={`flex flex-col ${className}`}>
      <Controller
        rules={validation}
        name={name}
        control={control}
        defaultValue={defaultValue}
        render={({ field: { onChange: onChangeRendered, value } }) =>
          render(onChangeRendered, value)
        }
      />
      <FormError name={name} errors={errors} />
    </div>
  );
}
