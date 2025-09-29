'use client';

import React, { RefObject, useRef } from 'react';
import { useFormStatus } from 'react-dom';
import { toast } from 'react-toastify';

import { OriginButton } from '@/components/atoms/OriginButton';

import { createPolicyFromImport } from '../actions';

export default function ImportDocumentButton() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  // Import file button takes the file input ref as a prop
  // and triggers the file input click event when clicked
  function ImportFileButton({
    fileInput,
  }: {
    fileInput: RefObject<HTMLInputElement>;
  }) {
    const { pending } = useFormStatus();
    return (
      <OriginButton
        className="btn btn-primary"
        isLoading={pending}
        type="button"
        onClick={() => fileInput?.current?.click()}
      >
        {pending ? 'Importing Document' : 'Import Document'}
      </OriginButton>
    );
  }

  // When a file is selected, form is submitted.
  // Inputs have their parent form as an accessible property.
  function onInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file size (10MB limit to match server config)
    const maxSize = 100 * 1024 * 1024; // 100MB in bytes
    if (file.size > maxSize) {
      toast.error(
        'File size exceeds 100MB limit. Please choose a smaller file.',
      );
      return;
    }

    // Validate file type
    if (file.type !== 'application/pdf') {
      toast.error('Only PDF files are supported.');
      return;
    }

    if (e.target.form && e.target.files && e.target.files.length > 0) {
      e.target.form.requestSubmit();
    }
  }

  return (
    <div>
      <form
        action={async (formData: FormData) => {
          try {
            const result = await createPolicyFromImport(formData);

            if (result?.status === 'SUCCESS') {
              toast.success(
                result.message || 'Document imported successfully!',
              );
              // Reset the file input
              if (fileInputRef.current) {
                fileInputRef.current.value = '';
              }
            } else if (result?.status === 'ERROR') {
              toast.error(
                result.message ||
                  'Failed to import document. Please try again.',
              );
            }
          } catch (err) {
            console.error('Error importing document:', err);
            toast.error('An unexpected error occurred. Please try again.');
          }
        }}
      >
        <ImportFileButton
          fileInput={fileInputRef as RefObject<HTMLInputElement>}
        />
        <input
          type="file"
          name="file"
          accept=".pdf"
          multiple={false}
          ref={fileInputRef}
          hidden
          onChange={onInputChange}
        />
      </form>
    </div>
  );
}
