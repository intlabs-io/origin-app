'use client';

import { FileUpIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';

import OriginPanel from '@/components/atoms/OriginPanel';
import { useGraphqlSdk, useGraphqlUser } from '@/lib/graphql/hooks';
import { SourceFragment } from '@/lib/graphql/sdk';
import { cn } from '@/lib/utils/cn';
import { getSourceTypeFromMimeType } from '@/lib/utils/getSourceTypeFromMimeType';
import { getRoute } from '@/lib/utils/routes';
import { StorageType } from '@/types';

import {
  CommonSourceFormData,
  CommonSourceFormFields,
} from '../CommonSourceFormFields';
import { SourceFormBottomRow } from '../SourceFormBottomRow';
import { FileInput } from './FileInput';
import { uploadFileToS3 } from './uploadFileToS3';

export const FileSourceForm = ({ source }: { source?: SourceFragment }) => {
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CommonSourceFormData>({
    defaultValues: {
      name: source?.name,
      description: source?.description || undefined,
    },
  });

  const [isBeingDraggedOver, setIsBeingDraggedOver] = useState<boolean>(false);

  const { user } = useGraphqlUser();
  const router = useRouter();

  const graphqlSdk = useGraphqlSdk();

  const [uploadedFile, setUploadedFile] = useState<File | undefined>();

  useEffect(() => {
    if (uploadedFile) {
      // attempt to strip off file type
      const name = uploadedFile.name.replace(/\.[^./]+$/, ''); // removes last dot-extension
      setValue('name', name);
    }
  }, [uploadedFile, setValue]);

  const onSubmit = handleSubmit(async (formData) => {
    if (!graphqlSdk) {
      toast.error(
        `Failed to ${
          source ? 'update' : 'add'
        } source. Graphql SDK was not available.`,
      );
      return;
    }
    if (!user) {
      toast.error(
        `Failed to ${source ? 'update' : 'add'} source. No user available.`,
      );
    }

    if (uploadedFile) {
      // inserting or editing wtih a file
      try {
        // Upload file to s3 first
        const uploadInfo = await uploadFileToS3(uploadedFile);
        const type = getSourceTypeFromMimeType(uploadedFile.type);

        if (!type) {
          throw new Error(`Unsupported file type: ${uploadedFile.type}`);
        }

        await graphqlSdk.UpsertSource({
          object: {
            id: source?.id,
            name: formData.name,
            description: formData.description,
            storage_type: StorageType.FILE,
            owner_id: user.id,
            type,
            storage_connection_info: uploadInfo,
            size: uploadedFile.size,
          },
        });
        toast.success(`Successfully ${source ? 'updated' : 'added'} source.`);
        router.push(getRoute('source-list'));
      } catch (error) {
        toast.error(`Failed to ${source ? 'update' : 'add'} source. ${error}`);
      }
    } else if (source) {
      // editing existing source with no file
      try {
        await graphqlSdk.UpsertSource({
          object: {
            id: source.id,
            name: formData.name,
            description: formData.description,
            storage_type: source.storage_type,
            owner_id: source.owner.id,
            type: source.type,
            storage_connection_info: source.storage_connection_info,
            size: source.size,
          },
        });
        toast.success(`Successfully ${source ? 'updated' : 'added'} source.`);
        router.push(getRoute('source-list'));
      } catch (error) {
        toast.error(`Failed to ${source ? 'update' : 'add'} source. ${error}`);
      }
    }
  });

  const handleDragEnterAndDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsBeingDraggedOver(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsBeingDraggedOver(false);
  };

  const handleDrop = (ev: React.DragEvent<HTMLDivElement>) => {
    ev.preventDefault();
    setIsBeingDraggedOver(false);

    let file: File | null | undefined;
    if (ev.dataTransfer.items) {
      // Use DataTransferItemList interface to access the file(s)
      const item = ev.dataTransfer.items[0];
      if (item.kind === 'file') {
        file = item.getAsFile();
      }
    } else {
      // fallback for browsers without DataTransferItemList
      file = ev.dataTransfer.files[0];
    }

    if (file) {
      const sourceType = getSourceTypeFromMimeType(file.type);
      if (sourceType) {
        setUploadedFile(file);
      } else {
        toast.error(`Unsupported file type: ${file.type}`);
      }
    }
  };

  return (
    <OriginPanel
      className="relative"
      topBar={
        <span className="text-lg">
          {source ? 'Edit' : 'Add New'} Source - File
        </span>
      }
      bottomBar={
        <SourceFormBottomRow
          onReset={() => {
            reset();
            setUploadedFile(undefined);
          }}
          onSubmit={onSubmit}
          isSubmitting={isSubmitting}
          submitIsDisabled={
            isSubmitting ||
            Object.keys(errors).length > 0 ||
            (!uploadedFile && !source)
          }
        />
      }
      onDrop={handleDrop}
      onDragOver={handleDragEnterAndDragOver}
      onDragEnter={handleDragEnterAndDragOver}
      onDragLeave={handleDragLeave}
    >
      <p className="text-xs text-neutral mb-2">
        Use this form to add a new Source based on an uploaded file. Tip: You
        can drag and drop a file onto this panel if you prefer.
      </p>

      <form onSubmit={onSubmit} className="flex flex-col gap-2 py-2">
        <CommonSourceFormFields register={register} />
      </form>
      <div className="flex items-center gap-x-2">
        <FileInput didUploadFile={setUploadedFile} />
        <span className="flex text-neutral items center gap-2">
          {uploadedFile ? (
            <>
              <FileUpIcon className="w-6 h-6" /> {uploadedFile.name}
            </>
          ) : (
            'No file selected. Please choose a file.'
          )}
        </span>
      </div>
      <div
        className={cn(
          'absolute top-0 left-0 bottom-0 right-0 z-10',
          'transition-opacity opacity-0 pointer-events-none',
          isBeingDraggedOver && 'opacity-[0.9] pointer-events-auto',
          'bg-secondary flex items-center justify-center',
        )}
      >
        <span className="text-xl text-neutral-100">Drop Files Here</span>
      </div>
    </OriginPanel>
  );
};
