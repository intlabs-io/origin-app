import { observer } from 'mobx-react-lite';
import { useState } from 'react';
import { toast } from 'react-toastify';

import {
  OriginSelect,
  OriginSelectItem,
} from '@/components/atoms/OriginSelect';
import { PreviewXlsxSkeleton } from '@/components/atoms/skeleton';
import BoxSkeleton from '@/components/atoms/skeleton/BoxSkeleton';
import getError from '@/lib/utils/getError';
import { XlsxCell, XlsxShare, XlsxSheetMinimal } from '@/types/shares/xlsx';

import { Header } from './Header';
import { Row } from './Row';

const getXlsxSheetMinimalSelectItem = (
  sheet: XlsxSheetMinimal,
): OriginSelectItem<XlsxSheetMinimal> => {
  return {
    id: `${sheet.sheetName} ${sheet.sheetTabColor}`,
    content: (
      <span className="flex items-center">
        {sheet.sheetName}
        {sheet.sheetTabColor && (
          <>
            &nbsp;&nbsp;
            <div
              className={'h-2 w-2 p-2'}
              style={{ background: `#${sheet.sheetTabColor}` }}
            />
          </>
        )}
      </span>
    ),
    value: sheet,
  };
};

export default observer(function Xlsx({ share }: { share: XlsxShare }) {
  const { requestSheetChangeByName, sheetMinimals, activeSheet } = share;

  const [selectedSheetIndex, setSelectedSheetIndex] = useState<number>(0);
  const [isSheetChanging, setIsSheetChanging] = useState<boolean>(false);

  const columnLength = activeSheet
    ? activeSheet.cells.reduce((acc, curr) => {
        return acc.length > curr.length ? acc : curr;
      }, []).length
    : 0;

  if (!sheetMinimals?.[0]) return <PreviewXlsxSkeleton />;

  const selectedSheetMinimal =
    sheetMinimals[selectedSheetIndex] || sheetMinimals[0];

  return (
    <div className="XlsxPreview flex flex-col min-h-[1px]">
      {activeSheet && (
        <OriginSelect<XlsxSheetMinimal>
          className="self-start mb-2"
          items={sheetMinimals?.map(getXlsxSheetMinimalSelectItem)}
          selectedItem={getXlsxSheetMinimalSelectItem(selectedSheetMinimal)}
          setSelectedItem={async (item) => {
            if (!item?.value) return;
            const nextIndex = sheetMinimals.findIndex(
              (s) => s.sheetName === item.value.sheetName,
            );
            if (nextIndex === -1 || nextIndex === selectedSheetIndex) return;
            setIsSheetChanging(true);
            setSelectedSheetIndex(nextIndex);
            try {
              await requestSheetChangeByName(item.value.sheetName);
            } catch (err) {
              toast.error(`Error changing sheet: ${getError(err).message}`);
            } finally {
              setIsSheetChanging(false);
            }
          }}
        />
      )}

      {isSheetChanging ? (
        <BoxSkeleton />
      ) : (
        <div className="relative overflow-x-auto overflow-y-auto">
          <table className="table-auto text-sm border-collapse border">
            {activeSheet?.cells && (
              <thead>
                <Header cols={columnLength || 0} />
              </thead>
            )}
            <tbody>
              {activeSheet?.cells?.map((value: XlsxCell[], index: number) => (
                <Row key={index} index={index} row={value} />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
});
