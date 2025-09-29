import { RegisterOptions } from 'react-hook-form';

import { cn } from '@/lib/utils/cn';

import { OriginSelect, OriginSelectItem } from '../atoms/OriginSelect';
import FormController from './FormController';

interface SelectFieldWithFormControlProps<T> {
  name: string;
  validation?: RegisterOptions;
  label?: string;
  items: OriginSelectItem<T>[];
  className?: string;
  placeholder?: string;
  defaultValue?: T;
}
// This component operates with react-hook-form state
export default function SelectWithFormControl<T>({
  name,
  validation,
  label,
  items = [],
  className,
  placeholder = 'Select',
  defaultValue,
}: SelectFieldWithFormControlProps<T>) {
  return (
    <FormController
      className={cn('SelectWithFormControl', className)}
      validation={validation || {}}
      name={name}
      defaultValue={defaultValue}
      render={(onChangeRendered, value) => {
        const selectedItem = items.find((field) => field.value === value);
        return (
          <OriginSelect<T>
            label={label}
            name={name}
            placeholder={placeholder}
            items={items}
            selectedItem={selectedItem}
            setSelectedItem={(item) => {
              if (!item) return;
              onChangeRendered(item.value);
            }}
          />
        );
      }}
    />
  );
}
