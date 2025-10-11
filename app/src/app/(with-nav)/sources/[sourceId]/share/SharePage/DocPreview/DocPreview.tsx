'use client';

import { observer } from 'mobx-react-lite';

import { DocShare } from '@/types/shares/doc';

import ReactPdfViewer from './ReactPdfViewer';

export default observer(function DocPreview({ share }: { share: DocShare }) {
  const { previewData } = share;

  return previewData ? (
    <ReactPdfViewer blob={previewData} />
  ) : (
    'No preview data.'
  );
});
