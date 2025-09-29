'use client';

import { toast } from 'react-toastify';

import { getStylesForButtonType } from '@/components/atoms/OriginButton';
import { cn } from '@/lib/utils/cn';
import { getSourceTypeFromMimeType } from '@/lib/utils/getSourceTypeFromMimeType';

export const FileInput = ({
  didUploadFile,
}: {
  didUploadFile: (file: File) => unknown;
}) => {
  const handleChange = (ev: React.ChangeEvent<HTMLInputElement>) => {
    const file = ev.target?.files?.[0];
    if (file) {
      const sourceType = getSourceTypeFromMimeType(file.type);
      if (sourceType) {
        didUploadFile(file);
      } else {
        toast.error('Unsupported file type.');
      }
    }
  };
  return (
    <label
      htmlFor="FileSourceForm:file-upload"
      className={cn(getStylesForButtonType('primary'), 'self-start my-2')}
    >
      Upload File
      <input
        id="FileSourceForm:file-upload"
        type="file"
        className="hidden"
        onChange={handleChange}
      ></input>
    </label>
  );
};
