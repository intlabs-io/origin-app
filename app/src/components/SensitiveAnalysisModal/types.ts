export type GeneratedRule = {
  entity: string;
  rankHex: string;
  path: string | undefined;
  sheetName: string | undefined;
  ranges: string[] | undefined;
  reference: string;
  text: string | undefined;
};

export type PolicySelected = {
  name: string;
  uuid: string;
};

export type UnstructuredConfig = {
  autoEntity: boolean;
  autoParagraph: boolean;
  autoExclude: boolean;
};
