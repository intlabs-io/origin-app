import { observer } from 'mobx-react-lite';
import JsonView from 'react18-json-view';
import 'react18-json-view/src/style.css';

import BoxSkeleton from '@/components/atoms/skeleton/BoxSkeleton';
import { StructuredShare } from '@/types/shares/structured';

export const JsonPreview = observer(({ share }: { share: StructuredShare }) => {
  const { isLoadingPreview, previewData } = share;
  if (isLoadingPreview) return <BoxSkeleton />;
  if (!previewData) return null;
  return (
    <JsonView
      style={
        {
          color: 'var(--color-neutral)',
          '--json-property': 'var(--color-primary)',
          '--json-index': 'var(--color-dark-primary)',
          '--json-number': 'var(--color-dark-primary)',
          '--json-string': 'var(--color-neutral)',
          '--json-boolean': 'var(--color-success)',
          '--json-null': 'var(--color-danger)',
        } as React.CSSProperties
      }
      enableClipboard={false}
      src={previewData}
    />
  );
});
