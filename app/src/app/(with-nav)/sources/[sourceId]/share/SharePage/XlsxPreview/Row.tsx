import { CSSProperties } from 'react';

import getError from '@/lib/utils/getError';
import { logger } from '@/lib/utils/logger';
import { XlsxCell } from '@/types/shares/xlsx';

export const Row = ({ row, index }: { row: XlsxCell[]; index: number }) => {
  return (
    <tr>
      <td className="relative text-center px-4 sticky left-0 bg-gray-100">
        {/*
         * Ethan: borders are pretty broken with border-collapse on tables.
         * They have a tendency to double-stack causing random thick borders in between cells.
         * This is a bit of a hack that fixes the issue.
         */}
        <div className="absolute top-0 right-[-1px] bottom-0 left-0 border-b border-l border-r" />
        {index + 1}
      </td>
      {row.map((cell, index) => {
        let style: CSSProperties = {};
        try {
          if (!cell.style) {
            return (
              <td
                className="w-auto px-4 py-2 border-l border-r border-b"
                key={index}
              >
                <span>{cell.value}</span>
              </td>
            );
          }
          const { Border, Fill, Font, Alignment } = cell.style;

          style = {
            color: Font?.Color ? `#${Font.Color}` : '',
            fontFamily: Font?.Family,
            fontWeight: Font?.Bold ? 'bold' : '',
            fontStyle: Font?.Italic ? 'italic' : '',
            fontSize: Font?.Size && Font.Size !== 0 ? `${Font.Size}px` : '',
            textDecoration: Font?.Strike ? 'line-through' : '',
            backgroundColor: Fill?.Color ? `#${Fill.Color[0]}` : '',
            textAlign: Alignment?.Horizontal ? Alignment.Horizontal : undefined,
            padding: '',
            borderLeft: '',
            borderRight: '',
            borderTop: '',
            borderBottom: '',
          };
          Border?.map(
            (border: {
              Type: string;
              Style: string | number;
              Color: string;
            }) => {
              switch (border.Type) {
                case 'left':
                  style.borderLeft = `${border.Style}px solid #${border.Color}`;
                  break;
                case 'right':
                  style.borderRight = `${border.Style}px solid #${border.Color}`;
                  break;
                case 'top':
                  style.borderTop = `${border.Style}px solid #${border.Color}`;
                  break;
                case 'bottom':
                  style.borderBottom = `${border.Style}px solid #${border.Color}`;
                  break;
                default:
                  break;
              }
            },
          );
        } catch (e) {
          logger.error(getError(e).message);
        }

        return (
          <td
            className={`w-auto px-4 py-2 border-l border-r border-b`}
            style={style}
            key={index}
          >
            <span>{cell.value}</span>
          </td>
        );
      })}
    </tr>
  );
};
