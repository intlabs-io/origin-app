export type BaseField = {
  name: string;
  onChange: () => void;
  type?: string;
};

export enum FieldClass {
  input,
  select,
}

export type Field = InputField | SelectField;

/* eslint-disable  @typescript-eslint/no-explicit-any */
export type InputField = BaseField & {
  fieldClass?: FieldClass.input;
  validation?: any;
};
/* eslint-enable  @typescript-eslint/no-explicit-any */

export type SelectField = BaseField & {
  fieldClass: FieldClass.select;
  options: { option: string; value: string }[];
  multiple?: boolean;
};
