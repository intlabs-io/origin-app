'use client';

import { OriginButton } from '@/components/atoms/OriginButton';
import Spinner from '@/components/atoms/Spinner';

export const SourceFormBottomRow = ({
  onReset,
  onSubmit,
  submitIsDisabled,
  isSubmitting,
}: {
  isSubmitting: boolean;
  submitIsDisabled: boolean;
  onReset: () => unknown;
  onSubmit: () => unknown;
}) => {
  return (
    <div className="flex justify-between pt-2">
      <OriginButton buttonStyle="primary" transparent onClick={() => onReset()}>
        Reset
      </OriginButton>
      <OriginButton onClick={onSubmit} disabled={submitIsDisabled}>
        Save
        {isSubmitting && (
          <>
            &nbsp;
            <Spinner />
          </>
        )}
      </OriginButton>
    </div>
  );
};
