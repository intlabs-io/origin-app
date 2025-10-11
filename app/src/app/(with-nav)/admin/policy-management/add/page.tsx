'use client';

import { X } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React from 'react';
import { useForm } from 'react-hook-form';

import { OriginButton } from '@/components/atoms/OriginButton';
import { OriginInput } from '@/components/atoms/OriginInput';
import OriginPanel from '@/components/atoms/OriginPanel';
import { FormState } from '@/lib/utils/fromErrorToFormState';
import { getRoute } from '@/lib/utils/routes';

import { createPolicyFromScrape } from '../actions';
import fetchRobots from './fetchRobots';

export type ValidationFunction = (value: string) => Promise<{
  isValid: boolean;
  message: string;
}>;

export interface FormField {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url';
  required?: boolean;
  defaultValue?: string;
  validation?: {
    required?: string;
    pattern?: {
      value: RegExp;
      message: string;
    };
    minLength?: {
      value: number;
      message: string;
    };
    maxLength?: {
      value: number;
      message: string;
    };
    validate?: (value: string) => string | boolean;
    validationFunction?: ValidationFunction;
  };
}

// Custom hooks for form state management
function useFormState() {
  const [submitMessage, setSubmitMessage] = React.useState<string>('');
  const [submitStatus, setSubmitStatus] =
    React.useState<FormState['status']>('UNSET');

  const clearFormState = () => {
    setSubmitMessage('');
    setSubmitStatus('UNSET');
  };

  const setFormError = (message: string) => {
    setSubmitStatus('ERROR');
    setSubmitMessage(message);
  };

  const setFormSuccess = (message: string) => {
    setSubmitStatus('SUCCESS');
    setSubmitMessage(message);
  };

  return {
    submitMessage,
    submitStatus,
    clearFormState,
    setFormError,
    setFormSuccess,
  };
}

function useFormSubmission(
  action: (data: Record<string, string>) => Promise<FormState>,
  setError: (name: string, error: { type: string; message: string }) => void,
  clearErrors: () => void,
  cancelLink?: string,
  router?: ReturnType<typeof useRouter>,
) {
  const {
    submitMessage,
    submitStatus,
    clearFormState,
    setFormError,
    setFormSuccess,
  } = useFormState();

  const handleSubmit = React.useCallback(
    async (data: Record<string, string>) => {
      try {
        clearErrors();
        clearFormState();

        const result = await action(data);

        if (result.status === 'ERROR') {
          setFormError(result.message);

          // Set field-specific errors
          for (const [fieldName, fieldErrors] of Object.entries(
            result.fieldErrors,
          )) {
            if (fieldErrors && fieldErrors.length > 0) {
              setError(fieldName, {
                type: 'server',
                message: fieldErrors[0],
              });
            }
          }
        } else if (result.status === 'SUCCESS') {
          setFormSuccess(result.message);
          if (cancelLink && router) {
            setTimeout(() => {
              router.push(cancelLink);
            }, 2000);
          }
        }
      } catch (error) {
        setFormError('An unexpected error occurred');
      }
    },
    [
      action,
      setError,
      clearErrors,
      clearFormState,
      setFormError,
      setFormSuccess,
      cancelLink,
      router,
    ],
  );

  return {
    handleSubmit,
    submitMessage,
    submitStatus,
  };
}

// Component for rendering form fields
interface FormFieldsProps {
  fields: FormField[];
  register: ReturnType<typeof useForm>['register'];
  errors: ReturnType<typeof useForm>['formState']['errors'];
  isSubmitting: boolean;
  isLoading: boolean;
  children?: React.ReactNode;
}

function FormFields({
  fields,
  register,
  errors,
  isSubmitting,
  isLoading,
  children,
}: FormFieldsProps) {
  return (
    <div className="grid grid-cols-2 gap-4 mt-4">
      {fields.map((field) => (
        <div key={field.name} className="col-span-1 w-full">
          <OriginInput
            id={field.name}
            type={field.type || 'text'}
            {...register(field.name, {
              required: field.required
                ? field.validation?.required || `${field.label} is required`
                : false,
              pattern: field.validation?.pattern,
              minLength: field.validation?.minLength,
              maxLength: field.validation?.maxLength,
              validate: {
                ...(field.validation?.validate && {
                  custom: field.validation.validate,
                }),
                ...(field.validation?.validationFunction && {
                  async: async (value: string) => {
                    try {
                      const { isValid, message } =
                        await field.validation!.validationFunction!(value);
                      return isValid || message;
                    } catch (error) {
                      return `${field.label} validation error`;
                    }
                  },
                }),
              },
            })}
            disabled={isSubmitting || isLoading}
            label={field.label}
            error={errors[field.name]?.message as string}
            required={field.required}
          />
        </div>
      ))}
      {children}
    </div>
  );
}

// Component for form action buttons
interface FormActionsProps {
  submitButtonText: string;
  isSubmitting: boolean;
  isLoading: boolean;
  cancelLink?: string;
  onCancel?: () => void;
}

function FormActions({
  submitButtonText,
  isSubmitting,
  isLoading,
  cancelLink,
  onCancel,
}: FormActionsProps) {
  const router = useRouter();
  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    } else if (cancelLink) {
      router.push(cancelLink);
    }
  };

  return (
    <div className="flex flex-row items-center justify-end mt-4 py-3 text-right sm:px-6 space-x-2">
      <OriginButton
        type="submit"
        disabled={isSubmitting || isLoading}
        className={`mt-6 btn btn-primary ${
          isSubmitting || isLoading ? 'loading' : ''
        }`}
      >
        {isSubmitting ? 'Submitting...' : submitButtonText}
      </OriginButton>
      {(cancelLink || onCancel) && (
        <OriginButton
          buttonStyle="secondary"
          type="button"
          onClick={handleCancel}
          disabled={isSubmitting || isLoading}
          className="mt-6 btn btn-secondary"
        >
          Cancel
        </OriginButton>
      )}
    </div>
  );
}

// Component for form messages
interface FormMessageProps {
  submitMessage: string;
  submitStatus: FormState['status'];
}

function FormMessage({ submitMessage, submitStatus }: FormMessageProps) {
  if (!submitMessage) return null;

  return (
    <div
      className={`mt-4 p-3 rounded-md ${
        submitStatus === 'SUCCESS'
          ? 'bg-success/5 text-success border border-success'
          : 'bg-danger/5 text-danger border border-danger'
      }`}
    >
      <span className="font-medium">{submitMessage}</span>
    </div>
  );
}

export default function CreatePolicy() {
  const router = useRouter();
  const fields: FormField[] = [
    { label: 'Name', name: 'name', required: true },
    {
      label: 'Source URL',
      name: 'source',
      required: true,
      validation: {
        pattern: {
          value: /^https?:\/\/.+/,
          message: 'Invalid URL',
        },
        validationFunction: async (value) => {
          const crawlInfo = await fetchRobots(value);
          return {
            isValid: crawlInfo.allowed,
            message: crawlInfo.allowed
              ? ''
              : 'This website does not permit scraping (robots.txt)',
          };
        },
      },
    },
  ];

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
    clearErrors,
  } = useForm<Record<string, string>>({
    defaultValues: fields.reduce(
      (acc, field) => {
        acc[field.name] = field.defaultValue || '';
        return acc;
      },
      {} as Record<string, string>,
    ),
  });

  const {
    handleSubmit: onSubmit,
    submitMessage,
    submitStatus,
  } = useFormSubmission(
    createPolicyFromScrape,
    setError,
    clearErrors,
    getRoute('admin-policy-management'),
    router,
  );
  return (
    <OriginPanel>
      <div className="flex justify-end">
        <Link
          href={getRoute('admin-policy-management')}
          className="inline-flex items-center text-neutral-500 hover:text-neutral-900 transition-colors"
          aria-label="Back to Policy Management"
        >
          <X className="w-6 h-6" />
        </Link>
      </div>
      <div className="flex flex-col gap-y-2">
        <h2 className="text-2xl font-bold">Add Policy</h2>
        <p className="text-neutral-500">
          Add a new policy to the system. This can be done by scraping a
          website.
        </p>
      </div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <FormFields
          fields={fields}
          register={register}
          errors={errors}
          isSubmitting={isSubmitting}
          isLoading={false}
        />

        <FormActions
          submitButtonText="Scrape Website and Add Policy"
          isSubmitting={isSubmitting}
          isLoading={false}
          cancelLink={getRoute('admin-policy-management')}
        />

        <FormMessage
          submitMessage={submitMessage}
          submitStatus={submitStatus}
        />
      </form>
    </OriginPanel>
  );
}
