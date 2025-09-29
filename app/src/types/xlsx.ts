import { CSSProperties } from 'react';

export interface IXlsxSheetMinimal {
  sheetName: string;
  sheetTabColor?: string;
}

export interface IXlsxSheet extends IXlsxSheetMinimal {
  cells: IXlsxCell[][];
}

export interface IXlsxCellStyle {
  Border?: {
    Type: string;
    Color: string;
    Style: string | number;
  }[];
  Fill?: {
    Color?: string[];
  };
  Font?: {
    Color?: string;
    Family?: string;
    Bold?: boolean;
    Italic?: boolean;
    Size?: number;
    Strike?: boolean;
  };
  Alignment?: {
    Horizontal?: CSSProperties['textAlign'];
  };
}

export interface IXlsxCell {
  value: string;
  style?: IXlsxCellStyle;
}
