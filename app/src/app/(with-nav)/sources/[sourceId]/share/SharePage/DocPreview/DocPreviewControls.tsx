'use client';

import { observer } from 'mobx-react-lite';
import { useMemo, useState } from 'react';

import { OriginButton } from '@/components/atoms/OriginButton';
import { OriginInput } from '@/components/atoms/OriginInput';
import debounce from '@/lib/utils/debounce';
import { DocShare } from '@/types/shares/doc';

export const DocPreviewControls = observer(({ share }: { share: DocShare }) => {
  const { previewPage, isLoadingPreview, setPreviewPage, totalPages } = share;

  const [pageInput, setPageInput] = useState<number>(previewPage);

  const debouncedSetPreviewPage = useMemo(
    () => debounce(setPreviewPage, 300),
    [setPreviewPage],
  );

  return (
    <div className="flex space-x-2 justify-end">
      <OriginButton
        disabled={isLoadingPreview || previewPage <= 1}
        onClick={() => {
          const newPreviewPage = previewPage - 1;
          setPreviewPage(newPreviewPage);
          setPageInput(newPreviewPage);
        }}
      >
        Prev
      </OriginButton>
      <OriginInput
        value={`${pageInput}`}
        className="w-20"
        type="number"
        min={1}
        max={totalPages}
        step={1}
        inputMode="numeric"
        onChange={(e) => {
          const raw = e.target.value;
          const parsed = Number.parseInt(raw, 10);
          const safe = Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
          setPageInput(safe);
          debouncedSetPreviewPage(safe);
        }}
      />
      <OriginButton
        disabled={
          isLoadingPreview || (totalPages ? previewPage >= totalPages : false)
        }
        transparent
        onClick={() => {
          const newPreviewPage = previewPage + 1;
          setPreviewPage(newPreviewPage);
          setPageInput(newPreviewPage);
        }}
      >
        Next
      </OriginButton>
    </div>
  );
});
