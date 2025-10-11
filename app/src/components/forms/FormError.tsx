import { FieldError, FieldErrors } from 'react-hook-form';

export default function FormError({
  name,
  errors,
}: {
  name: string;
  errors: FieldErrors<Record<string, unknown>>;
}) {
  let error = errors[name];
  const split: string[] = name.split('.');
  if (split.length === 2) {
    error = (errors[split[0]] as Record<string, FieldError>)?.[split[1]];
  }

  if (!error) return <></>;
  return <div className="text-red-500 text-sm">{error?.message}</div>;
}
