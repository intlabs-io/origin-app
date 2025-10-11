export type Meta = {
  createdAt: string | null;
  createdBy: string | null;
  updatedAt: string | null;
  updatedBy: string | null;
  deletedAt: string | null;
  deletedBy: string | null;
};

export interface IMinimal {
  id: string;
  name: string;
}

export enum Method {
  Post = 'POST',
  Put = 'PUT',
  Delete = 'DELETE',
}

export enum SidePanelEnum {
  SourceActivity = 'Source Activity',
  Details = 'Details',
}

export enum TransformerShow {
  Sensitive = 'Sensitive',
  Rule = 'Rule',
  Import = 'Import',
  Share = 'Share',
}
