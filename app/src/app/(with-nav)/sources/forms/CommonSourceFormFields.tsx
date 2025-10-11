import { Path, UseFormRegister } from 'react-hook-form';

import { OriginInput } from '@/components/atoms/OriginInput';

export interface CommonSourceFormData {
  name: string;
  description?: string;
}
export const CommonSourceFormFields = <T extends CommonSourceFormData>({
  register,
}: {
  register: UseFormRegister<T>;
}) => {
  return (
    <>
      <OriginInput
        label="Name"
        {...register('name' as Path<T>, {
          required: 'a name for this source is required',
          maxLength: {
            value: 50,
            message: 'name must be less than 50 characters long',
          },
        })}
      />
      <OriginInput
        label="Description"
        {...register('description' as Path<T>, {
          maxLength: {
            value: 200,
            message: 'description must be less than 200 characters long',
          },
        })}
      />
    </>
  );
};
