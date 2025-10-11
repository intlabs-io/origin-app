'use client';

import { observer } from 'mobx-react-lite';
import Papa from 'papaparse';

import { OriginTable } from '@/components/atoms/OriginTable';
import BoxSkeleton from '@/components/atoms/skeleton/BoxSkeleton';
import { StructuredShare } from '@/types/shares/structured';

function numberToLetters(num: number): string {
  let result = '';
  while (num > 0) {
    num--; // shift to 0-based
    result = String.fromCharCode((num % 26) + 65) + result;
    num = Math.floor(num / 26);
  }
  return result;
}

export const CsvPreview = observer(({ share }: { share: StructuredShare }) => {
  if (share.isLoadingPreview) return <BoxSkeleton />;
  if (typeof share.previewData !== 'string')
    return 'share.previewData must be a string';

  const parsed = Papa.parse<Record<string, unknown>>(share.previewData, {
    header: true,
    skipEmptyLines: 'greedy',
  });

  const fields = parsed.meta.fields ?? [];

  const rows = (parsed.data as Record<string, unknown>[]).map(
    (row, rowIndex) => (
      <tr key={`csv-table-row-${rowIndex}`}>
        <td>
          <span className="font-bold">{rowIndex + 1}</span>
        </td>
        {fields.map((field, columnIndex) => (
          <td key={`csv-table-row-${rowIndex}-col-${columnIndex}`}>
            {row?.[field] as React.ReactNode}
          </td>
        ))}
      </tr>
    ),
  );

  const headers = [
    { id: 'Row' },
    ...fields.map((headerCellContent, columnIndex) => {
      const letterCode = numberToLetters(columnIndex + 1);
      return {
        id: letterCode,
        element: <span className="p-1">{headerCellContent}</span>,
      };
    }),
  ];

  return (
    <OriginTable
      isLoading={share.isLoadingPreview}
      headers={headers}
      rows={rows}
    />
  );
});
