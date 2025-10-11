'use client';

import { useRef } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

import { cn } from '@/lib/utils/cn';
import { useBoundingClientRect } from '@/lib/utils/useBoundingClientRect';

// pdf.worker.min.mjs must be copied into public folder
// original source can be found at pdfjs-dist/build/pdf.worker.min.js
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString();

export default function ReactPdfViewer({ blob }: { blob: Blob }) {
  // disabling exhaustive deps here. This is an inherently hacky workaround
  // for the flickering PDF. Some concessions must be made.
  // if we include activeDocument in the deps, we'll be triggering this
  // useEffect every time the timeout fires (every 300ms), which we don't want.

  const containerRef = useRef<HTMLDivElement>(null);

  const containerRect = useBoundingClientRect(containerRef);

  const containerWidth = containerRect?.width || 0;

  return (
    <div
      className="flex flex-col flex-grow flex-shrink min-w-[250px] overflow-y-auto"
      style={{ scrollbarGutter: 'stable' }}
      ref={containerRef}
    >
      <Document
        className={cn('flex-shrink-0 overflow-hidden')}
        file={blob}
        loading={<span></span>}
      >
        <Page loading={<></>} pageNumber={1} width={containerWidth} />
      </Document>
    </div>
  );
}
