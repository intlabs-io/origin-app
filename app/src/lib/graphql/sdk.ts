import {
  GraphQLResolveInfo,
  GraphQLScalarType,
  GraphQLScalarTypeConfig,
} from 'graphql';
import { DocumentNode } from 'graphql';
import gql from 'graphql-tag';

export type JsonObject = { [key: string]: JsonValue | undefined };
export type JsonValue =
  | string
  | number
  | boolean
  | null
  | JsonValue[]
  | JsonObject;

export function isPlainObject(
  value: unknown,
): value is Record<string, unknown> {
  if (typeof value !== 'object' || value === null) return false;
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

export function isJsonObject(value: unknown): value is JsonObject {
  return isPlainObject(value) && Object.values(value).every(isJsonValue);
}

export function isJsonValue(value: unknown): value is JsonValue {
  if (typeof value === 'number') return Number.isFinite(value);
  if (
    typeof value === 'string' ||
    typeof value === 'boolean' ||
    value === null
  ) {
    return true;
  }
  if (Array.isArray(value)) {
    return value.every(isJsonValue);
  }
  if (isPlainObject(value)) {
    return Object.values(value).every(isJsonValue);
  }
  return false;
}
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = {
  [K in keyof T]: T[K];
};
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & {
  [SubKey in K]?: Maybe<T[SubKey]>;
};
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & {
  [SubKey in K]: Maybe<T[SubKey]>;
};
export type MakeEmpty<
  T extends { [key: string]: unknown },
  K extends keyof T,
> = { [_ in K]?: never };
export type Incremental<T> =
  | T
  | {
      [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never;
    };
export type RequireFields<T, K extends keyof T> = Omit<T, K> & {
  [P in K]-?: NonNullable<T[P]>;
};
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string };
  String: { input: string; output: string };
  Boolean: { input: boolean; output: boolean };
  Int: { input: number; output: number };
  Float: { input: number; output: number };
  bigint: { input: any; output: any };
  jsonb: { input: JsonValue; output: JsonValue };
  timestamptz: { input: string; output: string };
  uuid: { input: string; output: string };
};

/** Boolean expression to compare columns of type "Int". All fields are combined with logical 'AND'. */
export type Int_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['Int']['input']>;
  _gt?: InputMaybe<Scalars['Int']['input']>;
  _gte?: InputMaybe<Scalars['Int']['input']>;
  _in?: InputMaybe<Array<Scalars['Int']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['Int']['input']>;
  _lte?: InputMaybe<Scalars['Int']['input']>;
  _neq?: InputMaybe<Scalars['Int']['input']>;
  _nin?: InputMaybe<Array<Scalars['Int']['input']>>;
};

/** Boolean expression to compare columns of type "String". All fields are combined with logical 'AND'. */
export type String_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['String']['input']>;
  _gt?: InputMaybe<Scalars['String']['input']>;
  _gte?: InputMaybe<Scalars['String']['input']>;
  /** does the column match the given case-insensitive pattern */
  _ilike?: InputMaybe<Scalars['String']['input']>;
  _in?: InputMaybe<Array<Scalars['String']['input']>>;
  /** does the column match the given POSIX regular expression, case insensitive */
  _iregex?: InputMaybe<Scalars['String']['input']>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  /** does the column match the given pattern */
  _like?: InputMaybe<Scalars['String']['input']>;
  _lt?: InputMaybe<Scalars['String']['input']>;
  _lte?: InputMaybe<Scalars['String']['input']>;
  _neq?: InputMaybe<Scalars['String']['input']>;
  /** does the column NOT match the given case-insensitive pattern */
  _nilike?: InputMaybe<Scalars['String']['input']>;
  _nin?: InputMaybe<Array<Scalars['String']['input']>>;
  /** does the column NOT match the given POSIX regular expression, case insensitive */
  _niregex?: InputMaybe<Scalars['String']['input']>;
  /** does the column NOT match the given pattern */
  _nlike?: InputMaybe<Scalars['String']['input']>;
  /** does the column NOT match the given POSIX regular expression, case sensitive */
  _nregex?: InputMaybe<Scalars['String']['input']>;
  /** does the column NOT match the given SQL regular expression */
  _nsimilar?: InputMaybe<Scalars['String']['input']>;
  /** does the column match the given POSIX regular expression, case sensitive */
  _regex?: InputMaybe<Scalars['String']['input']>;
  /** does the column match the given SQL regular expression */
  _similar?: InputMaybe<Scalars['String']['input']>;
};

/** Boolean expression to compare columns of type "bigint". All fields are combined with logical 'AND'. */
export type Bigint_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['bigint']['input']>;
  _gt?: InputMaybe<Scalars['bigint']['input']>;
  _gte?: InputMaybe<Scalars['bigint']['input']>;
  _in?: InputMaybe<Array<Scalars['bigint']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['bigint']['input']>;
  _lte?: InputMaybe<Scalars['bigint']['input']>;
  _neq?: InputMaybe<Scalars['bigint']['input']>;
  _nin?: InputMaybe<Array<Scalars['bigint']['input']>>;
};

/** ordering argument of a cursor */
export enum Cursor_Ordering {
  /** ascending ordering of the cursor */
  Asc = 'ASC',
  /** descending ordering of the cursor */
  Desc = 'DESC',
}

/** Boolean expression to compare columns of type "jsonb". All fields are combined with logical 'AND'. */
export type Jsonb_Array_Comparison_Exp = {
  /** is the array contained in the given array value */
  _contained_in?: InputMaybe<Array<Scalars['jsonb']['input']>>;
  /** does the array contain the given value */
  _contains?: InputMaybe<Array<Scalars['jsonb']['input']>>;
  _eq?: InputMaybe<Array<Scalars['jsonb']['input']>>;
  _gt?: InputMaybe<Array<Scalars['jsonb']['input']>>;
  _gte?: InputMaybe<Array<Scalars['jsonb']['input']>>;
  _in?: InputMaybe<Array<Array<Scalars['jsonb']['input']>>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Array<Scalars['jsonb']['input']>>;
  _lte?: InputMaybe<Array<Scalars['jsonb']['input']>>;
  _neq?: InputMaybe<Array<Scalars['jsonb']['input']>>;
  _nin?: InputMaybe<Array<Array<Scalars['jsonb']['input']>>>;
};

export type Jsonb_Cast_Exp = {
  String?: InputMaybe<String_Comparison_Exp>;
};

/** Boolean expression to compare columns of type "jsonb". All fields are combined with logical 'AND'. */
export type Jsonb_Comparison_Exp = {
  _cast?: InputMaybe<Jsonb_Cast_Exp>;
  /** is the column contained in the given json value */
  _contained_in?: InputMaybe<Scalars['jsonb']['input']>;
  /** does the column contain the given json value at the top level */
  _contains?: InputMaybe<Scalars['jsonb']['input']>;
  _eq?: InputMaybe<Scalars['jsonb']['input']>;
  _gt?: InputMaybe<Scalars['jsonb']['input']>;
  _gte?: InputMaybe<Scalars['jsonb']['input']>;
  /** does the string exist as a top-level key in the column */
  _has_key?: InputMaybe<Scalars['String']['input']>;
  /** do all of these strings exist as top-level keys in the column */
  _has_keys_all?: InputMaybe<Array<Scalars['String']['input']>>;
  /** do any of these strings exist as top-level keys in the column */
  _has_keys_any?: InputMaybe<Array<Scalars['String']['input']>>;
  _in?: InputMaybe<Array<Scalars['jsonb']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['jsonb']['input']>;
  _lte?: InputMaybe<Scalars['jsonb']['input']>;
  _neq?: InputMaybe<Scalars['jsonb']['input']>;
  _nin?: InputMaybe<Array<Scalars['jsonb']['input']>>;
};

/** mutation root */
export type Mutation_Root = {
  __typename?: 'mutation_root';
  /** delete data from the table: "origin.credential" */
  delete_origin_credential?: Maybe<Origin_Credential_Mutation_Response>;
  /** delete single row from the table: "origin.credential" */
  delete_origin_credential_by_pk?: Maybe<Origin_Credential>;
  /** delete data from the table: "origin.group" */
  delete_origin_group?: Maybe<Origin_Group_Mutation_Response>;
  /** delete data from the table: "origin.group__share" */
  delete_origin_group__share?: Maybe<Origin_Group__Share_Mutation_Response>;
  /** delete single row from the table: "origin.group__share" */
  delete_origin_group__share_by_pk?: Maybe<Origin_Group__Share>;
  /** delete single row from the table: "origin.group" */
  delete_origin_group_by_pk?: Maybe<Origin_Group>;
  /** delete data from the table: "origin.organization" */
  delete_origin_organization?: Maybe<Origin_Organization_Mutation_Response>;
  /** delete single row from the table: "origin.organization" */
  delete_origin_organization_by_pk?: Maybe<Origin_Organization>;
  /** delete data from the table: "origin.policy" */
  delete_origin_policy?: Maybe<Origin_Policy_Mutation_Response>;
  /** delete single row from the table: "origin.policy" */
  delete_origin_policy_by_pk?: Maybe<Origin_Policy>;
  /** delete data from the table: "origin.role" */
  delete_origin_role?: Maybe<Origin_Role_Mutation_Response>;
  /** delete single row from the table: "origin.role" */
  delete_origin_role_by_pk?: Maybe<Origin_Role>;
  /** delete data from the table: "origin.share" */
  delete_origin_share?: Maybe<Origin_Share_Mutation_Response>;
  /** delete single row from the table: "origin.share" */
  delete_origin_share_by_pk?: Maybe<Origin_Share>;
  /** delete data from the table: "origin.snapshot" */
  delete_origin_snapshot?: Maybe<Origin_Snapshot_Mutation_Response>;
  /** delete single row from the table: "origin.snapshot" */
  delete_origin_snapshot_by_pk?: Maybe<Origin_Snapshot>;
  /** delete data from the table: "origin.source" */
  delete_origin_source?: Maybe<Origin_Source_Mutation_Response>;
  /** delete single row from the table: "origin.source" */
  delete_origin_source_by_pk?: Maybe<Origin_Source>;
  /** delete data from the table: "origin.user" */
  delete_origin_user?: Maybe<Origin_User_Mutation_Response>;
  /** delete data from the table: "origin.user__group" */
  delete_origin_user__group?: Maybe<Origin_User__Group_Mutation_Response>;
  /** delete single row from the table: "origin.user__group" */
  delete_origin_user__group_by_pk?: Maybe<Origin_User__Group>;
  /** delete data from the table: "origin.user__organization" */
  delete_origin_user__organization?: Maybe<Origin_User__Organization_Mutation_Response>;
  /** delete single row from the table: "origin.user__organization" */
  delete_origin_user__organization_by_pk?: Maybe<Origin_User__Organization>;
  /** delete data from the table: "origin.user__role" */
  delete_origin_user__role?: Maybe<Origin_User__Role_Mutation_Response>;
  /** delete single row from the table: "origin.user__role" */
  delete_origin_user__role_by_pk?: Maybe<Origin_User__Role>;
  /** delete data from the table: "origin.user__share" */
  delete_origin_user__share?: Maybe<Origin_User__Share_Mutation_Response>;
  /** delete single row from the table: "origin.user__share" */
  delete_origin_user__share_by_pk?: Maybe<Origin_User__Share>;
  /** delete single row from the table: "origin.user" */
  delete_origin_user_by_pk?: Maybe<Origin_User>;
  /** insert data into the table: "origin.credential" */
  insert_origin_credential?: Maybe<Origin_Credential_Mutation_Response>;
  /** insert a single row into the table: "origin.credential" */
  insert_origin_credential_one?: Maybe<Origin_Credential>;
  /** insert data into the table: "origin.group" */
  insert_origin_group?: Maybe<Origin_Group_Mutation_Response>;
  /** insert data into the table: "origin.group__share" */
  insert_origin_group__share?: Maybe<Origin_Group__Share_Mutation_Response>;
  /** insert a single row into the table: "origin.group__share" */
  insert_origin_group__share_one?: Maybe<Origin_Group__Share>;
  /** insert a single row into the table: "origin.group" */
  insert_origin_group_one?: Maybe<Origin_Group>;
  /** insert data into the table: "origin.organization" */
  insert_origin_organization?: Maybe<Origin_Organization_Mutation_Response>;
  /** insert a single row into the table: "origin.organization" */
  insert_origin_organization_one?: Maybe<Origin_Organization>;
  /** insert data into the table: "origin.policy" */
  insert_origin_policy?: Maybe<Origin_Policy_Mutation_Response>;
  /** insert a single row into the table: "origin.policy" */
  insert_origin_policy_one?: Maybe<Origin_Policy>;
  /** insert data into the table: "origin.role" */
  insert_origin_role?: Maybe<Origin_Role_Mutation_Response>;
  /** insert a single row into the table: "origin.role" */
  insert_origin_role_one?: Maybe<Origin_Role>;
  /** insert data into the table: "origin.share" */
  insert_origin_share?: Maybe<Origin_Share_Mutation_Response>;
  /** insert a single row into the table: "origin.share" */
  insert_origin_share_one?: Maybe<Origin_Share>;
  /** insert data into the table: "origin.snapshot" */
  insert_origin_snapshot?: Maybe<Origin_Snapshot_Mutation_Response>;
  /** insert a single row into the table: "origin.snapshot" */
  insert_origin_snapshot_one?: Maybe<Origin_Snapshot>;
  /** insert data into the table: "origin.source" */
  insert_origin_source?: Maybe<Origin_Source_Mutation_Response>;
  /** insert a single row into the table: "origin.source" */
  insert_origin_source_one?: Maybe<Origin_Source>;
  /** insert data into the table: "origin.user" */
  insert_origin_user?: Maybe<Origin_User_Mutation_Response>;
  /** insert data into the table: "origin.user__group" */
  insert_origin_user__group?: Maybe<Origin_User__Group_Mutation_Response>;
  /** insert a single row into the table: "origin.user__group" */
  insert_origin_user__group_one?: Maybe<Origin_User__Group>;
  /** insert data into the table: "origin.user__organization" */
  insert_origin_user__organization?: Maybe<Origin_User__Organization_Mutation_Response>;
  /** insert a single row into the table: "origin.user__organization" */
  insert_origin_user__organization_one?: Maybe<Origin_User__Organization>;
  /** insert data into the table: "origin.user__role" */
  insert_origin_user__role?: Maybe<Origin_User__Role_Mutation_Response>;
  /** insert a single row into the table: "origin.user__role" */
  insert_origin_user__role_one?: Maybe<Origin_User__Role>;
  /** insert data into the table: "origin.user__share" */
  insert_origin_user__share?: Maybe<Origin_User__Share_Mutation_Response>;
  /** insert a single row into the table: "origin.user__share" */
  insert_origin_user__share_one?: Maybe<Origin_User__Share>;
  /** insert a single row into the table: "origin.user" */
  insert_origin_user_one?: Maybe<Origin_User>;
  /** update data of the table: "origin.credential" */
  update_origin_credential?: Maybe<Origin_Credential_Mutation_Response>;
  /** update single row of the table: "origin.credential" */
  update_origin_credential_by_pk?: Maybe<Origin_Credential>;
  /** update multiples rows of table: "origin.credential" */
  update_origin_credential_many?: Maybe<
    Array<Maybe<Origin_Credential_Mutation_Response>>
  >;
  /** update data of the table: "origin.group" */
  update_origin_group?: Maybe<Origin_Group_Mutation_Response>;
  /** update data of the table: "origin.group__share" */
  update_origin_group__share?: Maybe<Origin_Group__Share_Mutation_Response>;
  /** update single row of the table: "origin.group__share" */
  update_origin_group__share_by_pk?: Maybe<Origin_Group__Share>;
  /** update multiples rows of table: "origin.group__share" */
  update_origin_group__share_many?: Maybe<
    Array<Maybe<Origin_Group__Share_Mutation_Response>>
  >;
  /** update single row of the table: "origin.group" */
  update_origin_group_by_pk?: Maybe<Origin_Group>;
  /** update multiples rows of table: "origin.group" */
  update_origin_group_many?: Maybe<
    Array<Maybe<Origin_Group_Mutation_Response>>
  >;
  /** update data of the table: "origin.organization" */
  update_origin_organization?: Maybe<Origin_Organization_Mutation_Response>;
  /** update single row of the table: "origin.organization" */
  update_origin_organization_by_pk?: Maybe<Origin_Organization>;
  /** update multiples rows of table: "origin.organization" */
  update_origin_organization_many?: Maybe<
    Array<Maybe<Origin_Organization_Mutation_Response>>
  >;
  /** update data of the table: "origin.policy" */
  update_origin_policy?: Maybe<Origin_Policy_Mutation_Response>;
  /** update single row of the table: "origin.policy" */
  update_origin_policy_by_pk?: Maybe<Origin_Policy>;
  /** update multiples rows of table: "origin.policy" */
  update_origin_policy_many?: Maybe<
    Array<Maybe<Origin_Policy_Mutation_Response>>
  >;
  /** update data of the table: "origin.role" */
  update_origin_role?: Maybe<Origin_Role_Mutation_Response>;
  /** update single row of the table: "origin.role" */
  update_origin_role_by_pk?: Maybe<Origin_Role>;
  /** update multiples rows of table: "origin.role" */
  update_origin_role_many?: Maybe<Array<Maybe<Origin_Role_Mutation_Response>>>;
  /** update data of the table: "origin.share" */
  update_origin_share?: Maybe<Origin_Share_Mutation_Response>;
  /** update single row of the table: "origin.share" */
  update_origin_share_by_pk?: Maybe<Origin_Share>;
  /** update multiples rows of table: "origin.share" */
  update_origin_share_many?: Maybe<
    Array<Maybe<Origin_Share_Mutation_Response>>
  >;
  /** update data of the table: "origin.snapshot" */
  update_origin_snapshot?: Maybe<Origin_Snapshot_Mutation_Response>;
  /** update single row of the table: "origin.snapshot" */
  update_origin_snapshot_by_pk?: Maybe<Origin_Snapshot>;
  /** update multiples rows of table: "origin.snapshot" */
  update_origin_snapshot_many?: Maybe<
    Array<Maybe<Origin_Snapshot_Mutation_Response>>
  >;
  /** update data of the table: "origin.source" */
  update_origin_source?: Maybe<Origin_Source_Mutation_Response>;
  /** update single row of the table: "origin.source" */
  update_origin_source_by_pk?: Maybe<Origin_Source>;
  /** update multiples rows of table: "origin.source" */
  update_origin_source_many?: Maybe<
    Array<Maybe<Origin_Source_Mutation_Response>>
  >;
  /** update data of the table: "origin.user" */
  update_origin_user?: Maybe<Origin_User_Mutation_Response>;
  /** update data of the table: "origin.user__group" */
  update_origin_user__group?: Maybe<Origin_User__Group_Mutation_Response>;
  /** update single row of the table: "origin.user__group" */
  update_origin_user__group_by_pk?: Maybe<Origin_User__Group>;
  /** update multiples rows of table: "origin.user__group" */
  update_origin_user__group_many?: Maybe<
    Array<Maybe<Origin_User__Group_Mutation_Response>>
  >;
  /** update data of the table: "origin.user__organization" */
  update_origin_user__organization?: Maybe<Origin_User__Organization_Mutation_Response>;
  /** update single row of the table: "origin.user__organization" */
  update_origin_user__organization_by_pk?: Maybe<Origin_User__Organization>;
  /** update multiples rows of table: "origin.user__organization" */
  update_origin_user__organization_many?: Maybe<
    Array<Maybe<Origin_User__Organization_Mutation_Response>>
  >;
  /** update data of the table: "origin.user__role" */
  update_origin_user__role?: Maybe<Origin_User__Role_Mutation_Response>;
  /** update single row of the table: "origin.user__role" */
  update_origin_user__role_by_pk?: Maybe<Origin_User__Role>;
  /** update multiples rows of table: "origin.user__role" */
  update_origin_user__role_many?: Maybe<
    Array<Maybe<Origin_User__Role_Mutation_Response>>
  >;
  /** update data of the table: "origin.user__share" */
  update_origin_user__share?: Maybe<Origin_User__Share_Mutation_Response>;
  /** update single row of the table: "origin.user__share" */
  update_origin_user__share_by_pk?: Maybe<Origin_User__Share>;
  /** update multiples rows of table: "origin.user__share" */
  update_origin_user__share_many?: Maybe<
    Array<Maybe<Origin_User__Share_Mutation_Response>>
  >;
  /** update single row of the table: "origin.user" */
  update_origin_user_by_pk?: Maybe<Origin_User>;
  /** update multiples rows of table: "origin.user" */
  update_origin_user_many?: Maybe<Array<Maybe<Origin_User_Mutation_Response>>>;
};

/** mutation root */
export type Mutation_RootDelete_Origin_CredentialArgs = {
  where: Origin_Credential_Bool_Exp;
};

/** mutation root */
export type Mutation_RootDelete_Origin_Credential_By_PkArgs = {
  id: Scalars['uuid']['input'];
};

/** mutation root */
export type Mutation_RootDelete_Origin_GroupArgs = {
  where: Origin_Group_Bool_Exp;
};

/** mutation root */
export type Mutation_RootDelete_Origin_Group__ShareArgs = {
  where: Origin_Group__Share_Bool_Exp;
};

/** mutation root */
export type Mutation_RootDelete_Origin_Group__Share_By_PkArgs = {
  id: Scalars['uuid']['input'];
};

/** mutation root */
export type Mutation_RootDelete_Origin_Group_By_PkArgs = {
  id: Scalars['uuid']['input'];
};

/** mutation root */
export type Mutation_RootDelete_Origin_OrganizationArgs = {
  where: Origin_Organization_Bool_Exp;
};

/** mutation root */
export type Mutation_RootDelete_Origin_Organization_By_PkArgs = {
  id: Scalars['uuid']['input'];
};

/** mutation root */
export type Mutation_RootDelete_Origin_PolicyArgs = {
  where: Origin_Policy_Bool_Exp;
};

/** mutation root */
export type Mutation_RootDelete_Origin_Policy_By_PkArgs = {
  id: Scalars['uuid']['input'];
};

/** mutation root */
export type Mutation_RootDelete_Origin_RoleArgs = {
  where: Origin_Role_Bool_Exp;
};

/** mutation root */
export type Mutation_RootDelete_Origin_Role_By_PkArgs = {
  id: Scalars['uuid']['input'];
};

/** mutation root */
export type Mutation_RootDelete_Origin_ShareArgs = {
  where: Origin_Share_Bool_Exp;
};

/** mutation root */
export type Mutation_RootDelete_Origin_Share_By_PkArgs = {
  id: Scalars['uuid']['input'];
};

/** mutation root */
export type Mutation_RootDelete_Origin_SnapshotArgs = {
  where: Origin_Snapshot_Bool_Exp;
};

/** mutation root */
export type Mutation_RootDelete_Origin_Snapshot_By_PkArgs = {
  id: Scalars['uuid']['input'];
};

/** mutation root */
export type Mutation_RootDelete_Origin_SourceArgs = {
  where: Origin_Source_Bool_Exp;
};

/** mutation root */
export type Mutation_RootDelete_Origin_Source_By_PkArgs = {
  id: Scalars['uuid']['input'];
};

/** mutation root */
export type Mutation_RootDelete_Origin_UserArgs = {
  where: Origin_User_Bool_Exp;
};

/** mutation root */
export type Mutation_RootDelete_Origin_User__GroupArgs = {
  where: Origin_User__Group_Bool_Exp;
};

/** mutation root */
export type Mutation_RootDelete_Origin_User__Group_By_PkArgs = {
  id: Scalars['uuid']['input'];
};

/** mutation root */
export type Mutation_RootDelete_Origin_User__OrganizationArgs = {
  where: Origin_User__Organization_Bool_Exp;
};

/** mutation root */
export type Mutation_RootDelete_Origin_User__Organization_By_PkArgs = {
  id: Scalars['uuid']['input'];
};

/** mutation root */
export type Mutation_RootDelete_Origin_User__RoleArgs = {
  where: Origin_User__Role_Bool_Exp;
};

/** mutation root */
export type Mutation_RootDelete_Origin_User__Role_By_PkArgs = {
  id: Scalars['uuid']['input'];
};

/** mutation root */
export type Mutation_RootDelete_Origin_User__ShareArgs = {
  where: Origin_User__Share_Bool_Exp;
};

/** mutation root */
export type Mutation_RootDelete_Origin_User__Share_By_PkArgs = {
  id: Scalars['uuid']['input'];
};

/** mutation root */
export type Mutation_RootDelete_Origin_User_By_PkArgs = {
  id: Scalars['uuid']['input'];
};

/** mutation root */
export type Mutation_RootInsert_Origin_CredentialArgs = {
  objects: Array<Origin_Credential_Insert_Input>;
  on_conflict?: InputMaybe<Origin_Credential_On_Conflict>;
};

/** mutation root */
export type Mutation_RootInsert_Origin_Credential_OneArgs = {
  object: Origin_Credential_Insert_Input;
  on_conflict?: InputMaybe<Origin_Credential_On_Conflict>;
};

/** mutation root */
export type Mutation_RootInsert_Origin_GroupArgs = {
  objects: Array<Origin_Group_Insert_Input>;
  on_conflict?: InputMaybe<Origin_Group_On_Conflict>;
};

/** mutation root */
export type Mutation_RootInsert_Origin_Group__ShareArgs = {
  objects: Array<Origin_Group__Share_Insert_Input>;
  on_conflict?: InputMaybe<Origin_Group__Share_On_Conflict>;
};

/** mutation root */
export type Mutation_RootInsert_Origin_Group__Share_OneArgs = {
  object: Origin_Group__Share_Insert_Input;
  on_conflict?: InputMaybe<Origin_Group__Share_On_Conflict>;
};

/** mutation root */
export type Mutation_RootInsert_Origin_Group_OneArgs = {
  object: Origin_Group_Insert_Input;
  on_conflict?: InputMaybe<Origin_Group_On_Conflict>;
};

/** mutation root */
export type Mutation_RootInsert_Origin_OrganizationArgs = {
  objects: Array<Origin_Organization_Insert_Input>;
  on_conflict?: InputMaybe<Origin_Organization_On_Conflict>;
};

/** mutation root */
export type Mutation_RootInsert_Origin_Organization_OneArgs = {
  object: Origin_Organization_Insert_Input;
  on_conflict?: InputMaybe<Origin_Organization_On_Conflict>;
};

/** mutation root */
export type Mutation_RootInsert_Origin_PolicyArgs = {
  objects: Array<Origin_Policy_Insert_Input>;
  on_conflict?: InputMaybe<Origin_Policy_On_Conflict>;
};

/** mutation root */
export type Mutation_RootInsert_Origin_Policy_OneArgs = {
  object: Origin_Policy_Insert_Input;
  on_conflict?: InputMaybe<Origin_Policy_On_Conflict>;
};

/** mutation root */
export type Mutation_RootInsert_Origin_RoleArgs = {
  objects: Array<Origin_Role_Insert_Input>;
  on_conflict?: InputMaybe<Origin_Role_On_Conflict>;
};

/** mutation root */
export type Mutation_RootInsert_Origin_Role_OneArgs = {
  object: Origin_Role_Insert_Input;
  on_conflict?: InputMaybe<Origin_Role_On_Conflict>;
};

/** mutation root */
export type Mutation_RootInsert_Origin_ShareArgs = {
  objects: Array<Origin_Share_Insert_Input>;
  on_conflict?: InputMaybe<Origin_Share_On_Conflict>;
};

/** mutation root */
export type Mutation_RootInsert_Origin_Share_OneArgs = {
  object: Origin_Share_Insert_Input;
  on_conflict?: InputMaybe<Origin_Share_On_Conflict>;
};

/** mutation root */
export type Mutation_RootInsert_Origin_SnapshotArgs = {
  objects: Array<Origin_Snapshot_Insert_Input>;
  on_conflict?: InputMaybe<Origin_Snapshot_On_Conflict>;
};

/** mutation root */
export type Mutation_RootInsert_Origin_Snapshot_OneArgs = {
  object: Origin_Snapshot_Insert_Input;
  on_conflict?: InputMaybe<Origin_Snapshot_On_Conflict>;
};

/** mutation root */
export type Mutation_RootInsert_Origin_SourceArgs = {
  objects: Array<Origin_Source_Insert_Input>;
  on_conflict?: InputMaybe<Origin_Source_On_Conflict>;
};

/** mutation root */
export type Mutation_RootInsert_Origin_Source_OneArgs = {
  object: Origin_Source_Insert_Input;
  on_conflict?: InputMaybe<Origin_Source_On_Conflict>;
};

/** mutation root */
export type Mutation_RootInsert_Origin_UserArgs = {
  objects: Array<Origin_User_Insert_Input>;
  on_conflict?: InputMaybe<Origin_User_On_Conflict>;
};

/** mutation root */
export type Mutation_RootInsert_Origin_User__GroupArgs = {
  objects: Array<Origin_User__Group_Insert_Input>;
  on_conflict?: InputMaybe<Origin_User__Group_On_Conflict>;
};

/** mutation root */
export type Mutation_RootInsert_Origin_User__Group_OneArgs = {
  object: Origin_User__Group_Insert_Input;
  on_conflict?: InputMaybe<Origin_User__Group_On_Conflict>;
};

/** mutation root */
export type Mutation_RootInsert_Origin_User__OrganizationArgs = {
  objects: Array<Origin_User__Organization_Insert_Input>;
  on_conflict?: InputMaybe<Origin_User__Organization_On_Conflict>;
};

/** mutation root */
export type Mutation_RootInsert_Origin_User__Organization_OneArgs = {
  object: Origin_User__Organization_Insert_Input;
  on_conflict?: InputMaybe<Origin_User__Organization_On_Conflict>;
};

/** mutation root */
export type Mutation_RootInsert_Origin_User__RoleArgs = {
  objects: Array<Origin_User__Role_Insert_Input>;
  on_conflict?: InputMaybe<Origin_User__Role_On_Conflict>;
};

/** mutation root */
export type Mutation_RootInsert_Origin_User__Role_OneArgs = {
  object: Origin_User__Role_Insert_Input;
  on_conflict?: InputMaybe<Origin_User__Role_On_Conflict>;
};

/** mutation root */
export type Mutation_RootInsert_Origin_User__ShareArgs = {
  objects: Array<Origin_User__Share_Insert_Input>;
  on_conflict?: InputMaybe<Origin_User__Share_On_Conflict>;
};

/** mutation root */
export type Mutation_RootInsert_Origin_User__Share_OneArgs = {
  object: Origin_User__Share_Insert_Input;
  on_conflict?: InputMaybe<Origin_User__Share_On_Conflict>;
};

/** mutation root */
export type Mutation_RootInsert_Origin_User_OneArgs = {
  object: Origin_User_Insert_Input;
  on_conflict?: InputMaybe<Origin_User_On_Conflict>;
};

/** mutation root */
export type Mutation_RootUpdate_Origin_CredentialArgs = {
  _append?: InputMaybe<Origin_Credential_Append_Input>;
  _delete_at_path?: InputMaybe<Origin_Credential_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Origin_Credential_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Origin_Credential_Delete_Key_Input>;
  _prepend?: InputMaybe<Origin_Credential_Prepend_Input>;
  _set?: InputMaybe<Origin_Credential_Set_Input>;
  where: Origin_Credential_Bool_Exp;
};

/** mutation root */
export type Mutation_RootUpdate_Origin_Credential_By_PkArgs = {
  _append?: InputMaybe<Origin_Credential_Append_Input>;
  _delete_at_path?: InputMaybe<Origin_Credential_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Origin_Credential_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Origin_Credential_Delete_Key_Input>;
  _prepend?: InputMaybe<Origin_Credential_Prepend_Input>;
  _set?: InputMaybe<Origin_Credential_Set_Input>;
  pk_columns: Origin_Credential_Pk_Columns_Input;
};

/** mutation root */
export type Mutation_RootUpdate_Origin_Credential_ManyArgs = {
  updates: Array<Origin_Credential_Updates>;
};

/** mutation root */
export type Mutation_RootUpdate_Origin_GroupArgs = {
  _set?: InputMaybe<Origin_Group_Set_Input>;
  where: Origin_Group_Bool_Exp;
};

/** mutation root */
export type Mutation_RootUpdate_Origin_Group__ShareArgs = {
  _set?: InputMaybe<Origin_Group__Share_Set_Input>;
  where: Origin_Group__Share_Bool_Exp;
};

/** mutation root */
export type Mutation_RootUpdate_Origin_Group__Share_By_PkArgs = {
  _set?: InputMaybe<Origin_Group__Share_Set_Input>;
  pk_columns: Origin_Group__Share_Pk_Columns_Input;
};

/** mutation root */
export type Mutation_RootUpdate_Origin_Group__Share_ManyArgs = {
  updates: Array<Origin_Group__Share_Updates>;
};

/** mutation root */
export type Mutation_RootUpdate_Origin_Group_By_PkArgs = {
  _set?: InputMaybe<Origin_Group_Set_Input>;
  pk_columns: Origin_Group_Pk_Columns_Input;
};

/** mutation root */
export type Mutation_RootUpdate_Origin_Group_ManyArgs = {
  updates: Array<Origin_Group_Updates>;
};

/** mutation root */
export type Mutation_RootUpdate_Origin_OrganizationArgs = {
  _set?: InputMaybe<Origin_Organization_Set_Input>;
  where: Origin_Organization_Bool_Exp;
};

/** mutation root */
export type Mutation_RootUpdate_Origin_Organization_By_PkArgs = {
  _set?: InputMaybe<Origin_Organization_Set_Input>;
  pk_columns: Origin_Organization_Pk_Columns_Input;
};

/** mutation root */
export type Mutation_RootUpdate_Origin_Organization_ManyArgs = {
  updates: Array<Origin_Organization_Updates>;
};

/** mutation root */
export type Mutation_RootUpdate_Origin_PolicyArgs = {
  _append?: InputMaybe<Origin_Policy_Append_Input>;
  _delete_at_path?: InputMaybe<Origin_Policy_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Origin_Policy_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Origin_Policy_Delete_Key_Input>;
  _prepend?: InputMaybe<Origin_Policy_Prepend_Input>;
  _set?: InputMaybe<Origin_Policy_Set_Input>;
  where: Origin_Policy_Bool_Exp;
};

/** mutation root */
export type Mutation_RootUpdate_Origin_Policy_By_PkArgs = {
  _append?: InputMaybe<Origin_Policy_Append_Input>;
  _delete_at_path?: InputMaybe<Origin_Policy_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Origin_Policy_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Origin_Policy_Delete_Key_Input>;
  _prepend?: InputMaybe<Origin_Policy_Prepend_Input>;
  _set?: InputMaybe<Origin_Policy_Set_Input>;
  pk_columns: Origin_Policy_Pk_Columns_Input;
};

/** mutation root */
export type Mutation_RootUpdate_Origin_Policy_ManyArgs = {
  updates: Array<Origin_Policy_Updates>;
};

/** mutation root */
export type Mutation_RootUpdate_Origin_RoleArgs = {
  _set?: InputMaybe<Origin_Role_Set_Input>;
  where: Origin_Role_Bool_Exp;
};

/** mutation root */
export type Mutation_RootUpdate_Origin_Role_By_PkArgs = {
  _set?: InputMaybe<Origin_Role_Set_Input>;
  pk_columns: Origin_Role_Pk_Columns_Input;
};

/** mutation root */
export type Mutation_RootUpdate_Origin_Role_ManyArgs = {
  updates: Array<Origin_Role_Updates>;
};

/** mutation root */
export type Mutation_RootUpdate_Origin_ShareArgs = {
  _append?: InputMaybe<Origin_Share_Append_Input>;
  _delete_at_path?: InputMaybe<Origin_Share_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Origin_Share_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Origin_Share_Delete_Key_Input>;
  _inc?: InputMaybe<Origin_Share_Inc_Input>;
  _prepend?: InputMaybe<Origin_Share_Prepend_Input>;
  _set?: InputMaybe<Origin_Share_Set_Input>;
  where: Origin_Share_Bool_Exp;
};

/** mutation root */
export type Mutation_RootUpdate_Origin_Share_By_PkArgs = {
  _append?: InputMaybe<Origin_Share_Append_Input>;
  _delete_at_path?: InputMaybe<Origin_Share_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Origin_Share_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Origin_Share_Delete_Key_Input>;
  _inc?: InputMaybe<Origin_Share_Inc_Input>;
  _prepend?: InputMaybe<Origin_Share_Prepend_Input>;
  _set?: InputMaybe<Origin_Share_Set_Input>;
  pk_columns: Origin_Share_Pk_Columns_Input;
};

/** mutation root */
export type Mutation_RootUpdate_Origin_Share_ManyArgs = {
  updates: Array<Origin_Share_Updates>;
};

/** mutation root */
export type Mutation_RootUpdate_Origin_SnapshotArgs = {
  _append?: InputMaybe<Origin_Snapshot_Append_Input>;
  _delete_at_path?: InputMaybe<Origin_Snapshot_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Origin_Snapshot_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Origin_Snapshot_Delete_Key_Input>;
  _prepend?: InputMaybe<Origin_Snapshot_Prepend_Input>;
  _set?: InputMaybe<Origin_Snapshot_Set_Input>;
  where: Origin_Snapshot_Bool_Exp;
};

/** mutation root */
export type Mutation_RootUpdate_Origin_Snapshot_By_PkArgs = {
  _append?: InputMaybe<Origin_Snapshot_Append_Input>;
  _delete_at_path?: InputMaybe<Origin_Snapshot_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Origin_Snapshot_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Origin_Snapshot_Delete_Key_Input>;
  _prepend?: InputMaybe<Origin_Snapshot_Prepend_Input>;
  _set?: InputMaybe<Origin_Snapshot_Set_Input>;
  pk_columns: Origin_Snapshot_Pk_Columns_Input;
};

/** mutation root */
export type Mutation_RootUpdate_Origin_Snapshot_ManyArgs = {
  updates: Array<Origin_Snapshot_Updates>;
};

/** mutation root */
export type Mutation_RootUpdate_Origin_SourceArgs = {
  _append?: InputMaybe<Origin_Source_Append_Input>;
  _delete_at_path?: InputMaybe<Origin_Source_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Origin_Source_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Origin_Source_Delete_Key_Input>;
  _inc?: InputMaybe<Origin_Source_Inc_Input>;
  _prepend?: InputMaybe<Origin_Source_Prepend_Input>;
  _set?: InputMaybe<Origin_Source_Set_Input>;
  where: Origin_Source_Bool_Exp;
};

/** mutation root */
export type Mutation_RootUpdate_Origin_Source_By_PkArgs = {
  _append?: InputMaybe<Origin_Source_Append_Input>;
  _delete_at_path?: InputMaybe<Origin_Source_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Origin_Source_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Origin_Source_Delete_Key_Input>;
  _inc?: InputMaybe<Origin_Source_Inc_Input>;
  _prepend?: InputMaybe<Origin_Source_Prepend_Input>;
  _set?: InputMaybe<Origin_Source_Set_Input>;
  pk_columns: Origin_Source_Pk_Columns_Input;
};

/** mutation root */
export type Mutation_RootUpdate_Origin_Source_ManyArgs = {
  updates: Array<Origin_Source_Updates>;
};

/** mutation root */
export type Mutation_RootUpdate_Origin_UserArgs = {
  _set?: InputMaybe<Origin_User_Set_Input>;
  where: Origin_User_Bool_Exp;
};

/** mutation root */
export type Mutation_RootUpdate_Origin_User__GroupArgs = {
  _set?: InputMaybe<Origin_User__Group_Set_Input>;
  where: Origin_User__Group_Bool_Exp;
};

/** mutation root */
export type Mutation_RootUpdate_Origin_User__Group_By_PkArgs = {
  _set?: InputMaybe<Origin_User__Group_Set_Input>;
  pk_columns: Origin_User__Group_Pk_Columns_Input;
};

/** mutation root */
export type Mutation_RootUpdate_Origin_User__Group_ManyArgs = {
  updates: Array<Origin_User__Group_Updates>;
};

/** mutation root */
export type Mutation_RootUpdate_Origin_User__OrganizationArgs = {
  _set?: InputMaybe<Origin_User__Organization_Set_Input>;
  where: Origin_User__Organization_Bool_Exp;
};

/** mutation root */
export type Mutation_RootUpdate_Origin_User__Organization_By_PkArgs = {
  _set?: InputMaybe<Origin_User__Organization_Set_Input>;
  pk_columns: Origin_User__Organization_Pk_Columns_Input;
};

/** mutation root */
export type Mutation_RootUpdate_Origin_User__Organization_ManyArgs = {
  updates: Array<Origin_User__Organization_Updates>;
};

/** mutation root */
export type Mutation_RootUpdate_Origin_User__RoleArgs = {
  _set?: InputMaybe<Origin_User__Role_Set_Input>;
  where: Origin_User__Role_Bool_Exp;
};

/** mutation root */
export type Mutation_RootUpdate_Origin_User__Role_By_PkArgs = {
  _set?: InputMaybe<Origin_User__Role_Set_Input>;
  pk_columns: Origin_User__Role_Pk_Columns_Input;
};

/** mutation root */
export type Mutation_RootUpdate_Origin_User__Role_ManyArgs = {
  updates: Array<Origin_User__Role_Updates>;
};

/** mutation root */
export type Mutation_RootUpdate_Origin_User__ShareArgs = {
  _set?: InputMaybe<Origin_User__Share_Set_Input>;
  where: Origin_User__Share_Bool_Exp;
};

/** mutation root */
export type Mutation_RootUpdate_Origin_User__Share_By_PkArgs = {
  _set?: InputMaybe<Origin_User__Share_Set_Input>;
  pk_columns: Origin_User__Share_Pk_Columns_Input;
};

/** mutation root */
export type Mutation_RootUpdate_Origin_User__Share_ManyArgs = {
  updates: Array<Origin_User__Share_Updates>;
};

/** mutation root */
export type Mutation_RootUpdate_Origin_User_By_PkArgs = {
  _set?: InputMaybe<Origin_User_Set_Input>;
  pk_columns: Origin_User_Pk_Columns_Input;
};

/** mutation root */
export type Mutation_RootUpdate_Origin_User_ManyArgs = {
  updates: Array<Origin_User_Updates>;
};

/** column ordering options */
export enum Order_By {
  /** in ascending order, nulls last */
  Asc = 'asc',
  /** in ascending order, nulls first */
  AscNullsFirst = 'asc_nulls_first',
  /** in ascending order, nulls last */
  AscNullsLast = 'asc_nulls_last',
  /** in descending order, nulls first */
  Desc = 'desc',
  /** in descending order, nulls first */
  DescNullsFirst = 'desc_nulls_first',
  /** in descending order, nulls last */
  DescNullsLast = 'desc_nulls_last',
}

/** columns and relationships of "origin.credential" */
export type Origin_Credential = {
  __typename?: 'origin_credential';
  created_at: Scalars['timestamptz']['output'];
  description?: Maybe<Scalars['String']['output']>;
  id: Scalars['uuid']['output'];
  name: Scalars['String']['output'];
  /** An object relationship */
  organization: Origin_Organization;
  organization_id: Scalars['uuid']['output'];
  /** An object relationship */
  owner: Origin_User;
  owner_id: Scalars['uuid']['output'];
  resources?: Maybe<Scalars['jsonb']['output']>;
  secrets?: Maybe<Scalars['jsonb']['output']>;
  /** An array relationship */
  sources: Array<Origin_Source>;
  /** An aggregate relationship */
  sources_aggregate: Origin_Source_Aggregate;
  type: Scalars['String']['output'];
  updated_at: Scalars['timestamptz']['output'];
};

/** columns and relationships of "origin.credential" */
export type Origin_CredentialResourcesArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};

/** columns and relationships of "origin.credential" */
export type Origin_CredentialSecretsArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};

/** columns and relationships of "origin.credential" */
export type Origin_CredentialSourcesArgs = {
  distinct_on?: InputMaybe<Array<Origin_Source_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Source_Order_By>>;
  where?: InputMaybe<Origin_Source_Bool_Exp>;
};

/** columns and relationships of "origin.credential" */
export type Origin_CredentialSources_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Origin_Source_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Source_Order_By>>;
  where?: InputMaybe<Origin_Source_Bool_Exp>;
};

/** aggregated selection of "origin.credential" */
export type Origin_Credential_Aggregate = {
  __typename?: 'origin_credential_aggregate';
  aggregate?: Maybe<Origin_Credential_Aggregate_Fields>;
  nodes: Array<Origin_Credential>;
};

/** aggregate fields of "origin.credential" */
export type Origin_Credential_Aggregate_Fields = {
  __typename?: 'origin_credential_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Origin_Credential_Max_Fields>;
  min?: Maybe<Origin_Credential_Min_Fields>;
};

/** aggregate fields of "origin.credential" */
export type Origin_Credential_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Origin_Credential_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** append existing jsonb value of filtered columns with new jsonb value */
export type Origin_Credential_Append_Input = {
  resources?: InputMaybe<Scalars['jsonb']['input']>;
  secrets?: InputMaybe<Scalars['jsonb']['input']>;
};

/** Boolean expression to filter rows from the table "origin.credential". All fields are combined with a logical 'AND'. */
export type Origin_Credential_Bool_Exp = {
  _and?: InputMaybe<Array<Origin_Credential_Bool_Exp>>;
  _not?: InputMaybe<Origin_Credential_Bool_Exp>;
  _or?: InputMaybe<Array<Origin_Credential_Bool_Exp>>;
  created_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  description?: InputMaybe<String_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  name?: InputMaybe<String_Comparison_Exp>;
  organization?: InputMaybe<Origin_Organization_Bool_Exp>;
  organization_id?: InputMaybe<Uuid_Comparison_Exp>;
  owner?: InputMaybe<Origin_User_Bool_Exp>;
  owner_id?: InputMaybe<Uuid_Comparison_Exp>;
  resources?: InputMaybe<Jsonb_Comparison_Exp>;
  secrets?: InputMaybe<Jsonb_Comparison_Exp>;
  sources?: InputMaybe<Origin_Source_Bool_Exp>;
  sources_aggregate?: InputMaybe<Origin_Source_Aggregate_Bool_Exp>;
  type?: InputMaybe<String_Comparison_Exp>;
  updated_at?: InputMaybe<Timestamptz_Comparison_Exp>;
};

/** unique or primary key constraints on table "origin.credential" */
export enum Origin_Credential_Constraint {
  /** unique or primary key constraint on columns "id" */
  CredentialPkey = 'credential_pkey',
}

/** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
export type Origin_Credential_Delete_At_Path_Input = {
  resources?: InputMaybe<Array<Scalars['String']['input']>>;
  secrets?: InputMaybe<Array<Scalars['String']['input']>>;
};

/** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
export type Origin_Credential_Delete_Elem_Input = {
  resources?: InputMaybe<Scalars['Int']['input']>;
  secrets?: InputMaybe<Scalars['Int']['input']>;
};

/** delete key/value pair or string element. key/value pairs are matched based on their key value */
export type Origin_Credential_Delete_Key_Input = {
  resources?: InputMaybe<Scalars['String']['input']>;
  secrets?: InputMaybe<Scalars['String']['input']>;
};

/** input type for inserting data into table "origin.credential" */
export type Origin_Credential_Insert_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  organization?: InputMaybe<Origin_Organization_Obj_Rel_Insert_Input>;
  organization_id?: InputMaybe<Scalars['uuid']['input']>;
  owner?: InputMaybe<Origin_User_Obj_Rel_Insert_Input>;
  owner_id?: InputMaybe<Scalars['uuid']['input']>;
  resources?: InputMaybe<Scalars['jsonb']['input']>;
  secrets?: InputMaybe<Scalars['jsonb']['input']>;
  sources?: InputMaybe<Origin_Source_Arr_Rel_Insert_Input>;
  type?: InputMaybe<Scalars['String']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate max on columns */
export type Origin_Credential_Max_Fields = {
  __typename?: 'origin_credential_max_fields';
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  organization_id?: Maybe<Scalars['uuid']['output']>;
  owner_id?: Maybe<Scalars['uuid']['output']>;
  type?: Maybe<Scalars['String']['output']>;
  updated_at?: Maybe<Scalars['timestamptz']['output']>;
};

/** aggregate min on columns */
export type Origin_Credential_Min_Fields = {
  __typename?: 'origin_credential_min_fields';
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  organization_id?: Maybe<Scalars['uuid']['output']>;
  owner_id?: Maybe<Scalars['uuid']['output']>;
  type?: Maybe<Scalars['String']['output']>;
  updated_at?: Maybe<Scalars['timestamptz']['output']>;
};

/** response of any mutation on the table "origin.credential" */
export type Origin_Credential_Mutation_Response = {
  __typename?: 'origin_credential_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Origin_Credential>;
};

/** input type for inserting object relation for remote table "origin.credential" */
export type Origin_Credential_Obj_Rel_Insert_Input = {
  data: Origin_Credential_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<Origin_Credential_On_Conflict>;
};

/** on_conflict condition type for table "origin.credential" */
export type Origin_Credential_On_Conflict = {
  constraint: Origin_Credential_Constraint;
  update_columns?: Array<Origin_Credential_Update_Column>;
  where?: InputMaybe<Origin_Credential_Bool_Exp>;
};

/** Ordering options when selecting data from "origin.credential". */
export type Origin_Credential_Order_By = {
  created_at?: InputMaybe<Order_By>;
  description?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  organization?: InputMaybe<Origin_Organization_Order_By>;
  organization_id?: InputMaybe<Order_By>;
  owner?: InputMaybe<Origin_User_Order_By>;
  owner_id?: InputMaybe<Order_By>;
  resources?: InputMaybe<Order_By>;
  secrets?: InputMaybe<Order_By>;
  sources_aggregate?: InputMaybe<Origin_Source_Aggregate_Order_By>;
  type?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
};

/** primary key columns input for table: origin.credential */
export type Origin_Credential_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** prepend existing jsonb value of filtered columns with new jsonb value */
export type Origin_Credential_Prepend_Input = {
  resources?: InputMaybe<Scalars['jsonb']['input']>;
  secrets?: InputMaybe<Scalars['jsonb']['input']>;
};

/** select columns of table "origin.credential" */
export enum Origin_Credential_Select_Column {
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  Description = 'description',
  /** column name */
  Id = 'id',
  /** column name */
  Name = 'name',
  /** column name */
  OrganizationId = 'organization_id',
  /** column name */
  OwnerId = 'owner_id',
  /** column name */
  Resources = 'resources',
  /** column name */
  Secrets = 'secrets',
  /** column name */
  Type = 'type',
  /** column name */
  UpdatedAt = 'updated_at',
}

/** input type for updating data in table "origin.credential" */
export type Origin_Credential_Set_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  organization_id?: InputMaybe<Scalars['uuid']['input']>;
  owner_id?: InputMaybe<Scalars['uuid']['input']>;
  resources?: InputMaybe<Scalars['jsonb']['input']>;
  secrets?: InputMaybe<Scalars['jsonb']['input']>;
  type?: InputMaybe<Scalars['String']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** Streaming cursor of the table "origin_credential" */
export type Origin_Credential_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Origin_Credential_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Origin_Credential_Stream_Cursor_Value_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  organization_id?: InputMaybe<Scalars['uuid']['input']>;
  owner_id?: InputMaybe<Scalars['uuid']['input']>;
  resources?: InputMaybe<Scalars['jsonb']['input']>;
  secrets?: InputMaybe<Scalars['jsonb']['input']>;
  type?: InputMaybe<Scalars['String']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** update columns of table "origin.credential" */
export enum Origin_Credential_Update_Column {
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  Description = 'description',
  /** column name */
  Id = 'id',
  /** column name */
  Name = 'name',
  /** column name */
  OrganizationId = 'organization_id',
  /** column name */
  OwnerId = 'owner_id',
  /** column name */
  Resources = 'resources',
  /** column name */
  Secrets = 'secrets',
  /** column name */
  Type = 'type',
  /** column name */
  UpdatedAt = 'updated_at',
}

export type Origin_Credential_Updates = {
  /** append existing jsonb value of filtered columns with new jsonb value */
  _append?: InputMaybe<Origin_Credential_Append_Input>;
  /** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
  _delete_at_path?: InputMaybe<Origin_Credential_Delete_At_Path_Input>;
  /** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
  _delete_elem?: InputMaybe<Origin_Credential_Delete_Elem_Input>;
  /** delete key/value pair or string element. key/value pairs are matched based on their key value */
  _delete_key?: InputMaybe<Origin_Credential_Delete_Key_Input>;
  /** prepend existing jsonb value of filtered columns with new jsonb value */
  _prepend?: InputMaybe<Origin_Credential_Prepend_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Origin_Credential_Set_Input>;
  /** filter the rows which have to be updated */
  where: Origin_Credential_Bool_Exp;
};

/** columns and relationships of "origin.group" */
export type Origin_Group = {
  __typename?: 'origin_group';
  created_at: Scalars['timestamptz']['output'];
  description?: Maybe<Scalars['String']['output']>;
  /** An array relationship */
  group__shares: Array<Origin_Group__Share>;
  /** An aggregate relationship */
  group__shares_aggregate: Origin_Group__Share_Aggregate;
  id: Scalars['uuid']['output'];
  name: Scalars['String']['output'];
  /** An object relationship */
  organization: Origin_Organization;
  organization_id: Scalars['uuid']['output'];
  updated_at: Scalars['timestamptz']['output'];
  /** An array relationship */
  user__groups: Array<Origin_User__Group>;
  /** An aggregate relationship */
  user__groups_aggregate: Origin_User__Group_Aggregate;
};

/** columns and relationships of "origin.group" */
export type Origin_GroupGroup__SharesArgs = {
  distinct_on?: InputMaybe<Array<Origin_Group__Share_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Group__Share_Order_By>>;
  where?: InputMaybe<Origin_Group__Share_Bool_Exp>;
};

/** columns and relationships of "origin.group" */
export type Origin_GroupGroup__Shares_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Origin_Group__Share_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Group__Share_Order_By>>;
  where?: InputMaybe<Origin_Group__Share_Bool_Exp>;
};

/** columns and relationships of "origin.group" */
export type Origin_GroupUser__GroupsArgs = {
  distinct_on?: InputMaybe<Array<Origin_User__Group_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_User__Group_Order_By>>;
  where?: InputMaybe<Origin_User__Group_Bool_Exp>;
};

/** columns and relationships of "origin.group" */
export type Origin_GroupUser__Groups_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Origin_User__Group_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_User__Group_Order_By>>;
  where?: InputMaybe<Origin_User__Group_Bool_Exp>;
};

/** columns and relationships of "origin.group__share" */
export type Origin_Group__Share = {
  __typename?: 'origin_group__share';
  created_at: Scalars['timestamptz']['output'];
  /** An object relationship */
  group: Origin_Group;
  group_id: Scalars['uuid']['output'];
  id: Scalars['uuid']['output'];
  /** An object relationship */
  share: Origin_Share;
  share_id: Scalars['uuid']['output'];
  updated_at: Scalars['timestamptz']['output'];
};

/** aggregated selection of "origin.group__share" */
export type Origin_Group__Share_Aggregate = {
  __typename?: 'origin_group__share_aggregate';
  aggregate?: Maybe<Origin_Group__Share_Aggregate_Fields>;
  nodes: Array<Origin_Group__Share>;
};

export type Origin_Group__Share_Aggregate_Bool_Exp = {
  count?: InputMaybe<Origin_Group__Share_Aggregate_Bool_Exp_Count>;
};

export type Origin_Group__Share_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Origin_Group__Share_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Origin_Group__Share_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "origin.group__share" */
export type Origin_Group__Share_Aggregate_Fields = {
  __typename?: 'origin_group__share_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Origin_Group__Share_Max_Fields>;
  min?: Maybe<Origin_Group__Share_Min_Fields>;
};

/** aggregate fields of "origin.group__share" */
export type Origin_Group__Share_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Origin_Group__Share_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "origin.group__share" */
export type Origin_Group__Share_Aggregate_Order_By = {
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Origin_Group__Share_Max_Order_By>;
  min?: InputMaybe<Origin_Group__Share_Min_Order_By>;
};

/** input type for inserting array relation for remote table "origin.group__share" */
export type Origin_Group__Share_Arr_Rel_Insert_Input = {
  data: Array<Origin_Group__Share_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Origin_Group__Share_On_Conflict>;
};

/** Boolean expression to filter rows from the table "origin.group__share". All fields are combined with a logical 'AND'. */
export type Origin_Group__Share_Bool_Exp = {
  _and?: InputMaybe<Array<Origin_Group__Share_Bool_Exp>>;
  _not?: InputMaybe<Origin_Group__Share_Bool_Exp>;
  _or?: InputMaybe<Array<Origin_Group__Share_Bool_Exp>>;
  created_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  group?: InputMaybe<Origin_Group_Bool_Exp>;
  group_id?: InputMaybe<Uuid_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  share?: InputMaybe<Origin_Share_Bool_Exp>;
  share_id?: InputMaybe<Uuid_Comparison_Exp>;
  updated_at?: InputMaybe<Timestamptz_Comparison_Exp>;
};

/** unique or primary key constraints on table "origin.group__share" */
export enum Origin_Group__Share_Constraint {
  /** unique or primary key constraint on columns "share_id", "group_id" */
  GroupShareGroupIdShareIdKey = 'group__share_group_id_share_id_key',
  /** unique or primary key constraint on columns "id" */
  GroupSharePkey = 'group__share_pkey',
}

/** input type for inserting data into table "origin.group__share" */
export type Origin_Group__Share_Insert_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  group?: InputMaybe<Origin_Group_Obj_Rel_Insert_Input>;
  group_id?: InputMaybe<Scalars['uuid']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  share?: InputMaybe<Origin_Share_Obj_Rel_Insert_Input>;
  share_id?: InputMaybe<Scalars['uuid']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate max on columns */
export type Origin_Group__Share_Max_Fields = {
  __typename?: 'origin_group__share_max_fields';
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  group_id?: Maybe<Scalars['uuid']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  share_id?: Maybe<Scalars['uuid']['output']>;
  updated_at?: Maybe<Scalars['timestamptz']['output']>;
};

/** order by max() on columns of table "origin.group__share" */
export type Origin_Group__Share_Max_Order_By = {
  created_at?: InputMaybe<Order_By>;
  group_id?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  share_id?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Origin_Group__Share_Min_Fields = {
  __typename?: 'origin_group__share_min_fields';
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  group_id?: Maybe<Scalars['uuid']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  share_id?: Maybe<Scalars['uuid']['output']>;
  updated_at?: Maybe<Scalars['timestamptz']['output']>;
};

/** order by min() on columns of table "origin.group__share" */
export type Origin_Group__Share_Min_Order_By = {
  created_at?: InputMaybe<Order_By>;
  group_id?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  share_id?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "origin.group__share" */
export type Origin_Group__Share_Mutation_Response = {
  __typename?: 'origin_group__share_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Origin_Group__Share>;
};

/** on_conflict condition type for table "origin.group__share" */
export type Origin_Group__Share_On_Conflict = {
  constraint: Origin_Group__Share_Constraint;
  update_columns?: Array<Origin_Group__Share_Update_Column>;
  where?: InputMaybe<Origin_Group__Share_Bool_Exp>;
};

/** Ordering options when selecting data from "origin.group__share". */
export type Origin_Group__Share_Order_By = {
  created_at?: InputMaybe<Order_By>;
  group?: InputMaybe<Origin_Group_Order_By>;
  group_id?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  share?: InputMaybe<Origin_Share_Order_By>;
  share_id?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
};

/** primary key columns input for table: origin.group__share */
export type Origin_Group__Share_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** select columns of table "origin.group__share" */
export enum Origin_Group__Share_Select_Column {
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  GroupId = 'group_id',
  /** column name */
  Id = 'id',
  /** column name */
  ShareId = 'share_id',
  /** column name */
  UpdatedAt = 'updated_at',
}

/** input type for updating data in table "origin.group__share" */
export type Origin_Group__Share_Set_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  group_id?: InputMaybe<Scalars['uuid']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  share_id?: InputMaybe<Scalars['uuid']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** Streaming cursor of the table "origin_group__share" */
export type Origin_Group__Share_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Origin_Group__Share_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Origin_Group__Share_Stream_Cursor_Value_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  group_id?: InputMaybe<Scalars['uuid']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  share_id?: InputMaybe<Scalars['uuid']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** update columns of table "origin.group__share" */
export enum Origin_Group__Share_Update_Column {
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  GroupId = 'group_id',
  /** column name */
  Id = 'id',
  /** column name */
  ShareId = 'share_id',
  /** column name */
  UpdatedAt = 'updated_at',
}

export type Origin_Group__Share_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Origin_Group__Share_Set_Input>;
  /** filter the rows which have to be updated */
  where: Origin_Group__Share_Bool_Exp;
};

/** aggregated selection of "origin.group" */
export type Origin_Group_Aggregate = {
  __typename?: 'origin_group_aggregate';
  aggregate?: Maybe<Origin_Group_Aggregate_Fields>;
  nodes: Array<Origin_Group>;
};

/** aggregate fields of "origin.group" */
export type Origin_Group_Aggregate_Fields = {
  __typename?: 'origin_group_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Origin_Group_Max_Fields>;
  min?: Maybe<Origin_Group_Min_Fields>;
};

/** aggregate fields of "origin.group" */
export type Origin_Group_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Origin_Group_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Boolean expression to filter rows from the table "origin.group". All fields are combined with a logical 'AND'. */
export type Origin_Group_Bool_Exp = {
  _and?: InputMaybe<Array<Origin_Group_Bool_Exp>>;
  _not?: InputMaybe<Origin_Group_Bool_Exp>;
  _or?: InputMaybe<Array<Origin_Group_Bool_Exp>>;
  created_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  description?: InputMaybe<String_Comparison_Exp>;
  group__shares?: InputMaybe<Origin_Group__Share_Bool_Exp>;
  group__shares_aggregate?: InputMaybe<Origin_Group__Share_Aggregate_Bool_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  name?: InputMaybe<String_Comparison_Exp>;
  organization?: InputMaybe<Origin_Organization_Bool_Exp>;
  organization_id?: InputMaybe<Uuid_Comparison_Exp>;
  updated_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  user__groups?: InputMaybe<Origin_User__Group_Bool_Exp>;
  user__groups_aggregate?: InputMaybe<Origin_User__Group_Aggregate_Bool_Exp>;
};

/** unique or primary key constraints on table "origin.group" */
export enum Origin_Group_Constraint {
  /** unique or primary key constraint on columns "name" */
  GroupNameKey = 'group_name_key',
  /** unique or primary key constraint on columns "id" */
  GroupPkey = 'group_pkey',
}

/** input type for inserting data into table "origin.group" */
export type Origin_Group_Insert_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  group__shares?: InputMaybe<Origin_Group__Share_Arr_Rel_Insert_Input>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  organization?: InputMaybe<Origin_Organization_Obj_Rel_Insert_Input>;
  organization_id?: InputMaybe<Scalars['uuid']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
  user__groups?: InputMaybe<Origin_User__Group_Arr_Rel_Insert_Input>;
};

/** aggregate max on columns */
export type Origin_Group_Max_Fields = {
  __typename?: 'origin_group_max_fields';
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  organization_id?: Maybe<Scalars['uuid']['output']>;
  updated_at?: Maybe<Scalars['timestamptz']['output']>;
};

/** aggregate min on columns */
export type Origin_Group_Min_Fields = {
  __typename?: 'origin_group_min_fields';
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  organization_id?: Maybe<Scalars['uuid']['output']>;
  updated_at?: Maybe<Scalars['timestamptz']['output']>;
};

/** response of any mutation on the table "origin.group" */
export type Origin_Group_Mutation_Response = {
  __typename?: 'origin_group_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Origin_Group>;
};

/** input type for inserting object relation for remote table "origin.group" */
export type Origin_Group_Obj_Rel_Insert_Input = {
  data: Origin_Group_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<Origin_Group_On_Conflict>;
};

/** on_conflict condition type for table "origin.group" */
export type Origin_Group_On_Conflict = {
  constraint: Origin_Group_Constraint;
  update_columns?: Array<Origin_Group_Update_Column>;
  where?: InputMaybe<Origin_Group_Bool_Exp>;
};

/** Ordering options when selecting data from "origin.group". */
export type Origin_Group_Order_By = {
  created_at?: InputMaybe<Order_By>;
  description?: InputMaybe<Order_By>;
  group__shares_aggregate?: InputMaybe<Origin_Group__Share_Aggregate_Order_By>;
  id?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  organization?: InputMaybe<Origin_Organization_Order_By>;
  organization_id?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
  user__groups_aggregate?: InputMaybe<Origin_User__Group_Aggregate_Order_By>;
};

/** primary key columns input for table: origin.group */
export type Origin_Group_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** select columns of table "origin.group" */
export enum Origin_Group_Select_Column {
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  Description = 'description',
  /** column name */
  Id = 'id',
  /** column name */
  Name = 'name',
  /** column name */
  OrganizationId = 'organization_id',
  /** column name */
  UpdatedAt = 'updated_at',
}

/** input type for updating data in table "origin.group" */
export type Origin_Group_Set_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  organization_id?: InputMaybe<Scalars['uuid']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** Streaming cursor of the table "origin_group" */
export type Origin_Group_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Origin_Group_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Origin_Group_Stream_Cursor_Value_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  organization_id?: InputMaybe<Scalars['uuid']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** update columns of table "origin.group" */
export enum Origin_Group_Update_Column {
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  Description = 'description',
  /** column name */
  Id = 'id',
  /** column name */
  Name = 'name',
  /** column name */
  OrganizationId = 'organization_id',
  /** column name */
  UpdatedAt = 'updated_at',
}

export type Origin_Group_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Origin_Group_Set_Input>;
  /** filter the rows which have to be updated */
  where: Origin_Group_Bool_Exp;
};

/** columns and relationships of "origin.organization" */
export type Origin_Organization = {
  __typename?: 'origin_organization';
  created_at: Scalars['timestamptz']['output'];
  external_auth_id: Scalars['String']['output'];
  id: Scalars['uuid']['output'];
  name: Scalars['String']['output'];
  slug: Scalars['String']['output'];
  updated_at: Scalars['timestamptz']['output'];
  /** An array relationship */
  user__organizations: Array<Origin_User__Organization>;
  /** An aggregate relationship */
  user__organizations_aggregate: Origin_User__Organization_Aggregate;
};

/** columns and relationships of "origin.organization" */
export type Origin_OrganizationUser__OrganizationsArgs = {
  distinct_on?: InputMaybe<Array<Origin_User__Organization_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_User__Organization_Order_By>>;
  where?: InputMaybe<Origin_User__Organization_Bool_Exp>;
};

/** columns and relationships of "origin.organization" */
export type Origin_OrganizationUser__Organizations_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Origin_User__Organization_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_User__Organization_Order_By>>;
  where?: InputMaybe<Origin_User__Organization_Bool_Exp>;
};

/** aggregated selection of "origin.organization" */
export type Origin_Organization_Aggregate = {
  __typename?: 'origin_organization_aggregate';
  aggregate?: Maybe<Origin_Organization_Aggregate_Fields>;
  nodes: Array<Origin_Organization>;
};

/** aggregate fields of "origin.organization" */
export type Origin_Organization_Aggregate_Fields = {
  __typename?: 'origin_organization_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Origin_Organization_Max_Fields>;
  min?: Maybe<Origin_Organization_Min_Fields>;
};

/** aggregate fields of "origin.organization" */
export type Origin_Organization_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Origin_Organization_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Boolean expression to filter rows from the table "origin.organization". All fields are combined with a logical 'AND'. */
export type Origin_Organization_Bool_Exp = {
  _and?: InputMaybe<Array<Origin_Organization_Bool_Exp>>;
  _not?: InputMaybe<Origin_Organization_Bool_Exp>;
  _or?: InputMaybe<Array<Origin_Organization_Bool_Exp>>;
  created_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  external_auth_id?: InputMaybe<String_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  name?: InputMaybe<String_Comparison_Exp>;
  slug?: InputMaybe<String_Comparison_Exp>;
  updated_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  user__organizations?: InputMaybe<Origin_User__Organization_Bool_Exp>;
  user__organizations_aggregate?: InputMaybe<Origin_User__Organization_Aggregate_Bool_Exp>;
};

/** unique or primary key constraints on table "origin.organization" */
export enum Origin_Organization_Constraint {
  /** unique or primary key constraint on columns "external_auth_id" */
  OrganizationExternalAuthIdKey = 'organization_external_auth_id_key',
  /** unique or primary key constraint on columns "id" */
  OrganizationPkey = 'organization_pkey',
}

/** input type for inserting data into table "origin.organization" */
export type Origin_Organization_Insert_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  external_auth_id?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  slug?: InputMaybe<Scalars['String']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
  user__organizations?: InputMaybe<Origin_User__Organization_Arr_Rel_Insert_Input>;
};

/** aggregate max on columns */
export type Origin_Organization_Max_Fields = {
  __typename?: 'origin_organization_max_fields';
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  external_auth_id?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  slug?: Maybe<Scalars['String']['output']>;
  updated_at?: Maybe<Scalars['timestamptz']['output']>;
};

/** aggregate min on columns */
export type Origin_Organization_Min_Fields = {
  __typename?: 'origin_organization_min_fields';
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  external_auth_id?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  slug?: Maybe<Scalars['String']['output']>;
  updated_at?: Maybe<Scalars['timestamptz']['output']>;
};

/** response of any mutation on the table "origin.organization" */
export type Origin_Organization_Mutation_Response = {
  __typename?: 'origin_organization_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Origin_Organization>;
};

/** input type for inserting object relation for remote table "origin.organization" */
export type Origin_Organization_Obj_Rel_Insert_Input = {
  data: Origin_Organization_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<Origin_Organization_On_Conflict>;
};

/** on_conflict condition type for table "origin.organization" */
export type Origin_Organization_On_Conflict = {
  constraint: Origin_Organization_Constraint;
  update_columns?: Array<Origin_Organization_Update_Column>;
  where?: InputMaybe<Origin_Organization_Bool_Exp>;
};

/** Ordering options when selecting data from "origin.organization". */
export type Origin_Organization_Order_By = {
  created_at?: InputMaybe<Order_By>;
  external_auth_id?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  slug?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
  user__organizations_aggregate?: InputMaybe<Origin_User__Organization_Aggregate_Order_By>;
};

/** primary key columns input for table: origin.organization */
export type Origin_Organization_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** select columns of table "origin.organization" */
export enum Origin_Organization_Select_Column {
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  ExternalAuthId = 'external_auth_id',
  /** column name */
  Id = 'id',
  /** column name */
  Name = 'name',
  /** column name */
  Slug = 'slug',
  /** column name */
  UpdatedAt = 'updated_at',
}

/** input type for updating data in table "origin.organization" */
export type Origin_Organization_Set_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  external_auth_id?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  slug?: InputMaybe<Scalars['String']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** Streaming cursor of the table "origin_organization" */
export type Origin_Organization_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Origin_Organization_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Origin_Organization_Stream_Cursor_Value_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  external_auth_id?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  slug?: InputMaybe<Scalars['String']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** update columns of table "origin.organization" */
export enum Origin_Organization_Update_Column {
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  ExternalAuthId = 'external_auth_id',
  /** column name */
  Id = 'id',
  /** column name */
  Name = 'name',
  /** column name */
  Slug = 'slug',
  /** column name */
  UpdatedAt = 'updated_at',
}

export type Origin_Organization_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Origin_Organization_Set_Input>;
  /** filter the rows which have to be updated */
  where: Origin_Organization_Bool_Exp;
};

/** columns and relationships of "origin.policy" */
export type Origin_Policy = {
  __typename?: 'origin_policy';
  created_at: Scalars['timestamptz']['output'];
  documents?: Maybe<Array<Scalars['jsonb']['output']>>;
  id: Scalars['uuid']['output'];
  location?: Maybe<Scalars['jsonb']['output']>;
  name: Scalars['String']['output'];
  /** An object relationship */
  organization: Origin_Organization;
  organization_id: Scalars['uuid']['output'];
  source?: Maybe<Scalars['String']['output']>;
  status: Scalars['String']['output'];
  type?: Maybe<Scalars['String']['output']>;
  updated_at: Scalars['timestamptz']['output'];
};

/** columns and relationships of "origin.policy" */
export type Origin_PolicyLocationArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};

/** aggregated selection of "origin.policy" */
export type Origin_Policy_Aggregate = {
  __typename?: 'origin_policy_aggregate';
  aggregate?: Maybe<Origin_Policy_Aggregate_Fields>;
  nodes: Array<Origin_Policy>;
};

/** aggregate fields of "origin.policy" */
export type Origin_Policy_Aggregate_Fields = {
  __typename?: 'origin_policy_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Origin_Policy_Max_Fields>;
  min?: Maybe<Origin_Policy_Min_Fields>;
};

/** aggregate fields of "origin.policy" */
export type Origin_Policy_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Origin_Policy_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** append existing jsonb value of filtered columns with new jsonb value */
export type Origin_Policy_Append_Input = {
  location?: InputMaybe<Scalars['jsonb']['input']>;
};

/** Boolean expression to filter rows from the table "origin.policy". All fields are combined with a logical 'AND'. */
export type Origin_Policy_Bool_Exp = {
  _and?: InputMaybe<Array<Origin_Policy_Bool_Exp>>;
  _not?: InputMaybe<Origin_Policy_Bool_Exp>;
  _or?: InputMaybe<Array<Origin_Policy_Bool_Exp>>;
  created_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  documents?: InputMaybe<Jsonb_Array_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  location?: InputMaybe<Jsonb_Comparison_Exp>;
  name?: InputMaybe<String_Comparison_Exp>;
  organization?: InputMaybe<Origin_Organization_Bool_Exp>;
  organization_id?: InputMaybe<Uuid_Comparison_Exp>;
  source?: InputMaybe<String_Comparison_Exp>;
  status?: InputMaybe<String_Comparison_Exp>;
  type?: InputMaybe<String_Comparison_Exp>;
  updated_at?: InputMaybe<Timestamptz_Comparison_Exp>;
};

/** unique or primary key constraints on table "origin.policy" */
export enum Origin_Policy_Constraint {
  /** unique or primary key constraint on columns "id" */
  PolicyPkey = 'policy_pkey',
}

/** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
export type Origin_Policy_Delete_At_Path_Input = {
  location?: InputMaybe<Array<Scalars['String']['input']>>;
};

/** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
export type Origin_Policy_Delete_Elem_Input = {
  location?: InputMaybe<Scalars['Int']['input']>;
};

/** delete key/value pair or string element. key/value pairs are matched based on their key value */
export type Origin_Policy_Delete_Key_Input = {
  location?: InputMaybe<Scalars['String']['input']>;
};

/** input type for inserting data into table "origin.policy" */
export type Origin_Policy_Insert_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  documents?: InputMaybe<Array<Scalars['jsonb']['input']>>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  location?: InputMaybe<Scalars['jsonb']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  organization?: InputMaybe<Origin_Organization_Obj_Rel_Insert_Input>;
  organization_id?: InputMaybe<Scalars['uuid']['input']>;
  source?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  type?: InputMaybe<Scalars['String']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate max on columns */
export type Origin_Policy_Max_Fields = {
  __typename?: 'origin_policy_max_fields';
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  documents?: Maybe<Array<Scalars['jsonb']['output']>>;
  id?: Maybe<Scalars['uuid']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  organization_id?: Maybe<Scalars['uuid']['output']>;
  source?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['String']['output']>;
  updated_at?: Maybe<Scalars['timestamptz']['output']>;
};

/** aggregate min on columns */
export type Origin_Policy_Min_Fields = {
  __typename?: 'origin_policy_min_fields';
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  documents?: Maybe<Array<Scalars['jsonb']['output']>>;
  id?: Maybe<Scalars['uuid']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  organization_id?: Maybe<Scalars['uuid']['output']>;
  source?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['String']['output']>;
  updated_at?: Maybe<Scalars['timestamptz']['output']>;
};

/** response of any mutation on the table "origin.policy" */
export type Origin_Policy_Mutation_Response = {
  __typename?: 'origin_policy_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Origin_Policy>;
};

/** on_conflict condition type for table "origin.policy" */
export type Origin_Policy_On_Conflict = {
  constraint: Origin_Policy_Constraint;
  update_columns?: Array<Origin_Policy_Update_Column>;
  where?: InputMaybe<Origin_Policy_Bool_Exp>;
};

/** Ordering options when selecting data from "origin.policy". */
export type Origin_Policy_Order_By = {
  created_at?: InputMaybe<Order_By>;
  documents?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  location?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  organization?: InputMaybe<Origin_Organization_Order_By>;
  organization_id?: InputMaybe<Order_By>;
  source?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  type?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
};

/** primary key columns input for table: origin.policy */
export type Origin_Policy_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** prepend existing jsonb value of filtered columns with new jsonb value */
export type Origin_Policy_Prepend_Input = {
  location?: InputMaybe<Scalars['jsonb']['input']>;
};

/** select columns of table "origin.policy" */
export enum Origin_Policy_Select_Column {
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  Documents = 'documents',
  /** column name */
  Id = 'id',
  /** column name */
  Location = 'location',
  /** column name */
  Name = 'name',
  /** column name */
  OrganizationId = 'organization_id',
  /** column name */
  Source = 'source',
  /** column name */
  Status = 'status',
  /** column name */
  Type = 'type',
  /** column name */
  UpdatedAt = 'updated_at',
}

/** input type for updating data in table "origin.policy" */
export type Origin_Policy_Set_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  documents?: InputMaybe<Array<Scalars['jsonb']['input']>>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  location?: InputMaybe<Scalars['jsonb']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  organization_id?: InputMaybe<Scalars['uuid']['input']>;
  source?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  type?: InputMaybe<Scalars['String']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** Streaming cursor of the table "origin_policy" */
export type Origin_Policy_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Origin_Policy_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Origin_Policy_Stream_Cursor_Value_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  documents?: InputMaybe<Array<Scalars['jsonb']['input']>>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  location?: InputMaybe<Scalars['jsonb']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  organization_id?: InputMaybe<Scalars['uuid']['input']>;
  source?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  type?: InputMaybe<Scalars['String']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** update columns of table "origin.policy" */
export enum Origin_Policy_Update_Column {
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  Documents = 'documents',
  /** column name */
  Id = 'id',
  /** column name */
  Location = 'location',
  /** column name */
  Name = 'name',
  /** column name */
  OrganizationId = 'organization_id',
  /** column name */
  Source = 'source',
  /** column name */
  Status = 'status',
  /** column name */
  Type = 'type',
  /** column name */
  UpdatedAt = 'updated_at',
}

export type Origin_Policy_Updates = {
  /** append existing jsonb value of filtered columns with new jsonb value */
  _append?: InputMaybe<Origin_Policy_Append_Input>;
  /** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
  _delete_at_path?: InputMaybe<Origin_Policy_Delete_At_Path_Input>;
  /** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
  _delete_elem?: InputMaybe<Origin_Policy_Delete_Elem_Input>;
  /** delete key/value pair or string element. key/value pairs are matched based on their key value */
  _delete_key?: InputMaybe<Origin_Policy_Delete_Key_Input>;
  /** prepend existing jsonb value of filtered columns with new jsonb value */
  _prepend?: InputMaybe<Origin_Policy_Prepend_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Origin_Policy_Set_Input>;
  /** filter the rows which have to be updated */
  where: Origin_Policy_Bool_Exp;
};

/** columns and relationships of "origin.role" */
export type Origin_Role = {
  __typename?: 'origin_role';
  created_at: Scalars['timestamptz']['output'];
  id: Scalars['uuid']['output'];
  name: Scalars['String']['output'];
  /** An object relationship */
  organization: Origin_Organization;
  organization_id: Scalars['uuid']['output'];
  updated_at: Scalars['timestamptz']['output'];
  /** An array relationship */
  user__roles: Array<Origin_User__Role>;
  /** An aggregate relationship */
  user__roles_aggregate: Origin_User__Role_Aggregate;
};

/** columns and relationships of "origin.role" */
export type Origin_RoleUser__RolesArgs = {
  distinct_on?: InputMaybe<Array<Origin_User__Role_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_User__Role_Order_By>>;
  where?: InputMaybe<Origin_User__Role_Bool_Exp>;
};

/** columns and relationships of "origin.role" */
export type Origin_RoleUser__Roles_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Origin_User__Role_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_User__Role_Order_By>>;
  where?: InputMaybe<Origin_User__Role_Bool_Exp>;
};

/** aggregated selection of "origin.role" */
export type Origin_Role_Aggregate = {
  __typename?: 'origin_role_aggregate';
  aggregate?: Maybe<Origin_Role_Aggregate_Fields>;
  nodes: Array<Origin_Role>;
};

/** aggregate fields of "origin.role" */
export type Origin_Role_Aggregate_Fields = {
  __typename?: 'origin_role_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Origin_Role_Max_Fields>;
  min?: Maybe<Origin_Role_Min_Fields>;
};

/** aggregate fields of "origin.role" */
export type Origin_Role_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Origin_Role_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Boolean expression to filter rows from the table "origin.role". All fields are combined with a logical 'AND'. */
export type Origin_Role_Bool_Exp = {
  _and?: InputMaybe<Array<Origin_Role_Bool_Exp>>;
  _not?: InputMaybe<Origin_Role_Bool_Exp>;
  _or?: InputMaybe<Array<Origin_Role_Bool_Exp>>;
  created_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  name?: InputMaybe<String_Comparison_Exp>;
  organization?: InputMaybe<Origin_Organization_Bool_Exp>;
  organization_id?: InputMaybe<Uuid_Comparison_Exp>;
  updated_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  user__roles?: InputMaybe<Origin_User__Role_Bool_Exp>;
  user__roles_aggregate?: InputMaybe<Origin_User__Role_Aggregate_Bool_Exp>;
};

/** unique or primary key constraints on table "origin.role" */
export enum Origin_Role_Constraint {
  /** unique or primary key constraint on columns "name" */
  RoleNameKey = 'role_name_key',
  /** unique or primary key constraint on columns "id" */
  RolePkey = 'role_pkey',
}

/** input type for inserting data into table "origin.role" */
export type Origin_Role_Insert_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  organization?: InputMaybe<Origin_Organization_Obj_Rel_Insert_Input>;
  organization_id?: InputMaybe<Scalars['uuid']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
  user__roles?: InputMaybe<Origin_User__Role_Arr_Rel_Insert_Input>;
};

/** aggregate max on columns */
export type Origin_Role_Max_Fields = {
  __typename?: 'origin_role_max_fields';
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  organization_id?: Maybe<Scalars['uuid']['output']>;
  updated_at?: Maybe<Scalars['timestamptz']['output']>;
};

/** aggregate min on columns */
export type Origin_Role_Min_Fields = {
  __typename?: 'origin_role_min_fields';
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  organization_id?: Maybe<Scalars['uuid']['output']>;
  updated_at?: Maybe<Scalars['timestamptz']['output']>;
};

/** response of any mutation on the table "origin.role" */
export type Origin_Role_Mutation_Response = {
  __typename?: 'origin_role_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Origin_Role>;
};

/** input type for inserting object relation for remote table "origin.role" */
export type Origin_Role_Obj_Rel_Insert_Input = {
  data: Origin_Role_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<Origin_Role_On_Conflict>;
};

/** on_conflict condition type for table "origin.role" */
export type Origin_Role_On_Conflict = {
  constraint: Origin_Role_Constraint;
  update_columns?: Array<Origin_Role_Update_Column>;
  where?: InputMaybe<Origin_Role_Bool_Exp>;
};

/** Ordering options when selecting data from "origin.role". */
export type Origin_Role_Order_By = {
  created_at?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  organization?: InputMaybe<Origin_Organization_Order_By>;
  organization_id?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
  user__roles_aggregate?: InputMaybe<Origin_User__Role_Aggregate_Order_By>;
};

/** primary key columns input for table: origin.role */
export type Origin_Role_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** select columns of table "origin.role" */
export enum Origin_Role_Select_Column {
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  Id = 'id',
  /** column name */
  Name = 'name',
  /** column name */
  OrganizationId = 'organization_id',
  /** column name */
  UpdatedAt = 'updated_at',
}

/** input type for updating data in table "origin.role" */
export type Origin_Role_Set_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  organization_id?: InputMaybe<Scalars['uuid']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** Streaming cursor of the table "origin_role" */
export type Origin_Role_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Origin_Role_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Origin_Role_Stream_Cursor_Value_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  organization_id?: InputMaybe<Scalars['uuid']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** update columns of table "origin.role" */
export enum Origin_Role_Update_Column {
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  Id = 'id',
  /** column name */
  Name = 'name',
  /** column name */
  OrganizationId = 'organization_id',
  /** column name */
  UpdatedAt = 'updated_at',
}

export type Origin_Role_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Origin_Role_Set_Input>;
  /** filter the rows which have to be updated */
  where: Origin_Role_Bool_Exp;
};

/** columns and relationships of "origin.share" */
export type Origin_Share = {
  __typename?: 'origin_share';
  /** An array relationship */
  group__shares: Array<Origin_Group__Share>;
  /** An aggregate relationship */
  group__shares_aggregate: Origin_Group__Share_Aggregate;
  id: Scalars['uuid']['output'];
  location?: Maybe<Scalars['jsonb']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  /** An object relationship */
  organization: Origin_Organization;
  organization_id: Scalars['uuid']['output'];
  preview_url?: Maybe<Scalars['String']['output']>;
  share_index: Scalars['Int']['output'];
  /** An array relationship */
  snapshots: Array<Origin_Snapshot>;
  /** An aggregate relationship */
  snapshots_aggregate: Origin_Snapshot_Aggregate;
  /** An object relationship */
  source: Origin_Source;
  source_id: Scalars['uuid']['output'];
  transform_config?: Maybe<Scalars['jsonb']['output']>;
  /** An array relationship */
  user__shares: Array<Origin_User__Share>;
  /** An aggregate relationship */
  user__shares_aggregate: Origin_User__Share_Aggregate;
};

/** columns and relationships of "origin.share" */
export type Origin_ShareGroup__SharesArgs = {
  distinct_on?: InputMaybe<Array<Origin_Group__Share_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Group__Share_Order_By>>;
  where?: InputMaybe<Origin_Group__Share_Bool_Exp>;
};

/** columns and relationships of "origin.share" */
export type Origin_ShareGroup__Shares_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Origin_Group__Share_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Group__Share_Order_By>>;
  where?: InputMaybe<Origin_Group__Share_Bool_Exp>;
};

/** columns and relationships of "origin.share" */
export type Origin_ShareLocationArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};

/** columns and relationships of "origin.share" */
export type Origin_ShareSnapshotsArgs = {
  distinct_on?: InputMaybe<Array<Origin_Snapshot_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Snapshot_Order_By>>;
  where?: InputMaybe<Origin_Snapshot_Bool_Exp>;
};

/** columns and relationships of "origin.share" */
export type Origin_ShareSnapshots_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Origin_Snapshot_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Snapshot_Order_By>>;
  where?: InputMaybe<Origin_Snapshot_Bool_Exp>;
};

/** columns and relationships of "origin.share" */
export type Origin_ShareTransform_ConfigArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};

/** columns and relationships of "origin.share" */
export type Origin_ShareUser__SharesArgs = {
  distinct_on?: InputMaybe<Array<Origin_User__Share_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_User__Share_Order_By>>;
  where?: InputMaybe<Origin_User__Share_Bool_Exp>;
};

/** columns and relationships of "origin.share" */
export type Origin_ShareUser__Shares_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Origin_User__Share_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_User__Share_Order_By>>;
  where?: InputMaybe<Origin_User__Share_Bool_Exp>;
};

/** aggregated selection of "origin.share" */
export type Origin_Share_Aggregate = {
  __typename?: 'origin_share_aggregate';
  aggregate?: Maybe<Origin_Share_Aggregate_Fields>;
  nodes: Array<Origin_Share>;
};

export type Origin_Share_Aggregate_Bool_Exp = {
  count?: InputMaybe<Origin_Share_Aggregate_Bool_Exp_Count>;
};

export type Origin_Share_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Origin_Share_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Origin_Share_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "origin.share" */
export type Origin_Share_Aggregate_Fields = {
  __typename?: 'origin_share_aggregate_fields';
  avg?: Maybe<Origin_Share_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Origin_Share_Max_Fields>;
  min?: Maybe<Origin_Share_Min_Fields>;
  stddev?: Maybe<Origin_Share_Stddev_Fields>;
  stddev_pop?: Maybe<Origin_Share_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Origin_Share_Stddev_Samp_Fields>;
  sum?: Maybe<Origin_Share_Sum_Fields>;
  var_pop?: Maybe<Origin_Share_Var_Pop_Fields>;
  var_samp?: Maybe<Origin_Share_Var_Samp_Fields>;
  variance?: Maybe<Origin_Share_Variance_Fields>;
};

/** aggregate fields of "origin.share" */
export type Origin_Share_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Origin_Share_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "origin.share" */
export type Origin_Share_Aggregate_Order_By = {
  avg?: InputMaybe<Origin_Share_Avg_Order_By>;
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Origin_Share_Max_Order_By>;
  min?: InputMaybe<Origin_Share_Min_Order_By>;
  stddev?: InputMaybe<Origin_Share_Stddev_Order_By>;
  stddev_pop?: InputMaybe<Origin_Share_Stddev_Pop_Order_By>;
  stddev_samp?: InputMaybe<Origin_Share_Stddev_Samp_Order_By>;
  sum?: InputMaybe<Origin_Share_Sum_Order_By>;
  var_pop?: InputMaybe<Origin_Share_Var_Pop_Order_By>;
  var_samp?: InputMaybe<Origin_Share_Var_Samp_Order_By>;
  variance?: InputMaybe<Origin_Share_Variance_Order_By>;
};

/** append existing jsonb value of filtered columns with new jsonb value */
export type Origin_Share_Append_Input = {
  location?: InputMaybe<Scalars['jsonb']['input']>;
  transform_config?: InputMaybe<Scalars['jsonb']['input']>;
};

/** input type for inserting array relation for remote table "origin.share" */
export type Origin_Share_Arr_Rel_Insert_Input = {
  data: Array<Origin_Share_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Origin_Share_On_Conflict>;
};

/** aggregate avg on columns */
export type Origin_Share_Avg_Fields = {
  __typename?: 'origin_share_avg_fields';
  share_index?: Maybe<Scalars['Float']['output']>;
};

/** order by avg() on columns of table "origin.share" */
export type Origin_Share_Avg_Order_By = {
  share_index?: InputMaybe<Order_By>;
};

/** Boolean expression to filter rows from the table "origin.share". All fields are combined with a logical 'AND'. */
export type Origin_Share_Bool_Exp = {
  _and?: InputMaybe<Array<Origin_Share_Bool_Exp>>;
  _not?: InputMaybe<Origin_Share_Bool_Exp>;
  _or?: InputMaybe<Array<Origin_Share_Bool_Exp>>;
  group__shares?: InputMaybe<Origin_Group__Share_Bool_Exp>;
  group__shares_aggregate?: InputMaybe<Origin_Group__Share_Aggregate_Bool_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  location?: InputMaybe<Jsonb_Comparison_Exp>;
  name?: InputMaybe<String_Comparison_Exp>;
  organization?: InputMaybe<Origin_Organization_Bool_Exp>;
  organization_id?: InputMaybe<Uuid_Comparison_Exp>;
  preview_url?: InputMaybe<String_Comparison_Exp>;
  share_index?: InputMaybe<Int_Comparison_Exp>;
  snapshots?: InputMaybe<Origin_Snapshot_Bool_Exp>;
  snapshots_aggregate?: InputMaybe<Origin_Snapshot_Aggregate_Bool_Exp>;
  source?: InputMaybe<Origin_Source_Bool_Exp>;
  source_id?: InputMaybe<Uuid_Comparison_Exp>;
  transform_config?: InputMaybe<Jsonb_Comparison_Exp>;
  user__shares?: InputMaybe<Origin_User__Share_Bool_Exp>;
  user__shares_aggregate?: InputMaybe<Origin_User__Share_Aggregate_Bool_Exp>;
};

/** unique or primary key constraints on table "origin.share" */
export enum Origin_Share_Constraint {
  /** unique or primary key constraint on columns "id" */
  SharePkey = 'share_pkey',
}

/** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
export type Origin_Share_Delete_At_Path_Input = {
  location?: InputMaybe<Array<Scalars['String']['input']>>;
  transform_config?: InputMaybe<Array<Scalars['String']['input']>>;
};

/** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
export type Origin_Share_Delete_Elem_Input = {
  location?: InputMaybe<Scalars['Int']['input']>;
  transform_config?: InputMaybe<Scalars['Int']['input']>;
};

/** delete key/value pair or string element. key/value pairs are matched based on their key value */
export type Origin_Share_Delete_Key_Input = {
  location?: InputMaybe<Scalars['String']['input']>;
  transform_config?: InputMaybe<Scalars['String']['input']>;
};

/** input type for incrementing numeric columns in table "origin.share" */
export type Origin_Share_Inc_Input = {
  share_index?: InputMaybe<Scalars['Int']['input']>;
};

/** input type for inserting data into table "origin.share" */
export type Origin_Share_Insert_Input = {
  group__shares?: InputMaybe<Origin_Group__Share_Arr_Rel_Insert_Input>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  location?: InputMaybe<Scalars['jsonb']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  organization?: InputMaybe<Origin_Organization_Obj_Rel_Insert_Input>;
  organization_id?: InputMaybe<Scalars['uuid']['input']>;
  preview_url?: InputMaybe<Scalars['String']['input']>;
  share_index?: InputMaybe<Scalars['Int']['input']>;
  snapshots?: InputMaybe<Origin_Snapshot_Arr_Rel_Insert_Input>;
  source?: InputMaybe<Origin_Source_Obj_Rel_Insert_Input>;
  source_id?: InputMaybe<Scalars['uuid']['input']>;
  transform_config?: InputMaybe<Scalars['jsonb']['input']>;
  user__shares?: InputMaybe<Origin_User__Share_Arr_Rel_Insert_Input>;
};

/** aggregate max on columns */
export type Origin_Share_Max_Fields = {
  __typename?: 'origin_share_max_fields';
  id?: Maybe<Scalars['uuid']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  organization_id?: Maybe<Scalars['uuid']['output']>;
  preview_url?: Maybe<Scalars['String']['output']>;
  share_index?: Maybe<Scalars['Int']['output']>;
  source_id?: Maybe<Scalars['uuid']['output']>;
};

/** order by max() on columns of table "origin.share" */
export type Origin_Share_Max_Order_By = {
  id?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  organization_id?: InputMaybe<Order_By>;
  preview_url?: InputMaybe<Order_By>;
  share_index?: InputMaybe<Order_By>;
  source_id?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Origin_Share_Min_Fields = {
  __typename?: 'origin_share_min_fields';
  id?: Maybe<Scalars['uuid']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  organization_id?: Maybe<Scalars['uuid']['output']>;
  preview_url?: Maybe<Scalars['String']['output']>;
  share_index?: Maybe<Scalars['Int']['output']>;
  source_id?: Maybe<Scalars['uuid']['output']>;
};

/** order by min() on columns of table "origin.share" */
export type Origin_Share_Min_Order_By = {
  id?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  organization_id?: InputMaybe<Order_By>;
  preview_url?: InputMaybe<Order_By>;
  share_index?: InputMaybe<Order_By>;
  source_id?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "origin.share" */
export type Origin_Share_Mutation_Response = {
  __typename?: 'origin_share_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Origin_Share>;
};

/** input type for inserting object relation for remote table "origin.share" */
export type Origin_Share_Obj_Rel_Insert_Input = {
  data: Origin_Share_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<Origin_Share_On_Conflict>;
};

/** on_conflict condition type for table "origin.share" */
export type Origin_Share_On_Conflict = {
  constraint: Origin_Share_Constraint;
  update_columns?: Array<Origin_Share_Update_Column>;
  where?: InputMaybe<Origin_Share_Bool_Exp>;
};

/** Ordering options when selecting data from "origin.share". */
export type Origin_Share_Order_By = {
  group__shares_aggregate?: InputMaybe<Origin_Group__Share_Aggregate_Order_By>;
  id?: InputMaybe<Order_By>;
  location?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  organization?: InputMaybe<Origin_Organization_Order_By>;
  organization_id?: InputMaybe<Order_By>;
  preview_url?: InputMaybe<Order_By>;
  share_index?: InputMaybe<Order_By>;
  snapshots_aggregate?: InputMaybe<Origin_Snapshot_Aggregate_Order_By>;
  source?: InputMaybe<Origin_Source_Order_By>;
  source_id?: InputMaybe<Order_By>;
  transform_config?: InputMaybe<Order_By>;
  user__shares_aggregate?: InputMaybe<Origin_User__Share_Aggregate_Order_By>;
};

/** primary key columns input for table: origin.share */
export type Origin_Share_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** prepend existing jsonb value of filtered columns with new jsonb value */
export type Origin_Share_Prepend_Input = {
  location?: InputMaybe<Scalars['jsonb']['input']>;
  transform_config?: InputMaybe<Scalars['jsonb']['input']>;
};

/** select columns of table "origin.share" */
export enum Origin_Share_Select_Column {
  /** column name */
  Id = 'id',
  /** column name */
  Location = 'location',
  /** column name */
  Name = 'name',
  /** column name */
  OrganizationId = 'organization_id',
  /** column name */
  PreviewUrl = 'preview_url',
  /** column name */
  ShareIndex = 'share_index',
  /** column name */
  SourceId = 'source_id',
  /** column name */
  TransformConfig = 'transform_config',
}

/** input type for updating data in table "origin.share" */
export type Origin_Share_Set_Input = {
  id?: InputMaybe<Scalars['uuid']['input']>;
  location?: InputMaybe<Scalars['jsonb']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  organization_id?: InputMaybe<Scalars['uuid']['input']>;
  preview_url?: InputMaybe<Scalars['String']['input']>;
  share_index?: InputMaybe<Scalars['Int']['input']>;
  source_id?: InputMaybe<Scalars['uuid']['input']>;
  transform_config?: InputMaybe<Scalars['jsonb']['input']>;
};

/** aggregate stddev on columns */
export type Origin_Share_Stddev_Fields = {
  __typename?: 'origin_share_stddev_fields';
  share_index?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev() on columns of table "origin.share" */
export type Origin_Share_Stddev_Order_By = {
  share_index?: InputMaybe<Order_By>;
};

/** aggregate stddev_pop on columns */
export type Origin_Share_Stddev_Pop_Fields = {
  __typename?: 'origin_share_stddev_pop_fields';
  share_index?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_pop() on columns of table "origin.share" */
export type Origin_Share_Stddev_Pop_Order_By = {
  share_index?: InputMaybe<Order_By>;
};

/** aggregate stddev_samp on columns */
export type Origin_Share_Stddev_Samp_Fields = {
  __typename?: 'origin_share_stddev_samp_fields';
  share_index?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_samp() on columns of table "origin.share" */
export type Origin_Share_Stddev_Samp_Order_By = {
  share_index?: InputMaybe<Order_By>;
};

/** Streaming cursor of the table "origin_share" */
export type Origin_Share_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Origin_Share_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Origin_Share_Stream_Cursor_Value_Input = {
  id?: InputMaybe<Scalars['uuid']['input']>;
  location?: InputMaybe<Scalars['jsonb']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  organization_id?: InputMaybe<Scalars['uuid']['input']>;
  preview_url?: InputMaybe<Scalars['String']['input']>;
  share_index?: InputMaybe<Scalars['Int']['input']>;
  source_id?: InputMaybe<Scalars['uuid']['input']>;
  transform_config?: InputMaybe<Scalars['jsonb']['input']>;
};

/** aggregate sum on columns */
export type Origin_Share_Sum_Fields = {
  __typename?: 'origin_share_sum_fields';
  share_index?: Maybe<Scalars['Int']['output']>;
};

/** order by sum() on columns of table "origin.share" */
export type Origin_Share_Sum_Order_By = {
  share_index?: InputMaybe<Order_By>;
};

/** update columns of table "origin.share" */
export enum Origin_Share_Update_Column {
  /** column name */
  Id = 'id',
  /** column name */
  Location = 'location',
  /** column name */
  Name = 'name',
  /** column name */
  OrganizationId = 'organization_id',
  /** column name */
  PreviewUrl = 'preview_url',
  /** column name */
  ShareIndex = 'share_index',
  /** column name */
  SourceId = 'source_id',
  /** column name */
  TransformConfig = 'transform_config',
}

export type Origin_Share_Updates = {
  /** append existing jsonb value of filtered columns with new jsonb value */
  _append?: InputMaybe<Origin_Share_Append_Input>;
  /** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
  _delete_at_path?: InputMaybe<Origin_Share_Delete_At_Path_Input>;
  /** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
  _delete_elem?: InputMaybe<Origin_Share_Delete_Elem_Input>;
  /** delete key/value pair or string element. key/value pairs are matched based on their key value */
  _delete_key?: InputMaybe<Origin_Share_Delete_Key_Input>;
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Origin_Share_Inc_Input>;
  /** prepend existing jsonb value of filtered columns with new jsonb value */
  _prepend?: InputMaybe<Origin_Share_Prepend_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Origin_Share_Set_Input>;
  /** filter the rows which have to be updated */
  where: Origin_Share_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Origin_Share_Var_Pop_Fields = {
  __typename?: 'origin_share_var_pop_fields';
  share_index?: Maybe<Scalars['Float']['output']>;
};

/** order by var_pop() on columns of table "origin.share" */
export type Origin_Share_Var_Pop_Order_By = {
  share_index?: InputMaybe<Order_By>;
};

/** aggregate var_samp on columns */
export type Origin_Share_Var_Samp_Fields = {
  __typename?: 'origin_share_var_samp_fields';
  share_index?: Maybe<Scalars['Float']['output']>;
};

/** order by var_samp() on columns of table "origin.share" */
export type Origin_Share_Var_Samp_Order_By = {
  share_index?: InputMaybe<Order_By>;
};

/** aggregate variance on columns */
export type Origin_Share_Variance_Fields = {
  __typename?: 'origin_share_variance_fields';
  share_index?: Maybe<Scalars['Float']['output']>;
};

/** order by variance() on columns of table "origin.share" */
export type Origin_Share_Variance_Order_By = {
  share_index?: InputMaybe<Order_By>;
};

/** columns and relationships of "origin.snapshot" */
export type Origin_Snapshot = {
  __typename?: 'origin_snapshot';
  created_at: Scalars['timestamptz']['output'];
  id: Scalars['uuid']['output'];
  /** An object relationship */
  organization: Origin_Organization;
  organization_id: Scalars['uuid']['output'];
  owner_id: Scalars['uuid']['output'];
  /** An object relationship */
  share: Origin_Share;
  share_id: Scalars['uuid']['output'];
  storage_connection_info?: Maybe<Scalars['jsonb']['output']>;
  transform_config: Scalars['jsonb']['output'];
  updated_at: Scalars['timestamptz']['output'];
};

/** columns and relationships of "origin.snapshot" */
export type Origin_SnapshotStorage_Connection_InfoArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};

/** columns and relationships of "origin.snapshot" */
export type Origin_SnapshotTransform_ConfigArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};

/** aggregated selection of "origin.snapshot" */
export type Origin_Snapshot_Aggregate = {
  __typename?: 'origin_snapshot_aggregate';
  aggregate?: Maybe<Origin_Snapshot_Aggregate_Fields>;
  nodes: Array<Origin_Snapshot>;
};

export type Origin_Snapshot_Aggregate_Bool_Exp = {
  count?: InputMaybe<Origin_Snapshot_Aggregate_Bool_Exp_Count>;
};

export type Origin_Snapshot_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Origin_Snapshot_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Origin_Snapshot_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "origin.snapshot" */
export type Origin_Snapshot_Aggregate_Fields = {
  __typename?: 'origin_snapshot_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Origin_Snapshot_Max_Fields>;
  min?: Maybe<Origin_Snapshot_Min_Fields>;
};

/** aggregate fields of "origin.snapshot" */
export type Origin_Snapshot_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Origin_Snapshot_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "origin.snapshot" */
export type Origin_Snapshot_Aggregate_Order_By = {
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Origin_Snapshot_Max_Order_By>;
  min?: InputMaybe<Origin_Snapshot_Min_Order_By>;
};

/** append existing jsonb value of filtered columns with new jsonb value */
export type Origin_Snapshot_Append_Input = {
  storage_connection_info?: InputMaybe<Scalars['jsonb']['input']>;
  transform_config?: InputMaybe<Scalars['jsonb']['input']>;
};

/** input type for inserting array relation for remote table "origin.snapshot" */
export type Origin_Snapshot_Arr_Rel_Insert_Input = {
  data: Array<Origin_Snapshot_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Origin_Snapshot_On_Conflict>;
};

/** Boolean expression to filter rows from the table "origin.snapshot". All fields are combined with a logical 'AND'. */
export type Origin_Snapshot_Bool_Exp = {
  _and?: InputMaybe<Array<Origin_Snapshot_Bool_Exp>>;
  _not?: InputMaybe<Origin_Snapshot_Bool_Exp>;
  _or?: InputMaybe<Array<Origin_Snapshot_Bool_Exp>>;
  created_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  organization?: InputMaybe<Origin_Organization_Bool_Exp>;
  organization_id?: InputMaybe<Uuid_Comparison_Exp>;
  owner_id?: InputMaybe<Uuid_Comparison_Exp>;
  share?: InputMaybe<Origin_Share_Bool_Exp>;
  share_id?: InputMaybe<Uuid_Comparison_Exp>;
  storage_connection_info?: InputMaybe<Jsonb_Comparison_Exp>;
  transform_config?: InputMaybe<Jsonb_Comparison_Exp>;
  updated_at?: InputMaybe<Timestamptz_Comparison_Exp>;
};

/** unique or primary key constraints on table "origin.snapshot" */
export enum Origin_Snapshot_Constraint {
  /** unique or primary key constraint on columns "id" */
  SnapshotPkey = 'snapshot_pkey',
}

/** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
export type Origin_Snapshot_Delete_At_Path_Input = {
  storage_connection_info?: InputMaybe<Array<Scalars['String']['input']>>;
  transform_config?: InputMaybe<Array<Scalars['String']['input']>>;
};

/** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
export type Origin_Snapshot_Delete_Elem_Input = {
  storage_connection_info?: InputMaybe<Scalars['Int']['input']>;
  transform_config?: InputMaybe<Scalars['Int']['input']>;
};

/** delete key/value pair or string element. key/value pairs are matched based on their key value */
export type Origin_Snapshot_Delete_Key_Input = {
  storage_connection_info?: InputMaybe<Scalars['String']['input']>;
  transform_config?: InputMaybe<Scalars['String']['input']>;
};

/** input type for inserting data into table "origin.snapshot" */
export type Origin_Snapshot_Insert_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  organization?: InputMaybe<Origin_Organization_Obj_Rel_Insert_Input>;
  organization_id?: InputMaybe<Scalars['uuid']['input']>;
  owner_id?: InputMaybe<Scalars['uuid']['input']>;
  share?: InputMaybe<Origin_Share_Obj_Rel_Insert_Input>;
  share_id?: InputMaybe<Scalars['uuid']['input']>;
  storage_connection_info?: InputMaybe<Scalars['jsonb']['input']>;
  transform_config?: InputMaybe<Scalars['jsonb']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate max on columns */
export type Origin_Snapshot_Max_Fields = {
  __typename?: 'origin_snapshot_max_fields';
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  organization_id?: Maybe<Scalars['uuid']['output']>;
  owner_id?: Maybe<Scalars['uuid']['output']>;
  share_id?: Maybe<Scalars['uuid']['output']>;
  updated_at?: Maybe<Scalars['timestamptz']['output']>;
};

/** order by max() on columns of table "origin.snapshot" */
export type Origin_Snapshot_Max_Order_By = {
  created_at?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  organization_id?: InputMaybe<Order_By>;
  owner_id?: InputMaybe<Order_By>;
  share_id?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Origin_Snapshot_Min_Fields = {
  __typename?: 'origin_snapshot_min_fields';
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  organization_id?: Maybe<Scalars['uuid']['output']>;
  owner_id?: Maybe<Scalars['uuid']['output']>;
  share_id?: Maybe<Scalars['uuid']['output']>;
  updated_at?: Maybe<Scalars['timestamptz']['output']>;
};

/** order by min() on columns of table "origin.snapshot" */
export type Origin_Snapshot_Min_Order_By = {
  created_at?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  organization_id?: InputMaybe<Order_By>;
  owner_id?: InputMaybe<Order_By>;
  share_id?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "origin.snapshot" */
export type Origin_Snapshot_Mutation_Response = {
  __typename?: 'origin_snapshot_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Origin_Snapshot>;
};

/** on_conflict condition type for table "origin.snapshot" */
export type Origin_Snapshot_On_Conflict = {
  constraint: Origin_Snapshot_Constraint;
  update_columns?: Array<Origin_Snapshot_Update_Column>;
  where?: InputMaybe<Origin_Snapshot_Bool_Exp>;
};

/** Ordering options when selecting data from "origin.snapshot". */
export type Origin_Snapshot_Order_By = {
  created_at?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  organization?: InputMaybe<Origin_Organization_Order_By>;
  organization_id?: InputMaybe<Order_By>;
  owner_id?: InputMaybe<Order_By>;
  share?: InputMaybe<Origin_Share_Order_By>;
  share_id?: InputMaybe<Order_By>;
  storage_connection_info?: InputMaybe<Order_By>;
  transform_config?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
};

/** primary key columns input for table: origin.snapshot */
export type Origin_Snapshot_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** prepend existing jsonb value of filtered columns with new jsonb value */
export type Origin_Snapshot_Prepend_Input = {
  storage_connection_info?: InputMaybe<Scalars['jsonb']['input']>;
  transform_config?: InputMaybe<Scalars['jsonb']['input']>;
};

/** select columns of table "origin.snapshot" */
export enum Origin_Snapshot_Select_Column {
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  Id = 'id',
  /** column name */
  OrganizationId = 'organization_id',
  /** column name */
  OwnerId = 'owner_id',
  /** column name */
  ShareId = 'share_id',
  /** column name */
  StorageConnectionInfo = 'storage_connection_info',
  /** column name */
  TransformConfig = 'transform_config',
  /** column name */
  UpdatedAt = 'updated_at',
}

/** input type for updating data in table "origin.snapshot" */
export type Origin_Snapshot_Set_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  organization_id?: InputMaybe<Scalars['uuid']['input']>;
  owner_id?: InputMaybe<Scalars['uuid']['input']>;
  share_id?: InputMaybe<Scalars['uuid']['input']>;
  storage_connection_info?: InputMaybe<Scalars['jsonb']['input']>;
  transform_config?: InputMaybe<Scalars['jsonb']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** Streaming cursor of the table "origin_snapshot" */
export type Origin_Snapshot_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Origin_Snapshot_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Origin_Snapshot_Stream_Cursor_Value_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  organization_id?: InputMaybe<Scalars['uuid']['input']>;
  owner_id?: InputMaybe<Scalars['uuid']['input']>;
  share_id?: InputMaybe<Scalars['uuid']['input']>;
  storage_connection_info?: InputMaybe<Scalars['jsonb']['input']>;
  transform_config?: InputMaybe<Scalars['jsonb']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** update columns of table "origin.snapshot" */
export enum Origin_Snapshot_Update_Column {
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  Id = 'id',
  /** column name */
  OrganizationId = 'organization_id',
  /** column name */
  OwnerId = 'owner_id',
  /** column name */
  ShareId = 'share_id',
  /** column name */
  StorageConnectionInfo = 'storage_connection_info',
  /** column name */
  TransformConfig = 'transform_config',
  /** column name */
  UpdatedAt = 'updated_at',
}

export type Origin_Snapshot_Updates = {
  /** append existing jsonb value of filtered columns with new jsonb value */
  _append?: InputMaybe<Origin_Snapshot_Append_Input>;
  /** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
  _delete_at_path?: InputMaybe<Origin_Snapshot_Delete_At_Path_Input>;
  /** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
  _delete_elem?: InputMaybe<Origin_Snapshot_Delete_Elem_Input>;
  /** delete key/value pair or string element. key/value pairs are matched based on their key value */
  _delete_key?: InputMaybe<Origin_Snapshot_Delete_Key_Input>;
  /** prepend existing jsonb value of filtered columns with new jsonb value */
  _prepend?: InputMaybe<Origin_Snapshot_Prepend_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Origin_Snapshot_Set_Input>;
  /** filter the rows which have to be updated */
  where: Origin_Snapshot_Bool_Exp;
};

/** columns and relationships of "origin.source" */
export type Origin_Source = {
  __typename?: 'origin_source';
  created_at: Scalars['timestamptz']['output'];
  /** An object relationship */
  credential?: Maybe<Origin_Credential>;
  credential_id?: Maybe<Scalars['uuid']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  id: Scalars['uuid']['output'];
  location?: Maybe<Scalars['jsonb']['output']>;
  name: Scalars['String']['output'];
  /** An object relationship */
  organization: Origin_Organization;
  organization_id: Scalars['uuid']['output'];
  /** An object relationship */
  owner: Origin_User;
  owner_id: Scalars['uuid']['output'];
  /** An array relationship */
  shares: Array<Origin_Share>;
  /** An aggregate relationship */
  shares_aggregate: Origin_Share_Aggregate;
  size?: Maybe<Scalars['bigint']['output']>;
  storage_connection_info: Scalars['jsonb']['output'];
  storage_type: Scalars['String']['output'];
  type: Scalars['String']['output'];
  updated_at: Scalars['timestamptz']['output'];
};

/** columns and relationships of "origin.source" */
export type Origin_SourceLocationArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};

/** columns and relationships of "origin.source" */
export type Origin_SourceSharesArgs = {
  distinct_on?: InputMaybe<Array<Origin_Share_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Share_Order_By>>;
  where?: InputMaybe<Origin_Share_Bool_Exp>;
};

/** columns and relationships of "origin.source" */
export type Origin_SourceShares_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Origin_Share_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Share_Order_By>>;
  where?: InputMaybe<Origin_Share_Bool_Exp>;
};

/** columns and relationships of "origin.source" */
export type Origin_SourceStorage_Connection_InfoArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};

/** aggregated selection of "origin.source" */
export type Origin_Source_Aggregate = {
  __typename?: 'origin_source_aggregate';
  aggregate?: Maybe<Origin_Source_Aggregate_Fields>;
  nodes: Array<Origin_Source>;
};

export type Origin_Source_Aggregate_Bool_Exp = {
  count?: InputMaybe<Origin_Source_Aggregate_Bool_Exp_Count>;
};

export type Origin_Source_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Origin_Source_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Origin_Source_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "origin.source" */
export type Origin_Source_Aggregate_Fields = {
  __typename?: 'origin_source_aggregate_fields';
  avg?: Maybe<Origin_Source_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Origin_Source_Max_Fields>;
  min?: Maybe<Origin_Source_Min_Fields>;
  stddev?: Maybe<Origin_Source_Stddev_Fields>;
  stddev_pop?: Maybe<Origin_Source_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Origin_Source_Stddev_Samp_Fields>;
  sum?: Maybe<Origin_Source_Sum_Fields>;
  var_pop?: Maybe<Origin_Source_Var_Pop_Fields>;
  var_samp?: Maybe<Origin_Source_Var_Samp_Fields>;
  variance?: Maybe<Origin_Source_Variance_Fields>;
};

/** aggregate fields of "origin.source" */
export type Origin_Source_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Origin_Source_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "origin.source" */
export type Origin_Source_Aggregate_Order_By = {
  avg?: InputMaybe<Origin_Source_Avg_Order_By>;
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Origin_Source_Max_Order_By>;
  min?: InputMaybe<Origin_Source_Min_Order_By>;
  stddev?: InputMaybe<Origin_Source_Stddev_Order_By>;
  stddev_pop?: InputMaybe<Origin_Source_Stddev_Pop_Order_By>;
  stddev_samp?: InputMaybe<Origin_Source_Stddev_Samp_Order_By>;
  sum?: InputMaybe<Origin_Source_Sum_Order_By>;
  var_pop?: InputMaybe<Origin_Source_Var_Pop_Order_By>;
  var_samp?: InputMaybe<Origin_Source_Var_Samp_Order_By>;
  variance?: InputMaybe<Origin_Source_Variance_Order_By>;
};

/** append existing jsonb value of filtered columns with new jsonb value */
export type Origin_Source_Append_Input = {
  location?: InputMaybe<Scalars['jsonb']['input']>;
  storage_connection_info?: InputMaybe<Scalars['jsonb']['input']>;
};

/** input type for inserting array relation for remote table "origin.source" */
export type Origin_Source_Arr_Rel_Insert_Input = {
  data: Array<Origin_Source_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Origin_Source_On_Conflict>;
};

/** aggregate avg on columns */
export type Origin_Source_Avg_Fields = {
  __typename?: 'origin_source_avg_fields';
  size?: Maybe<Scalars['Float']['output']>;
};

/** order by avg() on columns of table "origin.source" */
export type Origin_Source_Avg_Order_By = {
  size?: InputMaybe<Order_By>;
};

/** Boolean expression to filter rows from the table "origin.source". All fields are combined with a logical 'AND'. */
export type Origin_Source_Bool_Exp = {
  _and?: InputMaybe<Array<Origin_Source_Bool_Exp>>;
  _not?: InputMaybe<Origin_Source_Bool_Exp>;
  _or?: InputMaybe<Array<Origin_Source_Bool_Exp>>;
  created_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  credential?: InputMaybe<Origin_Credential_Bool_Exp>;
  credential_id?: InputMaybe<Uuid_Comparison_Exp>;
  description?: InputMaybe<String_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  location?: InputMaybe<Jsonb_Comparison_Exp>;
  name?: InputMaybe<String_Comparison_Exp>;
  organization?: InputMaybe<Origin_Organization_Bool_Exp>;
  organization_id?: InputMaybe<Uuid_Comparison_Exp>;
  owner?: InputMaybe<Origin_User_Bool_Exp>;
  owner_id?: InputMaybe<Uuid_Comparison_Exp>;
  shares?: InputMaybe<Origin_Share_Bool_Exp>;
  shares_aggregate?: InputMaybe<Origin_Share_Aggregate_Bool_Exp>;
  size?: InputMaybe<Bigint_Comparison_Exp>;
  storage_connection_info?: InputMaybe<Jsonb_Comparison_Exp>;
  storage_type?: InputMaybe<String_Comparison_Exp>;
  type?: InputMaybe<String_Comparison_Exp>;
  updated_at?: InputMaybe<Timestamptz_Comparison_Exp>;
};

/** unique or primary key constraints on table "origin.source" */
export enum Origin_Source_Constraint {
  /** unique or primary key constraint on columns "name" */
  SourceNameKey = 'source_name_key',
  /** unique or primary key constraint on columns "id" */
  SourcePkey = 'source_pkey',
}

/** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
export type Origin_Source_Delete_At_Path_Input = {
  location?: InputMaybe<Array<Scalars['String']['input']>>;
  storage_connection_info?: InputMaybe<Array<Scalars['String']['input']>>;
};

/** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
export type Origin_Source_Delete_Elem_Input = {
  location?: InputMaybe<Scalars['Int']['input']>;
  storage_connection_info?: InputMaybe<Scalars['Int']['input']>;
};

/** delete key/value pair or string element. key/value pairs are matched based on their key value */
export type Origin_Source_Delete_Key_Input = {
  location?: InputMaybe<Scalars['String']['input']>;
  storage_connection_info?: InputMaybe<Scalars['String']['input']>;
};

/** input type for incrementing numeric columns in table "origin.source" */
export type Origin_Source_Inc_Input = {
  size?: InputMaybe<Scalars['bigint']['input']>;
};

/** input type for inserting data into table "origin.source" */
export type Origin_Source_Insert_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  credential?: InputMaybe<Origin_Credential_Obj_Rel_Insert_Input>;
  credential_id?: InputMaybe<Scalars['uuid']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  location?: InputMaybe<Scalars['jsonb']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  organization?: InputMaybe<Origin_Organization_Obj_Rel_Insert_Input>;
  organization_id?: InputMaybe<Scalars['uuid']['input']>;
  owner?: InputMaybe<Origin_User_Obj_Rel_Insert_Input>;
  owner_id?: InputMaybe<Scalars['uuid']['input']>;
  shares?: InputMaybe<Origin_Share_Arr_Rel_Insert_Input>;
  size?: InputMaybe<Scalars['bigint']['input']>;
  storage_connection_info?: InputMaybe<Scalars['jsonb']['input']>;
  storage_type?: InputMaybe<Scalars['String']['input']>;
  type?: InputMaybe<Scalars['String']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate max on columns */
export type Origin_Source_Max_Fields = {
  __typename?: 'origin_source_max_fields';
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  credential_id?: Maybe<Scalars['uuid']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  organization_id?: Maybe<Scalars['uuid']['output']>;
  owner_id?: Maybe<Scalars['uuid']['output']>;
  size?: Maybe<Scalars['bigint']['output']>;
  storage_type?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['String']['output']>;
  updated_at?: Maybe<Scalars['timestamptz']['output']>;
};

/** order by max() on columns of table "origin.source" */
export type Origin_Source_Max_Order_By = {
  created_at?: InputMaybe<Order_By>;
  credential_id?: InputMaybe<Order_By>;
  description?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  organization_id?: InputMaybe<Order_By>;
  owner_id?: InputMaybe<Order_By>;
  size?: InputMaybe<Order_By>;
  storage_type?: InputMaybe<Order_By>;
  type?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Origin_Source_Min_Fields = {
  __typename?: 'origin_source_min_fields';
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  credential_id?: Maybe<Scalars['uuid']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  organization_id?: Maybe<Scalars['uuid']['output']>;
  owner_id?: Maybe<Scalars['uuid']['output']>;
  size?: Maybe<Scalars['bigint']['output']>;
  storage_type?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['String']['output']>;
  updated_at?: Maybe<Scalars['timestamptz']['output']>;
};

/** order by min() on columns of table "origin.source" */
export type Origin_Source_Min_Order_By = {
  created_at?: InputMaybe<Order_By>;
  credential_id?: InputMaybe<Order_By>;
  description?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  organization_id?: InputMaybe<Order_By>;
  owner_id?: InputMaybe<Order_By>;
  size?: InputMaybe<Order_By>;
  storage_type?: InputMaybe<Order_By>;
  type?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "origin.source" */
export type Origin_Source_Mutation_Response = {
  __typename?: 'origin_source_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Origin_Source>;
};

/** input type for inserting object relation for remote table "origin.source" */
export type Origin_Source_Obj_Rel_Insert_Input = {
  data: Origin_Source_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<Origin_Source_On_Conflict>;
};

/** on_conflict condition type for table "origin.source" */
export type Origin_Source_On_Conflict = {
  constraint: Origin_Source_Constraint;
  update_columns?: Array<Origin_Source_Update_Column>;
  where?: InputMaybe<Origin_Source_Bool_Exp>;
};

/** Ordering options when selecting data from "origin.source". */
export type Origin_Source_Order_By = {
  created_at?: InputMaybe<Order_By>;
  credential?: InputMaybe<Origin_Credential_Order_By>;
  credential_id?: InputMaybe<Order_By>;
  description?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  location?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  organization?: InputMaybe<Origin_Organization_Order_By>;
  organization_id?: InputMaybe<Order_By>;
  owner?: InputMaybe<Origin_User_Order_By>;
  owner_id?: InputMaybe<Order_By>;
  shares_aggregate?: InputMaybe<Origin_Share_Aggregate_Order_By>;
  size?: InputMaybe<Order_By>;
  storage_connection_info?: InputMaybe<Order_By>;
  storage_type?: InputMaybe<Order_By>;
  type?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
};

/** primary key columns input for table: origin.source */
export type Origin_Source_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** prepend existing jsonb value of filtered columns with new jsonb value */
export type Origin_Source_Prepend_Input = {
  location?: InputMaybe<Scalars['jsonb']['input']>;
  storage_connection_info?: InputMaybe<Scalars['jsonb']['input']>;
};

/** select columns of table "origin.source" */
export enum Origin_Source_Select_Column {
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  CredentialId = 'credential_id',
  /** column name */
  Description = 'description',
  /** column name */
  Id = 'id',
  /** column name */
  Location = 'location',
  /** column name */
  Name = 'name',
  /** column name */
  OrganizationId = 'organization_id',
  /** column name */
  OwnerId = 'owner_id',
  /** column name */
  Size = 'size',
  /** column name */
  StorageConnectionInfo = 'storage_connection_info',
  /** column name */
  StorageType = 'storage_type',
  /** column name */
  Type = 'type',
  /** column name */
  UpdatedAt = 'updated_at',
}

/** input type for updating data in table "origin.source" */
export type Origin_Source_Set_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  credential_id?: InputMaybe<Scalars['uuid']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  location?: InputMaybe<Scalars['jsonb']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  organization_id?: InputMaybe<Scalars['uuid']['input']>;
  owner_id?: InputMaybe<Scalars['uuid']['input']>;
  size?: InputMaybe<Scalars['bigint']['input']>;
  storage_connection_info?: InputMaybe<Scalars['jsonb']['input']>;
  storage_type?: InputMaybe<Scalars['String']['input']>;
  type?: InputMaybe<Scalars['String']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate stddev on columns */
export type Origin_Source_Stddev_Fields = {
  __typename?: 'origin_source_stddev_fields';
  size?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev() on columns of table "origin.source" */
export type Origin_Source_Stddev_Order_By = {
  size?: InputMaybe<Order_By>;
};

/** aggregate stddev_pop on columns */
export type Origin_Source_Stddev_Pop_Fields = {
  __typename?: 'origin_source_stddev_pop_fields';
  size?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_pop() on columns of table "origin.source" */
export type Origin_Source_Stddev_Pop_Order_By = {
  size?: InputMaybe<Order_By>;
};

/** aggregate stddev_samp on columns */
export type Origin_Source_Stddev_Samp_Fields = {
  __typename?: 'origin_source_stddev_samp_fields';
  size?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_samp() on columns of table "origin.source" */
export type Origin_Source_Stddev_Samp_Order_By = {
  size?: InputMaybe<Order_By>;
};

/** Streaming cursor of the table "origin_source" */
export type Origin_Source_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Origin_Source_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Origin_Source_Stream_Cursor_Value_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  credential_id?: InputMaybe<Scalars['uuid']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  location?: InputMaybe<Scalars['jsonb']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  organization_id?: InputMaybe<Scalars['uuid']['input']>;
  owner_id?: InputMaybe<Scalars['uuid']['input']>;
  size?: InputMaybe<Scalars['bigint']['input']>;
  storage_connection_info?: InputMaybe<Scalars['jsonb']['input']>;
  storage_type?: InputMaybe<Scalars['String']['input']>;
  type?: InputMaybe<Scalars['String']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate sum on columns */
export type Origin_Source_Sum_Fields = {
  __typename?: 'origin_source_sum_fields';
  size?: Maybe<Scalars['bigint']['output']>;
};

/** order by sum() on columns of table "origin.source" */
export type Origin_Source_Sum_Order_By = {
  size?: InputMaybe<Order_By>;
};

/** update columns of table "origin.source" */
export enum Origin_Source_Update_Column {
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  CredentialId = 'credential_id',
  /** column name */
  Description = 'description',
  /** column name */
  Id = 'id',
  /** column name */
  Location = 'location',
  /** column name */
  Name = 'name',
  /** column name */
  OrganizationId = 'organization_id',
  /** column name */
  OwnerId = 'owner_id',
  /** column name */
  Size = 'size',
  /** column name */
  StorageConnectionInfo = 'storage_connection_info',
  /** column name */
  StorageType = 'storage_type',
  /** column name */
  Type = 'type',
  /** column name */
  UpdatedAt = 'updated_at',
}

export type Origin_Source_Updates = {
  /** append existing jsonb value of filtered columns with new jsonb value */
  _append?: InputMaybe<Origin_Source_Append_Input>;
  /** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
  _delete_at_path?: InputMaybe<Origin_Source_Delete_At_Path_Input>;
  /** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
  _delete_elem?: InputMaybe<Origin_Source_Delete_Elem_Input>;
  /** delete key/value pair or string element. key/value pairs are matched based on their key value */
  _delete_key?: InputMaybe<Origin_Source_Delete_Key_Input>;
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Origin_Source_Inc_Input>;
  /** prepend existing jsonb value of filtered columns with new jsonb value */
  _prepend?: InputMaybe<Origin_Source_Prepend_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Origin_Source_Set_Input>;
  /** filter the rows which have to be updated */
  where: Origin_Source_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Origin_Source_Var_Pop_Fields = {
  __typename?: 'origin_source_var_pop_fields';
  size?: Maybe<Scalars['Float']['output']>;
};

/** order by var_pop() on columns of table "origin.source" */
export type Origin_Source_Var_Pop_Order_By = {
  size?: InputMaybe<Order_By>;
};

/** aggregate var_samp on columns */
export type Origin_Source_Var_Samp_Fields = {
  __typename?: 'origin_source_var_samp_fields';
  size?: Maybe<Scalars['Float']['output']>;
};

/** order by var_samp() on columns of table "origin.source" */
export type Origin_Source_Var_Samp_Order_By = {
  size?: InputMaybe<Order_By>;
};

/** aggregate variance on columns */
export type Origin_Source_Variance_Fields = {
  __typename?: 'origin_source_variance_fields';
  size?: Maybe<Scalars['Float']['output']>;
};

/** order by variance() on columns of table "origin.source" */
export type Origin_Source_Variance_Order_By = {
  size?: InputMaybe<Order_By>;
};

/** columns and relationships of "origin.user" */
export type Origin_User = {
  __typename?: 'origin_user';
  created_at: Scalars['timestamptz']['output'];
  email: Scalars['String']['output'];
  id: Scalars['uuid']['output'];
  name?: Maybe<Scalars['String']['output']>;
  /** An array relationship */
  sources: Array<Origin_Source>;
  /** An aggregate relationship */
  sources_aggregate: Origin_Source_Aggregate;
  updated_at: Scalars['timestamptz']['output'];
  /** An array relationship */
  user__groups: Array<Origin_User__Group>;
  /** An aggregate relationship */
  user__groups_aggregate: Origin_User__Group_Aggregate;
  /** An array relationship */
  user__organizations: Array<Origin_User__Organization>;
  /** An aggregate relationship */
  user__organizations_aggregate: Origin_User__Organization_Aggregate;
  /** An array relationship */
  user__roles: Array<Origin_User__Role>;
  /** An aggregate relationship */
  user__roles_aggregate: Origin_User__Role_Aggregate;
  /** An array relationship */
  user__shares: Array<Origin_User__Share>;
  /** An aggregate relationship */
  user__shares_aggregate: Origin_User__Share_Aggregate;
};

/** columns and relationships of "origin.user" */
export type Origin_UserSourcesArgs = {
  distinct_on?: InputMaybe<Array<Origin_Source_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Source_Order_By>>;
  where?: InputMaybe<Origin_Source_Bool_Exp>;
};

/** columns and relationships of "origin.user" */
export type Origin_UserSources_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Origin_Source_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Source_Order_By>>;
  where?: InputMaybe<Origin_Source_Bool_Exp>;
};

/** columns and relationships of "origin.user" */
export type Origin_UserUser__GroupsArgs = {
  distinct_on?: InputMaybe<Array<Origin_User__Group_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_User__Group_Order_By>>;
  where?: InputMaybe<Origin_User__Group_Bool_Exp>;
};

/** columns and relationships of "origin.user" */
export type Origin_UserUser__Groups_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Origin_User__Group_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_User__Group_Order_By>>;
  where?: InputMaybe<Origin_User__Group_Bool_Exp>;
};

/** columns and relationships of "origin.user" */
export type Origin_UserUser__OrganizationsArgs = {
  distinct_on?: InputMaybe<Array<Origin_User__Organization_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_User__Organization_Order_By>>;
  where?: InputMaybe<Origin_User__Organization_Bool_Exp>;
};

/** columns and relationships of "origin.user" */
export type Origin_UserUser__Organizations_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Origin_User__Organization_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_User__Organization_Order_By>>;
  where?: InputMaybe<Origin_User__Organization_Bool_Exp>;
};

/** columns and relationships of "origin.user" */
export type Origin_UserUser__RolesArgs = {
  distinct_on?: InputMaybe<Array<Origin_User__Role_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_User__Role_Order_By>>;
  where?: InputMaybe<Origin_User__Role_Bool_Exp>;
};

/** columns and relationships of "origin.user" */
export type Origin_UserUser__Roles_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Origin_User__Role_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_User__Role_Order_By>>;
  where?: InputMaybe<Origin_User__Role_Bool_Exp>;
};

/** columns and relationships of "origin.user" */
export type Origin_UserUser__SharesArgs = {
  distinct_on?: InputMaybe<Array<Origin_User__Share_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_User__Share_Order_By>>;
  where?: InputMaybe<Origin_User__Share_Bool_Exp>;
};

/** columns and relationships of "origin.user" */
export type Origin_UserUser__Shares_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Origin_User__Share_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_User__Share_Order_By>>;
  where?: InputMaybe<Origin_User__Share_Bool_Exp>;
};

/** columns and relationships of "origin.user__group" */
export type Origin_User__Group = {
  __typename?: 'origin_user__group';
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  /** An object relationship */
  group: Origin_Group;
  group_id: Scalars['uuid']['output'];
  id: Scalars['uuid']['output'];
  updated_at?: Maybe<Scalars['timestamptz']['output']>;
  /** An object relationship */
  user: Origin_User;
  user_id: Scalars['uuid']['output'];
};

/** aggregated selection of "origin.user__group" */
export type Origin_User__Group_Aggregate = {
  __typename?: 'origin_user__group_aggregate';
  aggregate?: Maybe<Origin_User__Group_Aggregate_Fields>;
  nodes: Array<Origin_User__Group>;
};

export type Origin_User__Group_Aggregate_Bool_Exp = {
  count?: InputMaybe<Origin_User__Group_Aggregate_Bool_Exp_Count>;
};

export type Origin_User__Group_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Origin_User__Group_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Origin_User__Group_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "origin.user__group" */
export type Origin_User__Group_Aggregate_Fields = {
  __typename?: 'origin_user__group_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Origin_User__Group_Max_Fields>;
  min?: Maybe<Origin_User__Group_Min_Fields>;
};

/** aggregate fields of "origin.user__group" */
export type Origin_User__Group_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Origin_User__Group_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "origin.user__group" */
export type Origin_User__Group_Aggregate_Order_By = {
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Origin_User__Group_Max_Order_By>;
  min?: InputMaybe<Origin_User__Group_Min_Order_By>;
};

/** input type for inserting array relation for remote table "origin.user__group" */
export type Origin_User__Group_Arr_Rel_Insert_Input = {
  data: Array<Origin_User__Group_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Origin_User__Group_On_Conflict>;
};

/** Boolean expression to filter rows from the table "origin.user__group". All fields are combined with a logical 'AND'. */
export type Origin_User__Group_Bool_Exp = {
  _and?: InputMaybe<Array<Origin_User__Group_Bool_Exp>>;
  _not?: InputMaybe<Origin_User__Group_Bool_Exp>;
  _or?: InputMaybe<Array<Origin_User__Group_Bool_Exp>>;
  created_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  group?: InputMaybe<Origin_Group_Bool_Exp>;
  group_id?: InputMaybe<Uuid_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  updated_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  user?: InputMaybe<Origin_User_Bool_Exp>;
  user_id?: InputMaybe<Uuid_Comparison_Exp>;
};

/** unique or primary key constraints on table "origin.user__group" */
export enum Origin_User__Group_Constraint {
  /** unique or primary key constraint on columns "id" */
  UserGroupPkey = 'user__group_pkey',
  /** unique or primary key constraint on columns "user_id", "group_id" */
  UserGroupUserIdGroupIdKey = 'user__group_user_id_group_id_key',
}

/** input type for inserting data into table "origin.user__group" */
export type Origin_User__Group_Insert_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  group?: InputMaybe<Origin_Group_Obj_Rel_Insert_Input>;
  group_id?: InputMaybe<Scalars['uuid']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
  user?: InputMaybe<Origin_User_Obj_Rel_Insert_Input>;
  user_id?: InputMaybe<Scalars['uuid']['input']>;
};

/** aggregate max on columns */
export type Origin_User__Group_Max_Fields = {
  __typename?: 'origin_user__group_max_fields';
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  group_id?: Maybe<Scalars['uuid']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  updated_at?: Maybe<Scalars['timestamptz']['output']>;
  user_id?: Maybe<Scalars['uuid']['output']>;
};

/** order by max() on columns of table "origin.user__group" */
export type Origin_User__Group_Max_Order_By = {
  created_at?: InputMaybe<Order_By>;
  group_id?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
  user_id?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Origin_User__Group_Min_Fields = {
  __typename?: 'origin_user__group_min_fields';
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  group_id?: Maybe<Scalars['uuid']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  updated_at?: Maybe<Scalars['timestamptz']['output']>;
  user_id?: Maybe<Scalars['uuid']['output']>;
};

/** order by min() on columns of table "origin.user__group" */
export type Origin_User__Group_Min_Order_By = {
  created_at?: InputMaybe<Order_By>;
  group_id?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
  user_id?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "origin.user__group" */
export type Origin_User__Group_Mutation_Response = {
  __typename?: 'origin_user__group_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Origin_User__Group>;
};

/** on_conflict condition type for table "origin.user__group" */
export type Origin_User__Group_On_Conflict = {
  constraint: Origin_User__Group_Constraint;
  update_columns?: Array<Origin_User__Group_Update_Column>;
  where?: InputMaybe<Origin_User__Group_Bool_Exp>;
};

/** Ordering options when selecting data from "origin.user__group". */
export type Origin_User__Group_Order_By = {
  created_at?: InputMaybe<Order_By>;
  group?: InputMaybe<Origin_Group_Order_By>;
  group_id?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
  user?: InputMaybe<Origin_User_Order_By>;
  user_id?: InputMaybe<Order_By>;
};

/** primary key columns input for table: origin.user__group */
export type Origin_User__Group_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** select columns of table "origin.user__group" */
export enum Origin_User__Group_Select_Column {
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  GroupId = 'group_id',
  /** column name */
  Id = 'id',
  /** column name */
  UpdatedAt = 'updated_at',
  /** column name */
  UserId = 'user_id',
}

/** input type for updating data in table "origin.user__group" */
export type Origin_User__Group_Set_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  group_id?: InputMaybe<Scalars['uuid']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
  user_id?: InputMaybe<Scalars['uuid']['input']>;
};

/** Streaming cursor of the table "origin_user__group" */
export type Origin_User__Group_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Origin_User__Group_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Origin_User__Group_Stream_Cursor_Value_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  group_id?: InputMaybe<Scalars['uuid']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
  user_id?: InputMaybe<Scalars['uuid']['input']>;
};

/** update columns of table "origin.user__group" */
export enum Origin_User__Group_Update_Column {
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  GroupId = 'group_id',
  /** column name */
  Id = 'id',
  /** column name */
  UpdatedAt = 'updated_at',
  /** column name */
  UserId = 'user_id',
}

export type Origin_User__Group_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Origin_User__Group_Set_Input>;
  /** filter the rows which have to be updated */
  where: Origin_User__Group_Bool_Exp;
};

/** columns and relationships of "origin.user__organization" */
export type Origin_User__Organization = {
  __typename?: 'origin_user__organization';
  created_at: Scalars['timestamptz']['output'];
  external_auth_id: Scalars['String']['output'];
  id: Scalars['uuid']['output'];
  /** An object relationship */
  organization: Origin_Organization;
  organization_id: Scalars['uuid']['output'];
  /** An object relationship */
  user: Origin_User;
  user_id: Scalars['uuid']['output'];
};

/** aggregated selection of "origin.user__organization" */
export type Origin_User__Organization_Aggregate = {
  __typename?: 'origin_user__organization_aggregate';
  aggregate?: Maybe<Origin_User__Organization_Aggregate_Fields>;
  nodes: Array<Origin_User__Organization>;
};

export type Origin_User__Organization_Aggregate_Bool_Exp = {
  count?: InputMaybe<Origin_User__Organization_Aggregate_Bool_Exp_Count>;
};

export type Origin_User__Organization_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Origin_User__Organization_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Origin_User__Organization_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "origin.user__organization" */
export type Origin_User__Organization_Aggregate_Fields = {
  __typename?: 'origin_user__organization_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Origin_User__Organization_Max_Fields>;
  min?: Maybe<Origin_User__Organization_Min_Fields>;
};

/** aggregate fields of "origin.user__organization" */
export type Origin_User__Organization_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Origin_User__Organization_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "origin.user__organization" */
export type Origin_User__Organization_Aggregate_Order_By = {
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Origin_User__Organization_Max_Order_By>;
  min?: InputMaybe<Origin_User__Organization_Min_Order_By>;
};

/** input type for inserting array relation for remote table "origin.user__organization" */
export type Origin_User__Organization_Arr_Rel_Insert_Input = {
  data: Array<Origin_User__Organization_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Origin_User__Organization_On_Conflict>;
};

/** Boolean expression to filter rows from the table "origin.user__organization". All fields are combined with a logical 'AND'. */
export type Origin_User__Organization_Bool_Exp = {
  _and?: InputMaybe<Array<Origin_User__Organization_Bool_Exp>>;
  _not?: InputMaybe<Origin_User__Organization_Bool_Exp>;
  _or?: InputMaybe<Array<Origin_User__Organization_Bool_Exp>>;
  created_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  external_auth_id?: InputMaybe<String_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  organization?: InputMaybe<Origin_Organization_Bool_Exp>;
  organization_id?: InputMaybe<Uuid_Comparison_Exp>;
  user?: InputMaybe<Origin_User_Bool_Exp>;
  user_id?: InputMaybe<Uuid_Comparison_Exp>;
};

/** unique or primary key constraints on table "origin.user__organization" */
export enum Origin_User__Organization_Constraint {
  /** unique or primary key constraint on columns "external_auth_id" */
  UserOrganizationExternalAuthIdKey = 'user__organization_external_auth_id_key',
  /** unique or primary key constraint on columns "user_id", "organization_id" */
  UserOrganizationOrganizationIdUserIdKey = 'user__organization_organization_id_user_id_key',
  /** unique or primary key constraint on columns "id" */
  UserOrganizationPkey = 'user__organization_pkey',
}

/** input type for inserting data into table "origin.user__organization" */
export type Origin_User__Organization_Insert_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  external_auth_id?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  organization?: InputMaybe<Origin_Organization_Obj_Rel_Insert_Input>;
  organization_id?: InputMaybe<Scalars['uuid']['input']>;
  user?: InputMaybe<Origin_User_Obj_Rel_Insert_Input>;
  user_id?: InputMaybe<Scalars['uuid']['input']>;
};

/** aggregate max on columns */
export type Origin_User__Organization_Max_Fields = {
  __typename?: 'origin_user__organization_max_fields';
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  external_auth_id?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  organization_id?: Maybe<Scalars['uuid']['output']>;
  user_id?: Maybe<Scalars['uuid']['output']>;
};

/** order by max() on columns of table "origin.user__organization" */
export type Origin_User__Organization_Max_Order_By = {
  created_at?: InputMaybe<Order_By>;
  external_auth_id?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  organization_id?: InputMaybe<Order_By>;
  user_id?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Origin_User__Organization_Min_Fields = {
  __typename?: 'origin_user__organization_min_fields';
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  external_auth_id?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  organization_id?: Maybe<Scalars['uuid']['output']>;
  user_id?: Maybe<Scalars['uuid']['output']>;
};

/** order by min() on columns of table "origin.user__organization" */
export type Origin_User__Organization_Min_Order_By = {
  created_at?: InputMaybe<Order_By>;
  external_auth_id?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  organization_id?: InputMaybe<Order_By>;
  user_id?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "origin.user__organization" */
export type Origin_User__Organization_Mutation_Response = {
  __typename?: 'origin_user__organization_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Origin_User__Organization>;
};

/** on_conflict condition type for table "origin.user__organization" */
export type Origin_User__Organization_On_Conflict = {
  constraint: Origin_User__Organization_Constraint;
  update_columns?: Array<Origin_User__Organization_Update_Column>;
  where?: InputMaybe<Origin_User__Organization_Bool_Exp>;
};

/** Ordering options when selecting data from "origin.user__organization". */
export type Origin_User__Organization_Order_By = {
  created_at?: InputMaybe<Order_By>;
  external_auth_id?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  organization?: InputMaybe<Origin_Organization_Order_By>;
  organization_id?: InputMaybe<Order_By>;
  user?: InputMaybe<Origin_User_Order_By>;
  user_id?: InputMaybe<Order_By>;
};

/** primary key columns input for table: origin.user__organization */
export type Origin_User__Organization_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** select columns of table "origin.user__organization" */
export enum Origin_User__Organization_Select_Column {
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  ExternalAuthId = 'external_auth_id',
  /** column name */
  Id = 'id',
  /** column name */
  OrganizationId = 'organization_id',
  /** column name */
  UserId = 'user_id',
}

/** input type for updating data in table "origin.user__organization" */
export type Origin_User__Organization_Set_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  external_auth_id?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  organization_id?: InputMaybe<Scalars['uuid']['input']>;
  user_id?: InputMaybe<Scalars['uuid']['input']>;
};

/** Streaming cursor of the table "origin_user__organization" */
export type Origin_User__Organization_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Origin_User__Organization_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Origin_User__Organization_Stream_Cursor_Value_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  external_auth_id?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  organization_id?: InputMaybe<Scalars['uuid']['input']>;
  user_id?: InputMaybe<Scalars['uuid']['input']>;
};

/** update columns of table "origin.user__organization" */
export enum Origin_User__Organization_Update_Column {
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  ExternalAuthId = 'external_auth_id',
  /** column name */
  Id = 'id',
  /** column name */
  OrganizationId = 'organization_id',
  /** column name */
  UserId = 'user_id',
}

export type Origin_User__Organization_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Origin_User__Organization_Set_Input>;
  /** filter the rows which have to be updated */
  where: Origin_User__Organization_Bool_Exp;
};

/** columns and relationships of "origin.user__role" */
export type Origin_User__Role = {
  __typename?: 'origin_user__role';
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  id: Scalars['uuid']['output'];
  /** An object relationship */
  role: Origin_Role;
  role_id: Scalars['uuid']['output'];
  updated_at?: Maybe<Scalars['timestamptz']['output']>;
  /** An object relationship */
  user: Origin_User;
  user_id: Scalars['uuid']['output'];
};

/** aggregated selection of "origin.user__role" */
export type Origin_User__Role_Aggregate = {
  __typename?: 'origin_user__role_aggregate';
  aggregate?: Maybe<Origin_User__Role_Aggregate_Fields>;
  nodes: Array<Origin_User__Role>;
};

export type Origin_User__Role_Aggregate_Bool_Exp = {
  count?: InputMaybe<Origin_User__Role_Aggregate_Bool_Exp_Count>;
};

export type Origin_User__Role_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Origin_User__Role_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Origin_User__Role_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "origin.user__role" */
export type Origin_User__Role_Aggregate_Fields = {
  __typename?: 'origin_user__role_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Origin_User__Role_Max_Fields>;
  min?: Maybe<Origin_User__Role_Min_Fields>;
};

/** aggregate fields of "origin.user__role" */
export type Origin_User__Role_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Origin_User__Role_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "origin.user__role" */
export type Origin_User__Role_Aggregate_Order_By = {
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Origin_User__Role_Max_Order_By>;
  min?: InputMaybe<Origin_User__Role_Min_Order_By>;
};

/** input type for inserting array relation for remote table "origin.user__role" */
export type Origin_User__Role_Arr_Rel_Insert_Input = {
  data: Array<Origin_User__Role_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Origin_User__Role_On_Conflict>;
};

/** Boolean expression to filter rows from the table "origin.user__role". All fields are combined with a logical 'AND'. */
export type Origin_User__Role_Bool_Exp = {
  _and?: InputMaybe<Array<Origin_User__Role_Bool_Exp>>;
  _not?: InputMaybe<Origin_User__Role_Bool_Exp>;
  _or?: InputMaybe<Array<Origin_User__Role_Bool_Exp>>;
  created_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  role?: InputMaybe<Origin_Role_Bool_Exp>;
  role_id?: InputMaybe<Uuid_Comparison_Exp>;
  updated_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  user?: InputMaybe<Origin_User_Bool_Exp>;
  user_id?: InputMaybe<Uuid_Comparison_Exp>;
};

/** unique or primary key constraints on table "origin.user__role" */
export enum Origin_User__Role_Constraint {
  /** unique or primary key constraint on columns "id" */
  UserRolePkey = 'user__role_pkey',
  /** unique or primary key constraint on columns "user_id", "role_id" */
  UserRoleUserIdRoleIdKey = 'user__role_user_id_role_id_key',
}

/** input type for inserting data into table "origin.user__role" */
export type Origin_User__Role_Insert_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  role?: InputMaybe<Origin_Role_Obj_Rel_Insert_Input>;
  role_id?: InputMaybe<Scalars['uuid']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
  user?: InputMaybe<Origin_User_Obj_Rel_Insert_Input>;
  user_id?: InputMaybe<Scalars['uuid']['input']>;
};

/** aggregate max on columns */
export type Origin_User__Role_Max_Fields = {
  __typename?: 'origin_user__role_max_fields';
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  role_id?: Maybe<Scalars['uuid']['output']>;
  updated_at?: Maybe<Scalars['timestamptz']['output']>;
  user_id?: Maybe<Scalars['uuid']['output']>;
};

/** order by max() on columns of table "origin.user__role" */
export type Origin_User__Role_Max_Order_By = {
  created_at?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  role_id?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
  user_id?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Origin_User__Role_Min_Fields = {
  __typename?: 'origin_user__role_min_fields';
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  role_id?: Maybe<Scalars['uuid']['output']>;
  updated_at?: Maybe<Scalars['timestamptz']['output']>;
  user_id?: Maybe<Scalars['uuid']['output']>;
};

/** order by min() on columns of table "origin.user__role" */
export type Origin_User__Role_Min_Order_By = {
  created_at?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  role_id?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
  user_id?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "origin.user__role" */
export type Origin_User__Role_Mutation_Response = {
  __typename?: 'origin_user__role_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Origin_User__Role>;
};

/** on_conflict condition type for table "origin.user__role" */
export type Origin_User__Role_On_Conflict = {
  constraint: Origin_User__Role_Constraint;
  update_columns?: Array<Origin_User__Role_Update_Column>;
  where?: InputMaybe<Origin_User__Role_Bool_Exp>;
};

/** Ordering options when selecting data from "origin.user__role". */
export type Origin_User__Role_Order_By = {
  created_at?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  role?: InputMaybe<Origin_Role_Order_By>;
  role_id?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
  user?: InputMaybe<Origin_User_Order_By>;
  user_id?: InputMaybe<Order_By>;
};

/** primary key columns input for table: origin.user__role */
export type Origin_User__Role_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** select columns of table "origin.user__role" */
export enum Origin_User__Role_Select_Column {
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  Id = 'id',
  /** column name */
  RoleId = 'role_id',
  /** column name */
  UpdatedAt = 'updated_at',
  /** column name */
  UserId = 'user_id',
}

/** input type for updating data in table "origin.user__role" */
export type Origin_User__Role_Set_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  role_id?: InputMaybe<Scalars['uuid']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
  user_id?: InputMaybe<Scalars['uuid']['input']>;
};

/** Streaming cursor of the table "origin_user__role" */
export type Origin_User__Role_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Origin_User__Role_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Origin_User__Role_Stream_Cursor_Value_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  role_id?: InputMaybe<Scalars['uuid']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
  user_id?: InputMaybe<Scalars['uuid']['input']>;
};

/** update columns of table "origin.user__role" */
export enum Origin_User__Role_Update_Column {
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  Id = 'id',
  /** column name */
  RoleId = 'role_id',
  /** column name */
  UpdatedAt = 'updated_at',
  /** column name */
  UserId = 'user_id',
}

export type Origin_User__Role_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Origin_User__Role_Set_Input>;
  /** filter the rows which have to be updated */
  where: Origin_User__Role_Bool_Exp;
};

/** columns and relationships of "origin.user__share" */
export type Origin_User__Share = {
  __typename?: 'origin_user__share';
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  id: Scalars['uuid']['output'];
  permission_level: Scalars['String']['output'];
  /** An object relationship */
  share: Origin_Share;
  share_id: Scalars['uuid']['output'];
  updated_at?: Maybe<Scalars['timestamptz']['output']>;
  /** An object relationship */
  user: Origin_User;
  user_id: Scalars['uuid']['output'];
};

/** aggregated selection of "origin.user__share" */
export type Origin_User__Share_Aggregate = {
  __typename?: 'origin_user__share_aggregate';
  aggregate?: Maybe<Origin_User__Share_Aggregate_Fields>;
  nodes: Array<Origin_User__Share>;
};

export type Origin_User__Share_Aggregate_Bool_Exp = {
  count?: InputMaybe<Origin_User__Share_Aggregate_Bool_Exp_Count>;
};

export type Origin_User__Share_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Origin_User__Share_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Origin_User__Share_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "origin.user__share" */
export type Origin_User__Share_Aggregate_Fields = {
  __typename?: 'origin_user__share_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Origin_User__Share_Max_Fields>;
  min?: Maybe<Origin_User__Share_Min_Fields>;
};

/** aggregate fields of "origin.user__share" */
export type Origin_User__Share_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Origin_User__Share_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "origin.user__share" */
export type Origin_User__Share_Aggregate_Order_By = {
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Origin_User__Share_Max_Order_By>;
  min?: InputMaybe<Origin_User__Share_Min_Order_By>;
};

/** input type for inserting array relation for remote table "origin.user__share" */
export type Origin_User__Share_Arr_Rel_Insert_Input = {
  data: Array<Origin_User__Share_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Origin_User__Share_On_Conflict>;
};

/** Boolean expression to filter rows from the table "origin.user__share". All fields are combined with a logical 'AND'. */
export type Origin_User__Share_Bool_Exp = {
  _and?: InputMaybe<Array<Origin_User__Share_Bool_Exp>>;
  _not?: InputMaybe<Origin_User__Share_Bool_Exp>;
  _or?: InputMaybe<Array<Origin_User__Share_Bool_Exp>>;
  created_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  permission_level?: InputMaybe<String_Comparison_Exp>;
  share?: InputMaybe<Origin_Share_Bool_Exp>;
  share_id?: InputMaybe<Uuid_Comparison_Exp>;
  updated_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  user?: InputMaybe<Origin_User_Bool_Exp>;
  user_id?: InputMaybe<Uuid_Comparison_Exp>;
};

/** unique or primary key constraints on table "origin.user__share" */
export enum Origin_User__Share_Constraint {
  /** unique or primary key constraint on columns "id" */
  UserSharePkey = 'user__share_pkey',
  /** unique or primary key constraint on columns "user_id", "share_id" */
  UserShareShareIdUserIdKey = 'user__share_share_id_user_id_key',
}

/** input type for inserting data into table "origin.user__share" */
export type Origin_User__Share_Insert_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  permission_level?: InputMaybe<Scalars['String']['input']>;
  share?: InputMaybe<Origin_Share_Obj_Rel_Insert_Input>;
  share_id?: InputMaybe<Scalars['uuid']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
  user?: InputMaybe<Origin_User_Obj_Rel_Insert_Input>;
  user_id?: InputMaybe<Scalars['uuid']['input']>;
};

/** aggregate max on columns */
export type Origin_User__Share_Max_Fields = {
  __typename?: 'origin_user__share_max_fields';
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  permission_level?: Maybe<Scalars['String']['output']>;
  share_id?: Maybe<Scalars['uuid']['output']>;
  updated_at?: Maybe<Scalars['timestamptz']['output']>;
  user_id?: Maybe<Scalars['uuid']['output']>;
};

/** order by max() on columns of table "origin.user__share" */
export type Origin_User__Share_Max_Order_By = {
  created_at?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  permission_level?: InputMaybe<Order_By>;
  share_id?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
  user_id?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Origin_User__Share_Min_Fields = {
  __typename?: 'origin_user__share_min_fields';
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  permission_level?: Maybe<Scalars['String']['output']>;
  share_id?: Maybe<Scalars['uuid']['output']>;
  updated_at?: Maybe<Scalars['timestamptz']['output']>;
  user_id?: Maybe<Scalars['uuid']['output']>;
};

/** order by min() on columns of table "origin.user__share" */
export type Origin_User__Share_Min_Order_By = {
  created_at?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  permission_level?: InputMaybe<Order_By>;
  share_id?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
  user_id?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "origin.user__share" */
export type Origin_User__Share_Mutation_Response = {
  __typename?: 'origin_user__share_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Origin_User__Share>;
};

/** on_conflict condition type for table "origin.user__share" */
export type Origin_User__Share_On_Conflict = {
  constraint: Origin_User__Share_Constraint;
  update_columns?: Array<Origin_User__Share_Update_Column>;
  where?: InputMaybe<Origin_User__Share_Bool_Exp>;
};

/** Ordering options when selecting data from "origin.user__share". */
export type Origin_User__Share_Order_By = {
  created_at?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  permission_level?: InputMaybe<Order_By>;
  share?: InputMaybe<Origin_Share_Order_By>;
  share_id?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
  user?: InputMaybe<Origin_User_Order_By>;
  user_id?: InputMaybe<Order_By>;
};

/** primary key columns input for table: origin.user__share */
export type Origin_User__Share_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** select columns of table "origin.user__share" */
export enum Origin_User__Share_Select_Column {
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  Id = 'id',
  /** column name */
  PermissionLevel = 'permission_level',
  /** column name */
  ShareId = 'share_id',
  /** column name */
  UpdatedAt = 'updated_at',
  /** column name */
  UserId = 'user_id',
}

/** input type for updating data in table "origin.user__share" */
export type Origin_User__Share_Set_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  permission_level?: InputMaybe<Scalars['String']['input']>;
  share_id?: InputMaybe<Scalars['uuid']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
  user_id?: InputMaybe<Scalars['uuid']['input']>;
};

/** Streaming cursor of the table "origin_user__share" */
export type Origin_User__Share_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Origin_User__Share_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Origin_User__Share_Stream_Cursor_Value_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  permission_level?: InputMaybe<Scalars['String']['input']>;
  share_id?: InputMaybe<Scalars['uuid']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
  user_id?: InputMaybe<Scalars['uuid']['input']>;
};

/** update columns of table "origin.user__share" */
export enum Origin_User__Share_Update_Column {
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  Id = 'id',
  /** column name */
  PermissionLevel = 'permission_level',
  /** column name */
  ShareId = 'share_id',
  /** column name */
  UpdatedAt = 'updated_at',
  /** column name */
  UserId = 'user_id',
}

export type Origin_User__Share_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Origin_User__Share_Set_Input>;
  /** filter the rows which have to be updated */
  where: Origin_User__Share_Bool_Exp;
};

/** aggregated selection of "origin.user" */
export type Origin_User_Aggregate = {
  __typename?: 'origin_user_aggregate';
  aggregate?: Maybe<Origin_User_Aggregate_Fields>;
  nodes: Array<Origin_User>;
};

/** aggregate fields of "origin.user" */
export type Origin_User_Aggregate_Fields = {
  __typename?: 'origin_user_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Origin_User_Max_Fields>;
  min?: Maybe<Origin_User_Min_Fields>;
};

/** aggregate fields of "origin.user" */
export type Origin_User_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Origin_User_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Boolean expression to filter rows from the table "origin.user". All fields are combined with a logical 'AND'. */
export type Origin_User_Bool_Exp = {
  _and?: InputMaybe<Array<Origin_User_Bool_Exp>>;
  _not?: InputMaybe<Origin_User_Bool_Exp>;
  _or?: InputMaybe<Array<Origin_User_Bool_Exp>>;
  created_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  email?: InputMaybe<String_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  name?: InputMaybe<String_Comparison_Exp>;
  sources?: InputMaybe<Origin_Source_Bool_Exp>;
  sources_aggregate?: InputMaybe<Origin_Source_Aggregate_Bool_Exp>;
  updated_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  user__groups?: InputMaybe<Origin_User__Group_Bool_Exp>;
  user__groups_aggregate?: InputMaybe<Origin_User__Group_Aggregate_Bool_Exp>;
  user__organizations?: InputMaybe<Origin_User__Organization_Bool_Exp>;
  user__organizations_aggregate?: InputMaybe<Origin_User__Organization_Aggregate_Bool_Exp>;
  user__roles?: InputMaybe<Origin_User__Role_Bool_Exp>;
  user__roles_aggregate?: InputMaybe<Origin_User__Role_Aggregate_Bool_Exp>;
  user__shares?: InputMaybe<Origin_User__Share_Bool_Exp>;
  user__shares_aggregate?: InputMaybe<Origin_User__Share_Aggregate_Bool_Exp>;
};

/** unique or primary key constraints on table "origin.user" */
export enum Origin_User_Constraint {
  /** unique or primary key constraint on columns "email" */
  UserEmailKey = 'user_email_key',
  /** unique or primary key constraint on columns "id" */
  UserPkey = 'user_pkey',
}

/** input type for inserting data into table "origin.user" */
export type Origin_User_Insert_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  sources?: InputMaybe<Origin_Source_Arr_Rel_Insert_Input>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
  user__groups?: InputMaybe<Origin_User__Group_Arr_Rel_Insert_Input>;
  user__organizations?: InputMaybe<Origin_User__Organization_Arr_Rel_Insert_Input>;
  user__roles?: InputMaybe<Origin_User__Role_Arr_Rel_Insert_Input>;
  user__shares?: InputMaybe<Origin_User__Share_Arr_Rel_Insert_Input>;
};

/** aggregate max on columns */
export type Origin_User_Max_Fields = {
  __typename?: 'origin_user_max_fields';
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  email?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  updated_at?: Maybe<Scalars['timestamptz']['output']>;
};

/** aggregate min on columns */
export type Origin_User_Min_Fields = {
  __typename?: 'origin_user_min_fields';
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  email?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  updated_at?: Maybe<Scalars['timestamptz']['output']>;
};

/** response of any mutation on the table "origin.user" */
export type Origin_User_Mutation_Response = {
  __typename?: 'origin_user_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Origin_User>;
};

/** input type for inserting object relation for remote table "origin.user" */
export type Origin_User_Obj_Rel_Insert_Input = {
  data: Origin_User_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<Origin_User_On_Conflict>;
};

/** on_conflict condition type for table "origin.user" */
export type Origin_User_On_Conflict = {
  constraint: Origin_User_Constraint;
  update_columns?: Array<Origin_User_Update_Column>;
  where?: InputMaybe<Origin_User_Bool_Exp>;
};

/** Ordering options when selecting data from "origin.user". */
export type Origin_User_Order_By = {
  created_at?: InputMaybe<Order_By>;
  email?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  sources_aggregate?: InputMaybe<Origin_Source_Aggregate_Order_By>;
  updated_at?: InputMaybe<Order_By>;
  user__groups_aggregate?: InputMaybe<Origin_User__Group_Aggregate_Order_By>;
  user__organizations_aggregate?: InputMaybe<Origin_User__Organization_Aggregate_Order_By>;
  user__roles_aggregate?: InputMaybe<Origin_User__Role_Aggregate_Order_By>;
  user__shares_aggregate?: InputMaybe<Origin_User__Share_Aggregate_Order_By>;
};

/** primary key columns input for table: origin.user */
export type Origin_User_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** select columns of table "origin.user" */
export enum Origin_User_Select_Column {
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  Email = 'email',
  /** column name */
  Id = 'id',
  /** column name */
  Name = 'name',
  /** column name */
  UpdatedAt = 'updated_at',
}

/** input type for updating data in table "origin.user" */
export type Origin_User_Set_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** Streaming cursor of the table "origin_user" */
export type Origin_User_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Origin_User_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Origin_User_Stream_Cursor_Value_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** update columns of table "origin.user" */
export enum Origin_User_Update_Column {
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  Email = 'email',
  /** column name */
  Id = 'id',
  /** column name */
  Name = 'name',
  /** column name */
  UpdatedAt = 'updated_at',
}

export type Origin_User_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Origin_User_Set_Input>;
  /** filter the rows which have to be updated */
  where: Origin_User_Bool_Exp;
};

export type Query_Root = {
  __typename?: 'query_root';
  /** fetch data from the table: "origin.credential" */
  origin_credential: Array<Origin_Credential>;
  /** fetch aggregated fields from the table: "origin.credential" */
  origin_credential_aggregate: Origin_Credential_Aggregate;
  /** fetch data from the table: "origin.credential" using primary key columns */
  origin_credential_by_pk?: Maybe<Origin_Credential>;
  /** fetch data from the table: "origin.group" */
  origin_group: Array<Origin_Group>;
  /** fetch data from the table: "origin.group__share" */
  origin_group__share: Array<Origin_Group__Share>;
  /** fetch aggregated fields from the table: "origin.group__share" */
  origin_group__share_aggregate: Origin_Group__Share_Aggregate;
  /** fetch data from the table: "origin.group__share" using primary key columns */
  origin_group__share_by_pk?: Maybe<Origin_Group__Share>;
  /** fetch aggregated fields from the table: "origin.group" */
  origin_group_aggregate: Origin_Group_Aggregate;
  /** fetch data from the table: "origin.group" using primary key columns */
  origin_group_by_pk?: Maybe<Origin_Group>;
  /** fetch data from the table: "origin.organization" */
  origin_organization: Array<Origin_Organization>;
  /** fetch aggregated fields from the table: "origin.organization" */
  origin_organization_aggregate: Origin_Organization_Aggregate;
  /** fetch data from the table: "origin.organization" using primary key columns */
  origin_organization_by_pk?: Maybe<Origin_Organization>;
  /** fetch data from the table: "origin.policy" */
  origin_policy: Array<Origin_Policy>;
  /** fetch aggregated fields from the table: "origin.policy" */
  origin_policy_aggregate: Origin_Policy_Aggregate;
  /** fetch data from the table: "origin.policy" using primary key columns */
  origin_policy_by_pk?: Maybe<Origin_Policy>;
  /** fetch data from the table: "origin.role" */
  origin_role: Array<Origin_Role>;
  /** fetch aggregated fields from the table: "origin.role" */
  origin_role_aggregate: Origin_Role_Aggregate;
  /** fetch data from the table: "origin.role" using primary key columns */
  origin_role_by_pk?: Maybe<Origin_Role>;
  /** fetch data from the table: "origin.share" */
  origin_share: Array<Origin_Share>;
  /** fetch aggregated fields from the table: "origin.share" */
  origin_share_aggregate: Origin_Share_Aggregate;
  /** fetch data from the table: "origin.share" using primary key columns */
  origin_share_by_pk?: Maybe<Origin_Share>;
  /** fetch data from the table: "origin.snapshot" */
  origin_snapshot: Array<Origin_Snapshot>;
  /** fetch aggregated fields from the table: "origin.snapshot" */
  origin_snapshot_aggregate: Origin_Snapshot_Aggregate;
  /** fetch data from the table: "origin.snapshot" using primary key columns */
  origin_snapshot_by_pk?: Maybe<Origin_Snapshot>;
  /** fetch data from the table: "origin.source" */
  origin_source: Array<Origin_Source>;
  /** fetch aggregated fields from the table: "origin.source" */
  origin_source_aggregate: Origin_Source_Aggregate;
  /** fetch data from the table: "origin.source" using primary key columns */
  origin_source_by_pk?: Maybe<Origin_Source>;
  /** fetch data from the table: "origin.user" */
  origin_user: Array<Origin_User>;
  /** fetch data from the table: "origin.user__group" */
  origin_user__group: Array<Origin_User__Group>;
  /** fetch aggregated fields from the table: "origin.user__group" */
  origin_user__group_aggregate: Origin_User__Group_Aggregate;
  /** fetch data from the table: "origin.user__group" using primary key columns */
  origin_user__group_by_pk?: Maybe<Origin_User__Group>;
  /** fetch data from the table: "origin.user__organization" */
  origin_user__organization: Array<Origin_User__Organization>;
  /** fetch aggregated fields from the table: "origin.user__organization" */
  origin_user__organization_aggregate: Origin_User__Organization_Aggregate;
  /** fetch data from the table: "origin.user__organization" using primary key columns */
  origin_user__organization_by_pk?: Maybe<Origin_User__Organization>;
  /** fetch data from the table: "origin.user__role" */
  origin_user__role: Array<Origin_User__Role>;
  /** fetch aggregated fields from the table: "origin.user__role" */
  origin_user__role_aggregate: Origin_User__Role_Aggregate;
  /** fetch data from the table: "origin.user__role" using primary key columns */
  origin_user__role_by_pk?: Maybe<Origin_User__Role>;
  /** fetch data from the table: "origin.user__share" */
  origin_user__share: Array<Origin_User__Share>;
  /** fetch aggregated fields from the table: "origin.user__share" */
  origin_user__share_aggregate: Origin_User__Share_Aggregate;
  /** fetch data from the table: "origin.user__share" using primary key columns */
  origin_user__share_by_pk?: Maybe<Origin_User__Share>;
  /** fetch aggregated fields from the table: "origin.user" */
  origin_user_aggregate: Origin_User_Aggregate;
  /** fetch data from the table: "origin.user" using primary key columns */
  origin_user_by_pk?: Maybe<Origin_User>;
};

export type Query_RootOrigin_CredentialArgs = {
  distinct_on?: InputMaybe<Array<Origin_Credential_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Credential_Order_By>>;
  where?: InputMaybe<Origin_Credential_Bool_Exp>;
};

export type Query_RootOrigin_Credential_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Origin_Credential_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Credential_Order_By>>;
  where?: InputMaybe<Origin_Credential_Bool_Exp>;
};

export type Query_RootOrigin_Credential_By_PkArgs = {
  id: Scalars['uuid']['input'];
};

export type Query_RootOrigin_GroupArgs = {
  distinct_on?: InputMaybe<Array<Origin_Group_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Group_Order_By>>;
  where?: InputMaybe<Origin_Group_Bool_Exp>;
};

export type Query_RootOrigin_Group__ShareArgs = {
  distinct_on?: InputMaybe<Array<Origin_Group__Share_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Group__Share_Order_By>>;
  where?: InputMaybe<Origin_Group__Share_Bool_Exp>;
};

export type Query_RootOrigin_Group__Share_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Origin_Group__Share_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Group__Share_Order_By>>;
  where?: InputMaybe<Origin_Group__Share_Bool_Exp>;
};

export type Query_RootOrigin_Group__Share_By_PkArgs = {
  id: Scalars['uuid']['input'];
};

export type Query_RootOrigin_Group_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Origin_Group_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Group_Order_By>>;
  where?: InputMaybe<Origin_Group_Bool_Exp>;
};

export type Query_RootOrigin_Group_By_PkArgs = {
  id: Scalars['uuid']['input'];
};

export type Query_RootOrigin_OrganizationArgs = {
  distinct_on?: InputMaybe<Array<Origin_Organization_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Organization_Order_By>>;
  where?: InputMaybe<Origin_Organization_Bool_Exp>;
};

export type Query_RootOrigin_Organization_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Origin_Organization_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Organization_Order_By>>;
  where?: InputMaybe<Origin_Organization_Bool_Exp>;
};

export type Query_RootOrigin_Organization_By_PkArgs = {
  id: Scalars['uuid']['input'];
};

export type Query_RootOrigin_PolicyArgs = {
  distinct_on?: InputMaybe<Array<Origin_Policy_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Policy_Order_By>>;
  where?: InputMaybe<Origin_Policy_Bool_Exp>;
};

export type Query_RootOrigin_Policy_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Origin_Policy_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Policy_Order_By>>;
  where?: InputMaybe<Origin_Policy_Bool_Exp>;
};

export type Query_RootOrigin_Policy_By_PkArgs = {
  id: Scalars['uuid']['input'];
};

export type Query_RootOrigin_RoleArgs = {
  distinct_on?: InputMaybe<Array<Origin_Role_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Role_Order_By>>;
  where?: InputMaybe<Origin_Role_Bool_Exp>;
};

export type Query_RootOrigin_Role_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Origin_Role_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Role_Order_By>>;
  where?: InputMaybe<Origin_Role_Bool_Exp>;
};

export type Query_RootOrigin_Role_By_PkArgs = {
  id: Scalars['uuid']['input'];
};

export type Query_RootOrigin_ShareArgs = {
  distinct_on?: InputMaybe<Array<Origin_Share_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Share_Order_By>>;
  where?: InputMaybe<Origin_Share_Bool_Exp>;
};

export type Query_RootOrigin_Share_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Origin_Share_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Share_Order_By>>;
  where?: InputMaybe<Origin_Share_Bool_Exp>;
};

export type Query_RootOrigin_Share_By_PkArgs = {
  id: Scalars['uuid']['input'];
};

export type Query_RootOrigin_SnapshotArgs = {
  distinct_on?: InputMaybe<Array<Origin_Snapshot_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Snapshot_Order_By>>;
  where?: InputMaybe<Origin_Snapshot_Bool_Exp>;
};

export type Query_RootOrigin_Snapshot_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Origin_Snapshot_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Snapshot_Order_By>>;
  where?: InputMaybe<Origin_Snapshot_Bool_Exp>;
};

export type Query_RootOrigin_Snapshot_By_PkArgs = {
  id: Scalars['uuid']['input'];
};

export type Query_RootOrigin_SourceArgs = {
  distinct_on?: InputMaybe<Array<Origin_Source_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Source_Order_By>>;
  where?: InputMaybe<Origin_Source_Bool_Exp>;
};

export type Query_RootOrigin_Source_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Origin_Source_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Source_Order_By>>;
  where?: InputMaybe<Origin_Source_Bool_Exp>;
};

export type Query_RootOrigin_Source_By_PkArgs = {
  id: Scalars['uuid']['input'];
};

export type Query_RootOrigin_UserArgs = {
  distinct_on?: InputMaybe<Array<Origin_User_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_User_Order_By>>;
  where?: InputMaybe<Origin_User_Bool_Exp>;
};

export type Query_RootOrigin_User__GroupArgs = {
  distinct_on?: InputMaybe<Array<Origin_User__Group_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_User__Group_Order_By>>;
  where?: InputMaybe<Origin_User__Group_Bool_Exp>;
};

export type Query_RootOrigin_User__Group_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Origin_User__Group_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_User__Group_Order_By>>;
  where?: InputMaybe<Origin_User__Group_Bool_Exp>;
};

export type Query_RootOrigin_User__Group_By_PkArgs = {
  id: Scalars['uuid']['input'];
};

export type Query_RootOrigin_User__OrganizationArgs = {
  distinct_on?: InputMaybe<Array<Origin_User__Organization_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_User__Organization_Order_By>>;
  where?: InputMaybe<Origin_User__Organization_Bool_Exp>;
};

export type Query_RootOrigin_User__Organization_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Origin_User__Organization_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_User__Organization_Order_By>>;
  where?: InputMaybe<Origin_User__Organization_Bool_Exp>;
};

export type Query_RootOrigin_User__Organization_By_PkArgs = {
  id: Scalars['uuid']['input'];
};

export type Query_RootOrigin_User__RoleArgs = {
  distinct_on?: InputMaybe<Array<Origin_User__Role_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_User__Role_Order_By>>;
  where?: InputMaybe<Origin_User__Role_Bool_Exp>;
};

export type Query_RootOrigin_User__Role_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Origin_User__Role_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_User__Role_Order_By>>;
  where?: InputMaybe<Origin_User__Role_Bool_Exp>;
};

export type Query_RootOrigin_User__Role_By_PkArgs = {
  id: Scalars['uuid']['input'];
};

export type Query_RootOrigin_User__ShareArgs = {
  distinct_on?: InputMaybe<Array<Origin_User__Share_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_User__Share_Order_By>>;
  where?: InputMaybe<Origin_User__Share_Bool_Exp>;
};

export type Query_RootOrigin_User__Share_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Origin_User__Share_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_User__Share_Order_By>>;
  where?: InputMaybe<Origin_User__Share_Bool_Exp>;
};

export type Query_RootOrigin_User__Share_By_PkArgs = {
  id: Scalars['uuid']['input'];
};

export type Query_RootOrigin_User_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Origin_User_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_User_Order_By>>;
  where?: InputMaybe<Origin_User_Bool_Exp>;
};

export type Query_RootOrigin_User_By_PkArgs = {
  id: Scalars['uuid']['input'];
};

export type Subscription_Root = {
  __typename?: 'subscription_root';
  /** fetch data from the table: "origin.credential" */
  origin_credential: Array<Origin_Credential>;
  /** fetch aggregated fields from the table: "origin.credential" */
  origin_credential_aggregate: Origin_Credential_Aggregate;
  /** fetch data from the table: "origin.credential" using primary key columns */
  origin_credential_by_pk?: Maybe<Origin_Credential>;
  /** fetch data from the table in a streaming manner: "origin.credential" */
  origin_credential_stream: Array<Origin_Credential>;
  /** fetch data from the table: "origin.group" */
  origin_group: Array<Origin_Group>;
  /** fetch data from the table: "origin.group__share" */
  origin_group__share: Array<Origin_Group__Share>;
  /** fetch aggregated fields from the table: "origin.group__share" */
  origin_group__share_aggregate: Origin_Group__Share_Aggregate;
  /** fetch data from the table: "origin.group__share" using primary key columns */
  origin_group__share_by_pk?: Maybe<Origin_Group__Share>;
  /** fetch data from the table in a streaming manner: "origin.group__share" */
  origin_group__share_stream: Array<Origin_Group__Share>;
  /** fetch aggregated fields from the table: "origin.group" */
  origin_group_aggregate: Origin_Group_Aggregate;
  /** fetch data from the table: "origin.group" using primary key columns */
  origin_group_by_pk?: Maybe<Origin_Group>;
  /** fetch data from the table in a streaming manner: "origin.group" */
  origin_group_stream: Array<Origin_Group>;
  /** fetch data from the table: "origin.organization" */
  origin_organization: Array<Origin_Organization>;
  /** fetch aggregated fields from the table: "origin.organization" */
  origin_organization_aggregate: Origin_Organization_Aggregate;
  /** fetch data from the table: "origin.organization" using primary key columns */
  origin_organization_by_pk?: Maybe<Origin_Organization>;
  /** fetch data from the table in a streaming manner: "origin.organization" */
  origin_organization_stream: Array<Origin_Organization>;
  /** fetch data from the table: "origin.policy" */
  origin_policy: Array<Origin_Policy>;
  /** fetch aggregated fields from the table: "origin.policy" */
  origin_policy_aggregate: Origin_Policy_Aggregate;
  /** fetch data from the table: "origin.policy" using primary key columns */
  origin_policy_by_pk?: Maybe<Origin_Policy>;
  /** fetch data from the table in a streaming manner: "origin.policy" */
  origin_policy_stream: Array<Origin_Policy>;
  /** fetch data from the table: "origin.role" */
  origin_role: Array<Origin_Role>;
  /** fetch aggregated fields from the table: "origin.role" */
  origin_role_aggregate: Origin_Role_Aggregate;
  /** fetch data from the table: "origin.role" using primary key columns */
  origin_role_by_pk?: Maybe<Origin_Role>;
  /** fetch data from the table in a streaming manner: "origin.role" */
  origin_role_stream: Array<Origin_Role>;
  /** fetch data from the table: "origin.share" */
  origin_share: Array<Origin_Share>;
  /** fetch aggregated fields from the table: "origin.share" */
  origin_share_aggregate: Origin_Share_Aggregate;
  /** fetch data from the table: "origin.share" using primary key columns */
  origin_share_by_pk?: Maybe<Origin_Share>;
  /** fetch data from the table in a streaming manner: "origin.share" */
  origin_share_stream: Array<Origin_Share>;
  /** fetch data from the table: "origin.snapshot" */
  origin_snapshot: Array<Origin_Snapshot>;
  /** fetch aggregated fields from the table: "origin.snapshot" */
  origin_snapshot_aggregate: Origin_Snapshot_Aggregate;
  /** fetch data from the table: "origin.snapshot" using primary key columns */
  origin_snapshot_by_pk?: Maybe<Origin_Snapshot>;
  /** fetch data from the table in a streaming manner: "origin.snapshot" */
  origin_snapshot_stream: Array<Origin_Snapshot>;
  /** fetch data from the table: "origin.source" */
  origin_source: Array<Origin_Source>;
  /** fetch aggregated fields from the table: "origin.source" */
  origin_source_aggregate: Origin_Source_Aggregate;
  /** fetch data from the table: "origin.source" using primary key columns */
  origin_source_by_pk?: Maybe<Origin_Source>;
  /** fetch data from the table in a streaming manner: "origin.source" */
  origin_source_stream: Array<Origin_Source>;
  /** fetch data from the table: "origin.user" */
  origin_user: Array<Origin_User>;
  /** fetch data from the table: "origin.user__group" */
  origin_user__group: Array<Origin_User__Group>;
  /** fetch aggregated fields from the table: "origin.user__group" */
  origin_user__group_aggregate: Origin_User__Group_Aggregate;
  /** fetch data from the table: "origin.user__group" using primary key columns */
  origin_user__group_by_pk?: Maybe<Origin_User__Group>;
  /** fetch data from the table in a streaming manner: "origin.user__group" */
  origin_user__group_stream: Array<Origin_User__Group>;
  /** fetch data from the table: "origin.user__organization" */
  origin_user__organization: Array<Origin_User__Organization>;
  /** fetch aggregated fields from the table: "origin.user__organization" */
  origin_user__organization_aggregate: Origin_User__Organization_Aggregate;
  /** fetch data from the table: "origin.user__organization" using primary key columns */
  origin_user__organization_by_pk?: Maybe<Origin_User__Organization>;
  /** fetch data from the table in a streaming manner: "origin.user__organization" */
  origin_user__organization_stream: Array<Origin_User__Organization>;
  /** fetch data from the table: "origin.user__role" */
  origin_user__role: Array<Origin_User__Role>;
  /** fetch aggregated fields from the table: "origin.user__role" */
  origin_user__role_aggregate: Origin_User__Role_Aggregate;
  /** fetch data from the table: "origin.user__role" using primary key columns */
  origin_user__role_by_pk?: Maybe<Origin_User__Role>;
  /** fetch data from the table in a streaming manner: "origin.user__role" */
  origin_user__role_stream: Array<Origin_User__Role>;
  /** fetch data from the table: "origin.user__share" */
  origin_user__share: Array<Origin_User__Share>;
  /** fetch aggregated fields from the table: "origin.user__share" */
  origin_user__share_aggregate: Origin_User__Share_Aggregate;
  /** fetch data from the table: "origin.user__share" using primary key columns */
  origin_user__share_by_pk?: Maybe<Origin_User__Share>;
  /** fetch data from the table in a streaming manner: "origin.user__share" */
  origin_user__share_stream: Array<Origin_User__Share>;
  /** fetch aggregated fields from the table: "origin.user" */
  origin_user_aggregate: Origin_User_Aggregate;
  /** fetch data from the table: "origin.user" using primary key columns */
  origin_user_by_pk?: Maybe<Origin_User>;
  /** fetch data from the table in a streaming manner: "origin.user" */
  origin_user_stream: Array<Origin_User>;
};

export type Subscription_RootOrigin_CredentialArgs = {
  distinct_on?: InputMaybe<Array<Origin_Credential_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Credential_Order_By>>;
  where?: InputMaybe<Origin_Credential_Bool_Exp>;
};

export type Subscription_RootOrigin_Credential_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Origin_Credential_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Credential_Order_By>>;
  where?: InputMaybe<Origin_Credential_Bool_Exp>;
};

export type Subscription_RootOrigin_Credential_By_PkArgs = {
  id: Scalars['uuid']['input'];
};

export type Subscription_RootOrigin_Credential_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Origin_Credential_Stream_Cursor_Input>>;
  where?: InputMaybe<Origin_Credential_Bool_Exp>;
};

export type Subscription_RootOrigin_GroupArgs = {
  distinct_on?: InputMaybe<Array<Origin_Group_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Group_Order_By>>;
  where?: InputMaybe<Origin_Group_Bool_Exp>;
};

export type Subscription_RootOrigin_Group__ShareArgs = {
  distinct_on?: InputMaybe<Array<Origin_Group__Share_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Group__Share_Order_By>>;
  where?: InputMaybe<Origin_Group__Share_Bool_Exp>;
};

export type Subscription_RootOrigin_Group__Share_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Origin_Group__Share_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Group__Share_Order_By>>;
  where?: InputMaybe<Origin_Group__Share_Bool_Exp>;
};

export type Subscription_RootOrigin_Group__Share_By_PkArgs = {
  id: Scalars['uuid']['input'];
};

export type Subscription_RootOrigin_Group__Share_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Origin_Group__Share_Stream_Cursor_Input>>;
  where?: InputMaybe<Origin_Group__Share_Bool_Exp>;
};

export type Subscription_RootOrigin_Group_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Origin_Group_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Group_Order_By>>;
  where?: InputMaybe<Origin_Group_Bool_Exp>;
};

export type Subscription_RootOrigin_Group_By_PkArgs = {
  id: Scalars['uuid']['input'];
};

export type Subscription_RootOrigin_Group_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Origin_Group_Stream_Cursor_Input>>;
  where?: InputMaybe<Origin_Group_Bool_Exp>;
};

export type Subscription_RootOrigin_OrganizationArgs = {
  distinct_on?: InputMaybe<Array<Origin_Organization_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Organization_Order_By>>;
  where?: InputMaybe<Origin_Organization_Bool_Exp>;
};

export type Subscription_RootOrigin_Organization_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Origin_Organization_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Organization_Order_By>>;
  where?: InputMaybe<Origin_Organization_Bool_Exp>;
};

export type Subscription_RootOrigin_Organization_By_PkArgs = {
  id: Scalars['uuid']['input'];
};

export type Subscription_RootOrigin_Organization_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Origin_Organization_Stream_Cursor_Input>>;
  where?: InputMaybe<Origin_Organization_Bool_Exp>;
};

export type Subscription_RootOrigin_PolicyArgs = {
  distinct_on?: InputMaybe<Array<Origin_Policy_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Policy_Order_By>>;
  where?: InputMaybe<Origin_Policy_Bool_Exp>;
};

export type Subscription_RootOrigin_Policy_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Origin_Policy_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Policy_Order_By>>;
  where?: InputMaybe<Origin_Policy_Bool_Exp>;
};

export type Subscription_RootOrigin_Policy_By_PkArgs = {
  id: Scalars['uuid']['input'];
};

export type Subscription_RootOrigin_Policy_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Origin_Policy_Stream_Cursor_Input>>;
  where?: InputMaybe<Origin_Policy_Bool_Exp>;
};

export type Subscription_RootOrigin_RoleArgs = {
  distinct_on?: InputMaybe<Array<Origin_Role_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Role_Order_By>>;
  where?: InputMaybe<Origin_Role_Bool_Exp>;
};

export type Subscription_RootOrigin_Role_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Origin_Role_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Role_Order_By>>;
  where?: InputMaybe<Origin_Role_Bool_Exp>;
};

export type Subscription_RootOrigin_Role_By_PkArgs = {
  id: Scalars['uuid']['input'];
};

export type Subscription_RootOrigin_Role_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Origin_Role_Stream_Cursor_Input>>;
  where?: InputMaybe<Origin_Role_Bool_Exp>;
};

export type Subscription_RootOrigin_ShareArgs = {
  distinct_on?: InputMaybe<Array<Origin_Share_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Share_Order_By>>;
  where?: InputMaybe<Origin_Share_Bool_Exp>;
};

export type Subscription_RootOrigin_Share_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Origin_Share_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Share_Order_By>>;
  where?: InputMaybe<Origin_Share_Bool_Exp>;
};

export type Subscription_RootOrigin_Share_By_PkArgs = {
  id: Scalars['uuid']['input'];
};

export type Subscription_RootOrigin_Share_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Origin_Share_Stream_Cursor_Input>>;
  where?: InputMaybe<Origin_Share_Bool_Exp>;
};

export type Subscription_RootOrigin_SnapshotArgs = {
  distinct_on?: InputMaybe<Array<Origin_Snapshot_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Snapshot_Order_By>>;
  where?: InputMaybe<Origin_Snapshot_Bool_Exp>;
};

export type Subscription_RootOrigin_Snapshot_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Origin_Snapshot_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Snapshot_Order_By>>;
  where?: InputMaybe<Origin_Snapshot_Bool_Exp>;
};

export type Subscription_RootOrigin_Snapshot_By_PkArgs = {
  id: Scalars['uuid']['input'];
};

export type Subscription_RootOrigin_Snapshot_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Origin_Snapshot_Stream_Cursor_Input>>;
  where?: InputMaybe<Origin_Snapshot_Bool_Exp>;
};

export type Subscription_RootOrigin_SourceArgs = {
  distinct_on?: InputMaybe<Array<Origin_Source_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Source_Order_By>>;
  where?: InputMaybe<Origin_Source_Bool_Exp>;
};

export type Subscription_RootOrigin_Source_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Origin_Source_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_Source_Order_By>>;
  where?: InputMaybe<Origin_Source_Bool_Exp>;
};

export type Subscription_RootOrigin_Source_By_PkArgs = {
  id: Scalars['uuid']['input'];
};

export type Subscription_RootOrigin_Source_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Origin_Source_Stream_Cursor_Input>>;
  where?: InputMaybe<Origin_Source_Bool_Exp>;
};

export type Subscription_RootOrigin_UserArgs = {
  distinct_on?: InputMaybe<Array<Origin_User_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_User_Order_By>>;
  where?: InputMaybe<Origin_User_Bool_Exp>;
};

export type Subscription_RootOrigin_User__GroupArgs = {
  distinct_on?: InputMaybe<Array<Origin_User__Group_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_User__Group_Order_By>>;
  where?: InputMaybe<Origin_User__Group_Bool_Exp>;
};

export type Subscription_RootOrigin_User__Group_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Origin_User__Group_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_User__Group_Order_By>>;
  where?: InputMaybe<Origin_User__Group_Bool_Exp>;
};

export type Subscription_RootOrigin_User__Group_By_PkArgs = {
  id: Scalars['uuid']['input'];
};

export type Subscription_RootOrigin_User__Group_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Origin_User__Group_Stream_Cursor_Input>>;
  where?: InputMaybe<Origin_User__Group_Bool_Exp>;
};

export type Subscription_RootOrigin_User__OrganizationArgs = {
  distinct_on?: InputMaybe<Array<Origin_User__Organization_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_User__Organization_Order_By>>;
  where?: InputMaybe<Origin_User__Organization_Bool_Exp>;
};

export type Subscription_RootOrigin_User__Organization_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Origin_User__Organization_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_User__Organization_Order_By>>;
  where?: InputMaybe<Origin_User__Organization_Bool_Exp>;
};

export type Subscription_RootOrigin_User__Organization_By_PkArgs = {
  id: Scalars['uuid']['input'];
};

export type Subscription_RootOrigin_User__Organization_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Origin_User__Organization_Stream_Cursor_Input>>;
  where?: InputMaybe<Origin_User__Organization_Bool_Exp>;
};

export type Subscription_RootOrigin_User__RoleArgs = {
  distinct_on?: InputMaybe<Array<Origin_User__Role_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_User__Role_Order_By>>;
  where?: InputMaybe<Origin_User__Role_Bool_Exp>;
};

export type Subscription_RootOrigin_User__Role_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Origin_User__Role_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_User__Role_Order_By>>;
  where?: InputMaybe<Origin_User__Role_Bool_Exp>;
};

export type Subscription_RootOrigin_User__Role_By_PkArgs = {
  id: Scalars['uuid']['input'];
};

export type Subscription_RootOrigin_User__Role_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Origin_User__Role_Stream_Cursor_Input>>;
  where?: InputMaybe<Origin_User__Role_Bool_Exp>;
};

export type Subscription_RootOrigin_User__ShareArgs = {
  distinct_on?: InputMaybe<Array<Origin_User__Share_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_User__Share_Order_By>>;
  where?: InputMaybe<Origin_User__Share_Bool_Exp>;
};

export type Subscription_RootOrigin_User__Share_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Origin_User__Share_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_User__Share_Order_By>>;
  where?: InputMaybe<Origin_User__Share_Bool_Exp>;
};

export type Subscription_RootOrigin_User__Share_By_PkArgs = {
  id: Scalars['uuid']['input'];
};

export type Subscription_RootOrigin_User__Share_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Origin_User__Share_Stream_Cursor_Input>>;
  where?: InputMaybe<Origin_User__Share_Bool_Exp>;
};

export type Subscription_RootOrigin_User_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Origin_User_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Origin_User_Order_By>>;
  where?: InputMaybe<Origin_User_Bool_Exp>;
};

export type Subscription_RootOrigin_User_By_PkArgs = {
  id: Scalars['uuid']['input'];
};

export type Subscription_RootOrigin_User_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Origin_User_Stream_Cursor_Input>>;
  where?: InputMaybe<Origin_User_Bool_Exp>;
};

/** Boolean expression to compare columns of type "timestamptz". All fields are combined with logical 'AND'. */
export type Timestamptz_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['timestamptz']['input']>;
  _gt?: InputMaybe<Scalars['timestamptz']['input']>;
  _gte?: InputMaybe<Scalars['timestamptz']['input']>;
  _in?: InputMaybe<Array<Scalars['timestamptz']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['timestamptz']['input']>;
  _lte?: InputMaybe<Scalars['timestamptz']['input']>;
  _neq?: InputMaybe<Scalars['timestamptz']['input']>;
  _nin?: InputMaybe<Array<Scalars['timestamptz']['input']>>;
};

/** Boolean expression to compare columns of type "uuid". All fields are combined with logical 'AND'. */
export type Uuid_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['uuid']['input']>;
  _gt?: InputMaybe<Scalars['uuid']['input']>;
  _gte?: InputMaybe<Scalars['uuid']['input']>;
  _in?: InputMaybe<Array<Scalars['uuid']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['uuid']['input']>;
  _lte?: InputMaybe<Scalars['uuid']['input']>;
  _neq?: InputMaybe<Scalars['uuid']['input']>;
  _nin?: InputMaybe<Array<Scalars['uuid']['input']>>;
};

export type UserMinFragment = {
  __typename: 'origin_user';
  id: string;
  name?: string | null;
  email: string;
};

export type UserFragment = {
  __typename: 'origin_user';
  created_at: string;
  updated_at: string;
  id: string;
  name?: string | null;
  email: string;
  user__roles: Array<{
    __typename?: 'origin_user__role';
    role: { __typename?: 'origin_role'; id: string; name: string };
  }>;
  user__groups: Array<{
    __typename?: 'origin_user__group';
    group: {
      __typename: 'origin_group';
      id: string;
      name: string;
      description?: string | null;
    };
  }>;
  user__organizations: Array<{
    __typename?: 'origin_user__organization';
    id: string;
    external_auth_id: string;
    created_at: string;
    organization: {
      __typename: 'origin_organization';
      id: string;
      external_auth_id: string;
      name: string;
      slug: string;
    };
  }>;
  sourceMinimals: Array<{
    __typename: 'origin_source';
    id: string;
    created_at: string;
    updated_at: string;
    name: string;
    type: string;
    storage_type: string;
    storage_connection_info: JsonValue;
    owner: {
      __typename: 'origin_user';
      id: string;
      name?: string | null;
      email: string;
    };
    shares_aggregate: {
      __typename?: 'origin_share_aggregate';
      aggregate?: {
        __typename?: 'origin_share_aggregate_fields';
        count: number;
      } | null;
    };
  }>;
  user__shares_aggregate: {
    __typename?: 'origin_user__share_aggregate';
    aggregate?: {
      __typename?: 'origin_user__share_aggregate_fields';
      count: number;
    } | null;
  };
};

export type OrganizationMinFragment = {
  __typename: 'origin_organization';
  id: string;
  external_auth_id: string;
  name: string;
  slug: string;
};

export type OrganizationFragment = {
  __typename: 'origin_organization';
  created_at: string;
  updated_at: string;
  id: string;
  external_auth_id: string;
  name: string;
  slug: string;
  user__organizations: Array<{
    __typename?: 'origin_user__organization';
    id: string;
    external_auth_id: string;
    user: {
      __typename: 'origin_user';
      id: string;
      name?: string | null;
      email: string;
    };
  }>;
};

export type SourceMinFragment = {
  __typename: 'origin_source';
  id: string;
  created_at: string;
  updated_at: string;
  name: string;
  type: string;
  storage_type: string;
  storage_connection_info: JsonValue;
  owner: {
    __typename: 'origin_user';
    id: string;
    name?: string | null;
    email: string;
  };
  shares_aggregate: {
    __typename?: 'origin_share_aggregate';
    aggregate?: {
      __typename?: 'origin_share_aggregate_fields';
      count: number;
    } | null;
  };
};

export type SourceFragment = {
  __typename: 'origin_source';
  description?: string | null;
  size?: any | null;
  location?: JsonValue | null;
  credential_id?: string | null;
  id: string;
  created_at: string;
  updated_at: string;
  name: string;
  type: string;
  storage_type: string;
  storage_connection_info: JsonValue;
  shares: Array<{
    __typename: 'origin_share';
    id: string;
    name?: string | null;
    preview_url?: string | null;
    share_index: number;
    transform_config?: JsonValue | null;
    location?: JsonValue | null;
    source: {
      __typename: 'origin_source';
      id: string;
      created_at: string;
      updated_at: string;
      name: string;
      type: string;
      storage_type: string;
      storage_connection_info: JsonValue;
      owner: {
        __typename: 'origin_user';
        id: string;
        name?: string | null;
        email: string;
      };
      shares_aggregate: {
        __typename?: 'origin_share_aggregate';
        aggregate?: {
          __typename?: 'origin_share_aggregate_fields';
          count: number;
        } | null;
      };
    };
    user__shares: Array<{
      __typename?: 'origin_user__share';
      user: {
        __typename: 'origin_user';
        id: string;
        name?: string | null;
        email: string;
      };
    }>;
    group__shares: Array<{
      __typename?: 'origin_group__share';
      group: {
        __typename: 'origin_group';
        id: string;
        name: string;
        description?: string | null;
      };
    }>;
    snapshots: Array<{
      __typename: 'origin_snapshot';
      id: string;
      created_at: string;
      storage_connection_info?: JsonValue | null;
      share_id: string;
      transform_config: JsonValue;
    }>;
  }>;
  credential?: {
    __typename: 'origin_credential';
    id: string;
    name: string;
    description?: string | null;
    type: string;
    resources?: JsonValue | null;
  } | null;
  owner: {
    __typename: 'origin_user';
    id: string;
    name?: string | null;
    email: string;
  };
  shares_aggregate: {
    __typename?: 'origin_share_aggregate';
    aggregate?: {
      __typename?: 'origin_share_aggregate_fields';
      count: number;
    } | null;
  };
};

export type ShareFragment = {
  __typename: 'origin_share';
  id: string;
  name?: string | null;
  preview_url?: string | null;
  share_index: number;
  transform_config?: JsonValue | null;
  location?: JsonValue | null;
  source: {
    __typename: 'origin_source';
    id: string;
    created_at: string;
    updated_at: string;
    name: string;
    type: string;
    storage_type: string;
    storage_connection_info: JsonValue;
    owner: {
      __typename: 'origin_user';
      id: string;
      name?: string | null;
      email: string;
    };
    shares_aggregate: {
      __typename?: 'origin_share_aggregate';
      aggregate?: {
        __typename?: 'origin_share_aggregate_fields';
        count: number;
      } | null;
    };
  };
  user__shares: Array<{
    __typename?: 'origin_user__share';
    user: {
      __typename: 'origin_user';
      id: string;
      name?: string | null;
      email: string;
    };
  }>;
  group__shares: Array<{
    __typename?: 'origin_group__share';
    group: {
      __typename: 'origin_group';
      id: string;
      name: string;
      description?: string | null;
    };
  }>;
  snapshots: Array<{
    __typename: 'origin_snapshot';
    id: string;
    created_at: string;
    storage_connection_info?: JsonValue | null;
    share_id: string;
    transform_config: JsonValue;
  }>;
};

export type GroupMinFragment = {
  __typename: 'origin_group';
  id: string;
  name: string;
  description?: string | null;
};

export type GroupFragment = {
  __typename?: 'origin_group';
  id: string;
  name: string;
  description?: string | null;
  user__groups: Array<{
    __typename?: 'origin_user__group';
    user: {
      __typename: 'origin_user';
      id: string;
      name?: string | null;
      email: string;
    };
  }>;
  group__shares_aggregate: {
    __typename?: 'origin_group__share_aggregate';
    aggregate?: {
      __typename?: 'origin_group__share_aggregate_fields';
      count: number;
    } | null;
  };
};

export type CredentialFragment = {
  __typename: 'origin_credential';
  id: string;
  name: string;
  description?: string | null;
  type: string;
  resources?: JsonValue | null;
};

export type SnapshotFragment = {
  __typename: 'origin_snapshot';
  id: string;
  created_at: string;
  storage_connection_info?: JsonValue | null;
  share_id: string;
  transform_config: JsonValue;
};

export type PolicyFragment = {
  __typename: 'origin_policy';
  id: string;
  name: string;
  status: string;
  location?: JsonValue | null;
  documents?: Array<JsonValue> | null;
  type?: string | null;
  source?: string | null;
};

export type UpsertUserMutationVariables = Exact<{
  email: Scalars['String']['input'];
  name?: InputMaybe<Scalars['String']['input']>;
}>;

export type UpsertUserMutationResult = {
  __typename?: 'mutation_root';
  insert_origin_user_one?: {
    __typename: 'origin_user';
    created_at: string;
    updated_at: string;
    id: string;
    name?: string | null;
    email: string;
    user__roles: Array<{
      __typename?: 'origin_user__role';
      role: { __typename?: 'origin_role'; id: string; name: string };
    }>;
    user__groups: Array<{
      __typename?: 'origin_user__group';
      group: {
        __typename: 'origin_group';
        id: string;
        name: string;
        description?: string | null;
      };
    }>;
    user__organizations: Array<{
      __typename?: 'origin_user__organization';
      id: string;
      external_auth_id: string;
      created_at: string;
      organization: {
        __typename: 'origin_organization';
        id: string;
        external_auth_id: string;
        name: string;
        slug: string;
      };
    }>;
    sourceMinimals: Array<{
      __typename: 'origin_source';
      id: string;
      created_at: string;
      updated_at: string;
      name: string;
      type: string;
      storage_type: string;
      storage_connection_info: JsonValue;
      owner: {
        __typename: 'origin_user';
        id: string;
        name?: string | null;
        email: string;
      };
      shares_aggregate: {
        __typename?: 'origin_share_aggregate';
        aggregate?: {
          __typename?: 'origin_share_aggregate_fields';
          count: number;
        } | null;
      };
    }>;
    user__shares_aggregate: {
      __typename?: 'origin_user__share_aggregate';
      aggregate?: {
        __typename?: 'origin_user__share_aggregate_fields';
        count: number;
      } | null;
    };
  } | null;
};

export type UpsertUserWithOrganizationMutationVariables = Exact<{
  userEmail: Scalars['String']['input'];
  userName?: InputMaybe<Scalars['String']['input']>;
  userExternalAuthId?: InputMaybe<Scalars['String']['input']>;
  organizationExternalAuthId: Scalars['String']['input'];
  organizationSlug?: InputMaybe<Scalars['String']['input']>;
  organizationName?: InputMaybe<Scalars['String']['input']>;
}>;

export type UpsertUserWithOrganizationMutationResult = {
  __typename?: 'mutation_root';
  insert_origin_user_one?: {
    __typename?: 'origin_user';
    id: string;
    email: string;
    name?: string | null;
    created_at: string;
    updated_at: string;
    user__organizations: Array<{
      __typename?: 'origin_user__organization';
      id: string;
      external_auth_id: string;
      created_at: string;
      organization: {
        __typename?: 'origin_organization';
        id: string;
        name: string;
        external_auth_id: string;
        slug: string;
        created_at: string;
        updated_at: string;
      };
    }>;
  } | null;
};

export type UnlinkUserFromOrganizationWithAuthIdMutationVariables = Exact<{
  userExternalAuthId: Scalars['String']['input'];
}>;

export type UnlinkUserFromOrganizationWithAuthIdMutationResult = {
  __typename?: 'mutation_root';
  delete_origin_user__organization?: {
    __typename?: 'origin_user__organization_mutation_response';
    returning: Array<{
      __typename?: 'origin_user__organization';
      user: {
        __typename?: 'origin_user';
        id: string;
        user__organizations_aggregate: {
          __typename?: 'origin_user__organization_aggregate';
          aggregate?: {
            __typename?: 'origin_user__organization_aggregate_fields';
            count: number;
          } | null;
        };
      };
    }>;
  } | null;
};

export type DeleteUsersMutationVariables = Exact<{
  userIds: Array<Scalars['uuid']['input']> | Scalars['uuid']['input'];
}>;

export type DeleteUsersMutationResult = {
  __typename?: 'mutation_root';
  delete_origin_user?: {
    __typename?: 'origin_user_mutation_response';
    affected_rows: number;
  } | null;
};

export type UpsertOrganizationMutationVariables = Exact<{
  organizationExternalAuthId: Scalars['String']['input'];
  organizationSlug: Scalars['String']['input'];
  organizationName: Scalars['String']['input'];
}>;

export type UpsertOrganizationMutationResult = {
  __typename?: 'mutation_root';
  insert_origin_organization_one?: {
    __typename: 'origin_organization';
    created_at: string;
    updated_at: string;
    id: string;
    external_auth_id: string;
    name: string;
    slug: string;
    user__organizations: Array<{
      __typename?: 'origin_user__organization';
      id: string;
      external_auth_id: string;
      user: {
        __typename: 'origin_user';
        id: string;
        name?: string | null;
        email: string;
      };
    }>;
  } | null;
};

export type DeleteOrganizationWithAuthIdMutationVariables = Exact<{
  organizationExternalAuthId: Scalars['String']['input'];
}>;

export type DeleteOrganizationWithAuthIdMutationResult = {
  __typename?: 'mutation_root';
  delete_origin_organization?: {
    __typename?: 'origin_organization_mutation_response';
    affected_rows: number;
  } | null;
};

export type DeleteSourceMutationVariables = Exact<{
  id: Scalars['uuid']['input'];
}>;

export type DeleteSourceMutationResult = {
  __typename?: 'mutation_root';
  delete_origin_source_by_pk?: {
    __typename?: 'origin_source';
    id: string;
    name: string;
  } | null;
};

export type UpsertSourceMutationVariables = Exact<{
  object: Origin_Source_Insert_Input;
}>;

export type UpsertSourceMutationResult = {
  __typename?: 'mutation_root';
  insert_origin_source_one?: {
    __typename: 'origin_source';
    description?: string | null;
    size?: any | null;
    location?: JsonValue | null;
    credential_id?: string | null;
    id: string;
    created_at: string;
    updated_at: string;
    name: string;
    type: string;
    storage_type: string;
    storage_connection_info: JsonValue;
    shares: Array<{
      __typename: 'origin_share';
      id: string;
      name?: string | null;
      preview_url?: string | null;
      share_index: number;
      transform_config?: JsonValue | null;
      location?: JsonValue | null;
      source: {
        __typename: 'origin_source';
        id: string;
        created_at: string;
        updated_at: string;
        name: string;
        type: string;
        storage_type: string;
        storage_connection_info: JsonValue;
        owner: {
          __typename: 'origin_user';
          id: string;
          name?: string | null;
          email: string;
        };
        shares_aggregate: {
          __typename?: 'origin_share_aggregate';
          aggregate?: {
            __typename?: 'origin_share_aggregate_fields';
            count: number;
          } | null;
        };
      };
      user__shares: Array<{
        __typename?: 'origin_user__share';
        user: {
          __typename: 'origin_user';
          id: string;
          name?: string | null;
          email: string;
        };
      }>;
      group__shares: Array<{
        __typename?: 'origin_group__share';
        group: {
          __typename: 'origin_group';
          id: string;
          name: string;
          description?: string | null;
        };
      }>;
      snapshots: Array<{
        __typename: 'origin_snapshot';
        id: string;
        created_at: string;
        storage_connection_info?: JsonValue | null;
        share_id: string;
        transform_config: JsonValue;
      }>;
    }>;
    credential?: {
      __typename: 'origin_credential';
      id: string;
      name: string;
      description?: string | null;
      type: string;
      resources?: JsonValue | null;
    } | null;
    owner: {
      __typename: 'origin_user';
      id: string;
      name?: string | null;
      email: string;
    };
    shares_aggregate: {
      __typename?: 'origin_share_aggregate';
      aggregate?: {
        __typename?: 'origin_share_aggregate_fields';
        count: number;
      } | null;
    };
  } | null;
};

export type UpsertUserSharesMutationVariables = Exact<{
  objects:
    | Array<Origin_User__Share_Insert_Input>
    | Origin_User__Share_Insert_Input;
}>;

export type UpsertUserSharesMutationResult = {
  __typename?: 'mutation_root';
  insert_origin_user__share?: {
    __typename?: 'origin_user__share_mutation_response';
    affected_rows: number;
  } | null;
};

export type InsertShareMutationVariables = Exact<{
  share: Origin_Share_Insert_Input;
}>;

export type InsertShareMutationResult = {
  __typename?: 'mutation_root';
  insert_origin_share_one?: {
    __typename: 'origin_share';
    id: string;
    name?: string | null;
    preview_url?: string | null;
    share_index: number;
    transform_config?: JsonValue | null;
    location?: JsonValue | null;
    source: {
      __typename: 'origin_source';
      id: string;
      created_at: string;
      updated_at: string;
      name: string;
      type: string;
      storage_type: string;
      storage_connection_info: JsonValue;
      owner: {
        __typename: 'origin_user';
        id: string;
        name?: string | null;
        email: string;
      };
      shares_aggregate: {
        __typename?: 'origin_share_aggregate';
        aggregate?: {
          __typename?: 'origin_share_aggregate_fields';
          count: number;
        } | null;
      };
    };
    user__shares: Array<{
      __typename?: 'origin_user__share';
      user: {
        __typename: 'origin_user';
        id: string;
        name?: string | null;
        email: string;
      };
    }>;
    group__shares: Array<{
      __typename?: 'origin_group__share';
      group: {
        __typename: 'origin_group';
        id: string;
        name: string;
        description?: string | null;
      };
    }>;
    snapshots: Array<{
      __typename: 'origin_snapshot';
      id: string;
      created_at: string;
      storage_connection_info?: JsonValue | null;
      share_id: string;
      transform_config: JsonValue;
    }>;
  } | null;
};

export type UpdateShareMutationVariables = Exact<{
  id: Scalars['uuid']['input'];
  name?: InputMaybe<Scalars['String']['input']>;
  location?: InputMaybe<Scalars['jsonb']['input']>;
  transform_config: Scalars['jsonb']['input'];
  recipient_users:
    | Array<Origin_User__Share_Insert_Input>
    | Origin_User__Share_Insert_Input;
  recipient_groups:
    | Array<Origin_Group__Share_Insert_Input>
    | Origin_Group__Share_Insert_Input;
  recipient_user_id_whitelist:
    | Array<Scalars['uuid']['input']>
    | Scalars['uuid']['input'];
  recipient_group_id_whitelist:
    | Array<Scalars['uuid']['input']>
    | Scalars['uuid']['input'];
}>;

export type UpdateShareMutationResult = {
  __typename?: 'mutation_root';
  update_origin_share_by_pk?: {
    __typename: 'origin_share';
    id: string;
    name?: string | null;
    preview_url?: string | null;
    share_index: number;
    transform_config?: JsonValue | null;
    location?: JsonValue | null;
    source: {
      __typename: 'origin_source';
      id: string;
      created_at: string;
      updated_at: string;
      name: string;
      type: string;
      storage_type: string;
      storage_connection_info: JsonValue;
      owner: {
        __typename: 'origin_user';
        id: string;
        name?: string | null;
        email: string;
      };
      shares_aggregate: {
        __typename?: 'origin_share_aggregate';
        aggregate?: {
          __typename?: 'origin_share_aggregate_fields';
          count: number;
        } | null;
      };
    };
    user__shares: Array<{
      __typename?: 'origin_user__share';
      user: {
        __typename: 'origin_user';
        id: string;
        name?: string | null;
        email: string;
      };
    }>;
    group__shares: Array<{
      __typename?: 'origin_group__share';
      group: {
        __typename: 'origin_group';
        id: string;
        name: string;
        description?: string | null;
      };
    }>;
    snapshots: Array<{
      __typename: 'origin_snapshot';
      id: string;
      created_at: string;
      storage_connection_info?: JsonValue | null;
      share_id: string;
      transform_config: JsonValue;
    }>;
  } | null;
  insert_user_recipients?: {
    __typename?: 'origin_user__share_mutation_response';
    affected_rows: number;
  } | null;
  insert_group_recipients?: {
    __typename?: 'origin_group__share_mutation_response';
    affected_rows: number;
  } | null;
  delete_invalid_user_recipients?: {
    __typename?: 'origin_user__share_mutation_response';
    affected_rows: number;
  } | null;
  delete_invalid_group_recipients?: {
    __typename?: 'origin_group__share_mutation_response';
    affected_rows: number;
  } | null;
};

export type UpsertCredentialMutationVariables = Exact<{
  credential: Origin_Credential_Insert_Input;
}>;

export type UpsertCredentialMutationResult = {
  __typename?: 'mutation_root';
  insert_origin_credential_one?: {
    __typename: 'origin_credential';
    id: string;
    name: string;
    description?: string | null;
    type: string;
    resources?: JsonValue | null;
  } | null;
};

export type DeleteCredentialMutationVariables = Exact<{
  id: Scalars['uuid']['input'];
}>;

export type DeleteCredentialMutationResult = {
  __typename?: 'mutation_root';
  delete_origin_credential_by_pk?: {
    __typename?: 'origin_credential';
    id: string;
  } | null;
};

export type CreateSnapshotMutationVariables = Exact<{
  snapshot: Origin_Snapshot_Insert_Input;
}>;

export type CreateSnapshotMutationResult = {
  __typename?: 'mutation_root';
  insert_origin_snapshot_one?: {
    __typename: 'origin_snapshot';
    id: string;
    created_at: string;
    storage_connection_info?: JsonValue | null;
    share_id: string;
    transform_config: JsonValue;
  } | null;
};

export type SetSnapshotStorageConnectionInfoMutationVariables = Exact<{
  snapshotId: Scalars['uuid']['input'];
  storageConnectionInfo: Scalars['jsonb']['input'];
}>;

export type SetSnapshotStorageConnectionInfoMutationResult = {
  __typename?: 'mutation_root';
  update_origin_snapshot_by_pk?: {
    __typename: 'origin_snapshot';
    id: string;
    created_at: string;
    storage_connection_info?: JsonValue | null;
    share_id: string;
    transform_config: JsonValue;
  } | null;
};

export type CreateGroupMutationVariables = Exact<{
  name: Scalars['String']['input'];
  description?: InputMaybe<Scalars['String']['input']>;
}>;

export type CreateGroupMutationResult = {
  __typename?: 'mutation_root';
  insert_origin_group_one?: {
    __typename: 'origin_group';
    id: string;
    name: string;
    description?: string | null;
  } | null;
};

export type DeleteGroupMutationVariables = Exact<{
  id: Scalars['uuid']['input'];
}>;

export type DeleteGroupMutationResult = {
  __typename?: 'mutation_root';
  delete_origin_group_by_pk?: {
    __typename?: 'origin_group';
    id: string;
    name: string;
  } | null;
};

export type AddUserToGroupMutationVariables = Exact<{
  userId: Scalars['uuid']['input'];
  groupId: Scalars['uuid']['input'];
}>;

export type AddUserToGroupMutationResult = {
  __typename?: 'mutation_root';
  insert_origin_user__group_one?: {
    __typename?: 'origin_user__group';
    user_id: string;
    group_id: string;
  } | null;
};

export type RemoveUserFromGroupMutationVariables = Exact<{
  userId: Scalars['uuid']['input'];
  groupId: Scalars['uuid']['input'];
}>;

export type RemoveUserFromGroupMutationResult = {
  __typename?: 'mutation_root';
  delete_origin_user__group?: {
    __typename?: 'origin_user__group_mutation_response';
    affected_rows: number;
  } | null;
};

export type UpsertPolicyMutationVariables = Exact<{
  policy: Origin_Policy_Insert_Input;
}>;

export type UpsertPolicyMutationResult = {
  __typename?: 'mutation_root';
  insert_origin_policy_one?: {
    __typename: 'origin_policy';
    id: string;
    name: string;
    status: string;
    location?: JsonValue | null;
    documents?: Array<JsonValue> | null;
    type?: string | null;
    source?: string | null;
  } | null;
};

export type UpdatePolicyMutationVariables = Exact<{
  id: Scalars['uuid']['input'];
  object: Origin_Policy_Set_Input;
}>;

export type UpdatePolicyMutationResult = {
  __typename?: 'mutation_root';
  update_origin_policy_by_pk?: {
    __typename: 'origin_policy';
    id: string;
    name: string;
    status: string;
    location?: JsonValue | null;
    documents?: Array<JsonValue> | null;
    type?: string | null;
    source?: string | null;
  } | null;
};

export type DeletePolicyMutationVariables = Exact<{
  id: Scalars['uuid']['input'];
}>;

export type DeletePolicyMutationResult = {
  __typename?: 'mutation_root';
  delete_origin_policy_by_pk?: {
    __typename?: 'origin_policy';
    id: string;
    name: string;
  } | null;
};

export type GetUserQueryVariables = Exact<{
  email: Scalars['String']['input'];
}>;

export type GetUserQueryResult = {
  __typename?: 'query_root';
  origin_user: Array<{
    __typename: 'origin_user';
    created_at: string;
    updated_at: string;
    id: string;
    name?: string | null;
    email: string;
    user__roles: Array<{
      __typename?: 'origin_user__role';
      role: { __typename?: 'origin_role'; id: string; name: string };
    }>;
    user__groups: Array<{
      __typename?: 'origin_user__group';
      group: {
        __typename: 'origin_group';
        id: string;
        name: string;
        description?: string | null;
      };
    }>;
    user__organizations: Array<{
      __typename?: 'origin_user__organization';
      id: string;
      external_auth_id: string;
      created_at: string;
      organization: {
        __typename: 'origin_organization';
        id: string;
        external_auth_id: string;
        name: string;
        slug: string;
      };
    }>;
    sourceMinimals: Array<{
      __typename: 'origin_source';
      id: string;
      created_at: string;
      updated_at: string;
      name: string;
      type: string;
      storage_type: string;
      storage_connection_info: JsonValue;
      owner: {
        __typename: 'origin_user';
        id: string;
        name?: string | null;
        email: string;
      };
      shares_aggregate: {
        __typename?: 'origin_share_aggregate';
        aggregate?: {
          __typename?: 'origin_share_aggregate_fields';
          count: number;
        } | null;
      };
    }>;
    user__shares_aggregate: {
      __typename?: 'origin_user__share_aggregate';
      aggregate?: {
        __typename?: 'origin_user__share_aggregate_fields';
        count: number;
      } | null;
    };
  }>;
};

export type GetUsersOnlyAssociatedWithOrganizationQueryVariables = Exact<{
  organizationExternalAuthId: Scalars['String']['input'];
}>;

export type GetUsersOnlyAssociatedWithOrganizationQueryResult = {
  __typename?: 'query_root';
  origin_user: Array<{
    __typename: 'origin_user';
    id: string;
    name?: string | null;
    email: string;
  }>;
};

export type GetShareQueryVariables = Exact<{
  id: Scalars['uuid']['input'];
}>;

export type GetShareQueryResult = {
  __typename?: 'query_root';
  origin_share_by_pk?: {
    __typename: 'origin_share';
    id: string;
    name?: string | null;
    preview_url?: string | null;
    share_index: number;
    transform_config?: JsonValue | null;
    location?: JsonValue | null;
    source: {
      __typename: 'origin_source';
      id: string;
      created_at: string;
      updated_at: string;
      name: string;
      type: string;
      storage_type: string;
      storage_connection_info: JsonValue;
      owner: {
        __typename: 'origin_user';
        id: string;
        name?: string | null;
        email: string;
      };
      shares_aggregate: {
        __typename?: 'origin_share_aggregate';
        aggregate?: {
          __typename?: 'origin_share_aggregate_fields';
          count: number;
        } | null;
      };
    };
    user__shares: Array<{
      __typename?: 'origin_user__share';
      user: {
        __typename: 'origin_user';
        id: string;
        name?: string | null;
        email: string;
      };
    }>;
    group__shares: Array<{
      __typename?: 'origin_group__share';
      group: {
        __typename: 'origin_group';
        id: string;
        name: string;
        description?: string | null;
      };
    }>;
    snapshots: Array<{
      __typename: 'origin_snapshot';
      id: string;
      created_at: string;
      storage_connection_info?: JsonValue | null;
      share_id: string;
      transform_config: JsonValue;
    }>;
  } | null;
};

export type GetSourceQueryVariables = Exact<{
  id: Scalars['uuid']['input'];
}>;

export type GetSourceQueryResult = {
  __typename?: 'query_root';
  origin_source_by_pk?: {
    __typename: 'origin_source';
    description?: string | null;
    size?: any | null;
    location?: JsonValue | null;
    credential_id?: string | null;
    id: string;
    created_at: string;
    updated_at: string;
    name: string;
    type: string;
    storage_type: string;
    storage_connection_info: JsonValue;
    shares: Array<{
      __typename: 'origin_share';
      id: string;
      name?: string | null;
      preview_url?: string | null;
      share_index: number;
      transform_config?: JsonValue | null;
      location?: JsonValue | null;
      source: {
        __typename: 'origin_source';
        id: string;
        created_at: string;
        updated_at: string;
        name: string;
        type: string;
        storage_type: string;
        storage_connection_info: JsonValue;
        owner: {
          __typename: 'origin_user';
          id: string;
          name?: string | null;
          email: string;
        };
        shares_aggregate: {
          __typename?: 'origin_share_aggregate';
          aggregate?: {
            __typename?: 'origin_share_aggregate_fields';
            count: number;
          } | null;
        };
      };
      user__shares: Array<{
        __typename?: 'origin_user__share';
        user: {
          __typename: 'origin_user';
          id: string;
          name?: string | null;
          email: string;
        };
      }>;
      group__shares: Array<{
        __typename?: 'origin_group__share';
        group: {
          __typename: 'origin_group';
          id: string;
          name: string;
          description?: string | null;
        };
      }>;
      snapshots: Array<{
        __typename: 'origin_snapshot';
        id: string;
        created_at: string;
        storage_connection_info?: JsonValue | null;
        share_id: string;
        transform_config: JsonValue;
      }>;
    }>;
    credential?: {
      __typename: 'origin_credential';
      id: string;
      name: string;
      description?: string | null;
      type: string;
      resources?: JsonValue | null;
    } | null;
    owner: {
      __typename: 'origin_user';
      id: string;
      name?: string | null;
      email: string;
    };
    shares_aggregate: {
      __typename?: 'origin_share_aggregate';
      aggregate?: {
        __typename?: 'origin_share_aggregate_fields';
        count: number;
      } | null;
    };
  } | null;
};

export type GetSourcesQueryVariables = Exact<{ [key: string]: never }>;

export type GetSourcesQueryResult = {
  __typename?: 'query_root';
  origin_source: Array<{
    __typename: 'origin_source';
    id: string;
    created_at: string;
    updated_at: string;
    name: string;
    type: string;
    storage_type: string;
    storage_connection_info: JsonValue;
    owner: {
      __typename: 'origin_user';
      id: string;
      name?: string | null;
      email: string;
    };
    shares_aggregate: {
      __typename?: 'origin_share_aggregate';
      aggregate?: {
        __typename?: 'origin_share_aggregate_fields';
        count: number;
      } | null;
    };
  }>;
};

export type GetSharesForUserQueryVariables = Exact<{
  userId: Scalars['uuid']['input'];
}>;

export type GetSharesForUserQueryResult = {
  __typename?: 'query_root';
  origin_share: Array<{
    __typename: 'origin_share';
    id: string;
    name?: string | null;
    preview_url?: string | null;
    share_index: number;
    transform_config?: JsonValue | null;
    location?: JsonValue | null;
    source: {
      __typename: 'origin_source';
      id: string;
      created_at: string;
      updated_at: string;
      name: string;
      type: string;
      storage_type: string;
      storage_connection_info: JsonValue;
      owner: {
        __typename: 'origin_user';
        id: string;
        name?: string | null;
        email: string;
      };
      shares_aggregate: {
        __typename?: 'origin_share_aggregate';
        aggregate?: {
          __typename?: 'origin_share_aggregate_fields';
          count: number;
        } | null;
      };
    };
    user__shares: Array<{
      __typename?: 'origin_user__share';
      user: {
        __typename: 'origin_user';
        id: string;
        name?: string | null;
        email: string;
      };
    }>;
    group__shares: Array<{
      __typename?: 'origin_group__share';
      group: {
        __typename: 'origin_group';
        id: string;
        name: string;
        description?: string | null;
      };
    }>;
    snapshots: Array<{
      __typename: 'origin_snapshot';
      id: string;
      created_at: string;
      storage_connection_info?: JsonValue | null;
      share_id: string;
      transform_config: JsonValue;
    }>;
  }>;
};

export type GetUsersQueryVariables = Exact<{ [key: string]: never }>;

export type GetUsersQueryResult = {
  __typename?: 'query_root';
  origin_user: Array<{
    __typename: 'origin_user';
    id: string;
    name?: string | null;
    email: string;
  }>;
};

export type GetUsersWithGroupsQueryVariables = Exact<{ [key: string]: never }>;

export type GetUsersWithGroupsQueryResult = {
  __typename?: 'query_root';
  origin_user: Array<{
    __typename: 'origin_user';
    id: string;
    name?: string | null;
    email: string;
    user__groups: Array<{
      __typename?: 'origin_user__group';
      group: {
        __typename: 'origin_group';
        id: string;
        name: string;
        description?: string | null;
      };
    }>;
  }>;
};

export type GetGroupsQueryVariables = Exact<{ [key: string]: never }>;

export type GetGroupsQueryResult = {
  __typename?: 'query_root';
  origin_group: Array<{
    __typename: 'origin_group';
    id: string;
    name: string;
    description?: string | null;
  }>;
};

export type GetCredentialQueryVariables = Exact<{
  id: Scalars['uuid']['input'];
}>;

export type GetCredentialQueryResult = {
  __typename?: 'query_root';
  origin_credential_by_pk?: {
    __typename: 'origin_credential';
    id: string;
    name: string;
    description?: string | null;
    type: string;
    resources?: JsonValue | null;
  } | null;
};

export type GetCredentialsQueryVariables = Exact<{ [key: string]: never }>;

export type GetCredentialsQueryResult = {
  __typename?: 'query_root';
  origin_credential: Array<{
    __typename: 'origin_credential';
    id: string;
    name: string;
    description?: string | null;
    type: string;
    resources?: JsonValue | null;
  }>;
};

export type GetSnapshotQueryVariables = Exact<{
  id: Scalars['uuid']['input'];
}>;

export type GetSnapshotQueryResult = {
  __typename?: 'query_root';
  origin_snapshot_by_pk?: {
    __typename: 'origin_snapshot';
    id: string;
    created_at: string;
    storage_connection_info?: JsonValue | null;
    share_id: string;
    transform_config: JsonValue;
    share: {
      __typename: 'origin_share';
      id: string;
      name?: string | null;
      preview_url?: string | null;
      share_index: number;
      transform_config?: JsonValue | null;
      location?: JsonValue | null;
      source: {
        __typename: 'origin_source';
        id: string;
        created_at: string;
        updated_at: string;
        name: string;
        type: string;
        storage_type: string;
        storage_connection_info: JsonValue;
        owner: {
          __typename: 'origin_user';
          id: string;
          name?: string | null;
          email: string;
        };
        shares_aggregate: {
          __typename?: 'origin_share_aggregate';
          aggregate?: {
            __typename?: 'origin_share_aggregate_fields';
            count: number;
          } | null;
        };
      };
      user__shares: Array<{
        __typename?: 'origin_user__share';
        user: {
          __typename: 'origin_user';
          id: string;
          name?: string | null;
          email: string;
        };
      }>;
      group__shares: Array<{
        __typename?: 'origin_group__share';
        group: {
          __typename: 'origin_group';
          id: string;
          name: string;
          description?: string | null;
        };
      }>;
      snapshots: Array<{
        __typename: 'origin_snapshot';
        id: string;
        created_at: string;
        storage_connection_info?: JsonValue | null;
        share_id: string;
        transform_config: JsonValue;
      }>;
    };
  } | null;
};

export type GetPolicyQueryVariables = Exact<{
  id: Scalars['uuid']['input'];
}>;

export type GetPolicyQueryResult = {
  __typename?: 'query_root';
  origin_policy_by_pk?: {
    __typename: 'origin_policy';
    id: string;
    name: string;
    status: string;
    location?: JsonValue | null;
    documents?: Array<JsonValue> | null;
    type?: string | null;
    source?: string | null;
  } | null;
};

export type GetPoliciesQueryVariables = Exact<{ [key: string]: never }>;

export type GetPoliciesQueryResult = {
  __typename?: 'query_root';
  origin_policy: Array<{
    __typename: 'origin_policy';
    id: string;
    name: string;
    status: string;
    location?: JsonValue | null;
    documents?: Array<JsonValue> | null;
    type?: string | null;
    source?: string | null;
  }>;
};

export type GetPoliciesByIdsQueryVariables = Exact<{
  ids: Array<Scalars['uuid']['input']> | Scalars['uuid']['input'];
}>;

export type GetPoliciesByIdsQueryResult = {
  __typename?: 'query_root';
  origin_policy: Array<{
    __typename: 'origin_policy';
    id: string;
    name: string;
    status: string;
    location?: JsonValue | null;
    documents?: Array<JsonValue> | null;
    type?: string | null;
    source?: string | null;
  }>;
};

export type SourceSubscriptionSubscriptionVariables = Exact<{
  sourceId: Scalars['uuid']['input'];
}>;

export type SourceSubscriptionSubscriptionResult = {
  __typename?: 'subscription_root';
  origin_source: Array<{
    __typename: 'origin_source';
    description?: string | null;
    size?: any | null;
    location?: JsonValue | null;
    credential_id?: string | null;
    id: string;
    created_at: string;
    updated_at: string;
    name: string;
    type: string;
    storage_type: string;
    storage_connection_info: JsonValue;
    shares: Array<{
      __typename: 'origin_share';
      id: string;
      name?: string | null;
      preview_url?: string | null;
      share_index: number;
      transform_config?: JsonValue | null;
      location?: JsonValue | null;
      source: {
        __typename: 'origin_source';
        id: string;
        created_at: string;
        updated_at: string;
        name: string;
        type: string;
        storage_type: string;
        storage_connection_info: JsonValue;
        owner: {
          __typename: 'origin_user';
          id: string;
          name?: string | null;
          email: string;
        };
        shares_aggregate: {
          __typename?: 'origin_share_aggregate';
          aggregate?: {
            __typename?: 'origin_share_aggregate_fields';
            count: number;
          } | null;
        };
      };
      user__shares: Array<{
        __typename?: 'origin_user__share';
        user: {
          __typename: 'origin_user';
          id: string;
          name?: string | null;
          email: string;
        };
      }>;
      group__shares: Array<{
        __typename?: 'origin_group__share';
        group: {
          __typename: 'origin_group';
          id: string;
          name: string;
          description?: string | null;
        };
      }>;
      snapshots: Array<{
        __typename: 'origin_snapshot';
        id: string;
        created_at: string;
        storage_connection_info?: JsonValue | null;
        share_id: string;
        transform_config: JsonValue;
      }>;
    }>;
    credential?: {
      __typename: 'origin_credential';
      id: string;
      name: string;
      description?: string | null;
      type: string;
      resources?: JsonValue | null;
    } | null;
    owner: {
      __typename: 'origin_user';
      id: string;
      name?: string | null;
      email: string;
    };
    shares_aggregate: {
      __typename?: 'origin_share_aggregate';
      aggregate?: {
        __typename?: 'origin_share_aggregate_fields';
        count: number;
      } | null;
    };
  }>;
};

export type ShareSubscriptionSubscriptionVariables = Exact<{
  shareId: Scalars['uuid']['input'];
}>;

export type ShareSubscriptionSubscriptionResult = {
  __typename?: 'subscription_root';
  origin_share_by_pk?: {
    __typename: 'origin_share';
    id: string;
    name?: string | null;
    preview_url?: string | null;
    share_index: number;
    transform_config?: JsonValue | null;
    location?: JsonValue | null;
    source: {
      __typename: 'origin_source';
      id: string;
      created_at: string;
      updated_at: string;
      name: string;
      type: string;
      storage_type: string;
      storage_connection_info: JsonValue;
      owner: {
        __typename: 'origin_user';
        id: string;
        name?: string | null;
        email: string;
      };
      shares_aggregate: {
        __typename?: 'origin_share_aggregate';
        aggregate?: {
          __typename?: 'origin_share_aggregate_fields';
          count: number;
        } | null;
      };
    };
    user__shares: Array<{
      __typename?: 'origin_user__share';
      user: {
        __typename: 'origin_user';
        id: string;
        name?: string | null;
        email: string;
      };
    }>;
    group__shares: Array<{
      __typename?: 'origin_group__share';
      group: {
        __typename: 'origin_group';
        id: string;
        name: string;
        description?: string | null;
      };
    }>;
    snapshots: Array<{
      __typename: 'origin_snapshot';
      id: string;
      created_at: string;
      storage_connection_info?: JsonValue | null;
      share_id: string;
      transform_config: JsonValue;
    }>;
  } | null;
};

export type UserSubscriptionSubscriptionVariables = Exact<{
  email: Scalars['String']['input'];
}>;

export type UserSubscriptionSubscriptionResult = {
  __typename?: 'subscription_root';
  origin_user: Array<{
    __typename: 'origin_user';
    created_at: string;
    updated_at: string;
    id: string;
    name?: string | null;
    email: string;
    user__roles: Array<{
      __typename?: 'origin_user__role';
      role: { __typename?: 'origin_role'; id: string; name: string };
    }>;
    user__groups: Array<{
      __typename?: 'origin_user__group';
      group: {
        __typename: 'origin_group';
        id: string;
        name: string;
        description?: string | null;
      };
    }>;
    user__organizations: Array<{
      __typename?: 'origin_user__organization';
      id: string;
      external_auth_id: string;
      created_at: string;
      organization: {
        __typename: 'origin_organization';
        id: string;
        external_auth_id: string;
        name: string;
        slug: string;
      };
    }>;
    sourceMinimals: Array<{
      __typename: 'origin_source';
      id: string;
      created_at: string;
      updated_at: string;
      name: string;
      type: string;
      storage_type: string;
      storage_connection_info: JsonValue;
      owner: {
        __typename: 'origin_user';
        id: string;
        name?: string | null;
        email: string;
      };
      shares_aggregate: {
        __typename?: 'origin_share_aggregate';
        aggregate?: {
          __typename?: 'origin_share_aggregate_fields';
          count: number;
        } | null;
      };
    }>;
    user__shares_aggregate: {
      __typename?: 'origin_user__share_aggregate';
      aggregate?: {
        __typename?: 'origin_user__share_aggregate_fields';
        count: number;
      } | null;
    };
  }>;
};

export type RoleSubscriptionSubscriptionVariables = Exact<{
  [key: string]: never;
}>;

export type RoleSubscriptionSubscriptionResult = {
  __typename?: 'subscription_root';
  origin_role: Array<{ __typename?: 'origin_role'; id: string; name: string }>;
};

export type PolicySubscriptionSubscriptionVariables = Exact<{
  [key: string]: never;
}>;

export type PolicySubscriptionSubscriptionResult = {
  __typename?: 'subscription_root';
  origin_policy: Array<{
    __typename: 'origin_policy';
    id: string;
    name: string;
    status: string;
    location?: JsonValue | null;
    documents?: Array<JsonValue> | null;
    type?: string | null;
    source?: string | null;
  }>;
};

export type ResolverTypeWrapper<T> = Promise<T> | T;

export type ResolverWithResolve<TResult, TParent, TContext, TArgs> = {
  resolve: ResolverFn<TResult, TParent, TContext, TArgs>;
};
export type Resolver<TResult, TParent = {}, TContext = {}, TArgs = {}> =
  | ResolverFn<TResult, TParent, TContext, TArgs>
  | ResolverWithResolve<TResult, TParent, TContext, TArgs>;

export type ResolverFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo,
) => Promise<TResult> | TResult;

export type SubscriptionSubscribeFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo,
) => AsyncIterable<TResult> | Promise<AsyncIterable<TResult>>;

export type SubscriptionResolveFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo,
) => TResult | Promise<TResult>;

export interface SubscriptionSubscriberObject<
  TResult,
  TKey extends string,
  TParent,
  TContext,
  TArgs,
> {
  subscribe: SubscriptionSubscribeFn<
    { [key in TKey]: TResult },
    TParent,
    TContext,
    TArgs
  >;
  resolve?: SubscriptionResolveFn<
    TResult,
    { [key in TKey]: TResult },
    TContext,
    TArgs
  >;
}

export interface SubscriptionResolverObject<TResult, TParent, TContext, TArgs> {
  subscribe: SubscriptionSubscribeFn<any, TParent, TContext, TArgs>;
  resolve: SubscriptionResolveFn<TResult, any, TContext, TArgs>;
}

export type SubscriptionObject<
  TResult,
  TKey extends string,
  TParent,
  TContext,
  TArgs,
> =
  | SubscriptionSubscriberObject<TResult, TKey, TParent, TContext, TArgs>
  | SubscriptionResolverObject<TResult, TParent, TContext, TArgs>;

export type SubscriptionResolver<
  TResult,
  TKey extends string,
  TParent = {},
  TContext = {},
  TArgs = {},
> =
  | ((
      ...args: any[]
    ) => SubscriptionObject<TResult, TKey, TParent, TContext, TArgs>)
  | SubscriptionObject<TResult, TKey, TParent, TContext, TArgs>;

export type TypeResolveFn<TTypes, TParent = {}, TContext = {}> = (
  parent: TParent,
  context: TContext,
  info: GraphQLResolveInfo,
) => Maybe<TTypes> | Promise<Maybe<TTypes>>;

export type IsTypeOfResolverFn<T = {}, TContext = {}> = (
  obj: T,
  context: TContext,
  info: GraphQLResolveInfo,
) => boolean | Promise<boolean>;

export type NextResolverFn<T> = () => Promise<T>;

export type DirectiveResolverFn<
  TResult = {},
  TParent = {},
  TContext = {},
  TArgs = {},
> = (
  next: NextResolverFn<TResult>,
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo,
) => TResult | Promise<TResult>;

/** Mapping between all available schema types and the resolvers types */
export type ResolversTypes = {
  Boolean: ResolverTypeWrapper<Scalars['Boolean']['output']>;
  Float: ResolverTypeWrapper<Scalars['Float']['output']>;
  Int: ResolverTypeWrapper<Scalars['Int']['output']>;
  Int_comparison_exp: Int_Comparison_Exp;
  String: ResolverTypeWrapper<Scalars['String']['output']>;
  String_comparison_exp: String_Comparison_Exp;
  bigint: ResolverTypeWrapper<Scalars['bigint']['output']>;
  bigint_comparison_exp: Bigint_Comparison_Exp;
  cursor_ordering: Cursor_Ordering;
  jsonb: ResolverTypeWrapper<Scalars['jsonb']['output']>;
  jsonb_array_comparison_exp: Jsonb_Array_Comparison_Exp;
  jsonb_cast_exp: Jsonb_Cast_Exp;
  jsonb_comparison_exp: Jsonb_Comparison_Exp;
  mutation_root: ResolverTypeWrapper<{}>;
  order_by: Order_By;
  origin_credential: ResolverTypeWrapper<Origin_Credential>;
  origin_credential_aggregate: ResolverTypeWrapper<Origin_Credential_Aggregate>;
  origin_credential_aggregate_fields: ResolverTypeWrapper<Origin_Credential_Aggregate_Fields>;
  origin_credential_append_input: Origin_Credential_Append_Input;
  origin_credential_bool_exp: Origin_Credential_Bool_Exp;
  origin_credential_constraint: Origin_Credential_Constraint;
  origin_credential_delete_at_path_input: Origin_Credential_Delete_At_Path_Input;
  origin_credential_delete_elem_input: Origin_Credential_Delete_Elem_Input;
  origin_credential_delete_key_input: Origin_Credential_Delete_Key_Input;
  origin_credential_insert_input: Origin_Credential_Insert_Input;
  origin_credential_max_fields: ResolverTypeWrapper<Origin_Credential_Max_Fields>;
  origin_credential_min_fields: ResolverTypeWrapper<Origin_Credential_Min_Fields>;
  origin_credential_mutation_response: ResolverTypeWrapper<Origin_Credential_Mutation_Response>;
  origin_credential_obj_rel_insert_input: Origin_Credential_Obj_Rel_Insert_Input;
  origin_credential_on_conflict: Origin_Credential_On_Conflict;
  origin_credential_order_by: Origin_Credential_Order_By;
  origin_credential_pk_columns_input: Origin_Credential_Pk_Columns_Input;
  origin_credential_prepend_input: Origin_Credential_Prepend_Input;
  origin_credential_select_column: Origin_Credential_Select_Column;
  origin_credential_set_input: Origin_Credential_Set_Input;
  origin_credential_stream_cursor_input: Origin_Credential_Stream_Cursor_Input;
  origin_credential_stream_cursor_value_input: Origin_Credential_Stream_Cursor_Value_Input;
  origin_credential_update_column: Origin_Credential_Update_Column;
  origin_credential_updates: Origin_Credential_Updates;
  origin_group: ResolverTypeWrapper<Origin_Group>;
  origin_group__share: ResolverTypeWrapper<Origin_Group__Share>;
  origin_group__share_aggregate: ResolverTypeWrapper<Origin_Group__Share_Aggregate>;
  origin_group__share_aggregate_bool_exp: Origin_Group__Share_Aggregate_Bool_Exp;
  origin_group__share_aggregate_bool_exp_count: Origin_Group__Share_Aggregate_Bool_Exp_Count;
  origin_group__share_aggregate_fields: ResolverTypeWrapper<Origin_Group__Share_Aggregate_Fields>;
  origin_group__share_aggregate_order_by: Origin_Group__Share_Aggregate_Order_By;
  origin_group__share_arr_rel_insert_input: Origin_Group__Share_Arr_Rel_Insert_Input;
  origin_group__share_bool_exp: Origin_Group__Share_Bool_Exp;
  origin_group__share_constraint: Origin_Group__Share_Constraint;
  origin_group__share_insert_input: Origin_Group__Share_Insert_Input;
  origin_group__share_max_fields: ResolverTypeWrapper<Origin_Group__Share_Max_Fields>;
  origin_group__share_max_order_by: Origin_Group__Share_Max_Order_By;
  origin_group__share_min_fields: ResolverTypeWrapper<Origin_Group__Share_Min_Fields>;
  origin_group__share_min_order_by: Origin_Group__Share_Min_Order_By;
  origin_group__share_mutation_response: ResolverTypeWrapper<Origin_Group__Share_Mutation_Response>;
  origin_group__share_on_conflict: Origin_Group__Share_On_Conflict;
  origin_group__share_order_by: Origin_Group__Share_Order_By;
  origin_group__share_pk_columns_input: Origin_Group__Share_Pk_Columns_Input;
  origin_group__share_select_column: Origin_Group__Share_Select_Column;
  origin_group__share_set_input: Origin_Group__Share_Set_Input;
  origin_group__share_stream_cursor_input: Origin_Group__Share_Stream_Cursor_Input;
  origin_group__share_stream_cursor_value_input: Origin_Group__Share_Stream_Cursor_Value_Input;
  origin_group__share_update_column: Origin_Group__Share_Update_Column;
  origin_group__share_updates: Origin_Group__Share_Updates;
  origin_group_aggregate: ResolverTypeWrapper<Origin_Group_Aggregate>;
  origin_group_aggregate_fields: ResolverTypeWrapper<Origin_Group_Aggregate_Fields>;
  origin_group_bool_exp: Origin_Group_Bool_Exp;
  origin_group_constraint: Origin_Group_Constraint;
  origin_group_insert_input: Origin_Group_Insert_Input;
  origin_group_max_fields: ResolverTypeWrapper<Origin_Group_Max_Fields>;
  origin_group_min_fields: ResolverTypeWrapper<Origin_Group_Min_Fields>;
  origin_group_mutation_response: ResolverTypeWrapper<Origin_Group_Mutation_Response>;
  origin_group_obj_rel_insert_input: Origin_Group_Obj_Rel_Insert_Input;
  origin_group_on_conflict: Origin_Group_On_Conflict;
  origin_group_order_by: Origin_Group_Order_By;
  origin_group_pk_columns_input: Origin_Group_Pk_Columns_Input;
  origin_group_select_column: Origin_Group_Select_Column;
  origin_group_set_input: Origin_Group_Set_Input;
  origin_group_stream_cursor_input: Origin_Group_Stream_Cursor_Input;
  origin_group_stream_cursor_value_input: Origin_Group_Stream_Cursor_Value_Input;
  origin_group_update_column: Origin_Group_Update_Column;
  origin_group_updates: Origin_Group_Updates;
  origin_organization: ResolverTypeWrapper<Origin_Organization>;
  origin_organization_aggregate: ResolverTypeWrapper<Origin_Organization_Aggregate>;
  origin_organization_aggregate_fields: ResolverTypeWrapper<Origin_Organization_Aggregate_Fields>;
  origin_organization_bool_exp: Origin_Organization_Bool_Exp;
  origin_organization_constraint: Origin_Organization_Constraint;
  origin_organization_insert_input: Origin_Organization_Insert_Input;
  origin_organization_max_fields: ResolverTypeWrapper<Origin_Organization_Max_Fields>;
  origin_organization_min_fields: ResolverTypeWrapper<Origin_Organization_Min_Fields>;
  origin_organization_mutation_response: ResolverTypeWrapper<Origin_Organization_Mutation_Response>;
  origin_organization_obj_rel_insert_input: Origin_Organization_Obj_Rel_Insert_Input;
  origin_organization_on_conflict: Origin_Organization_On_Conflict;
  origin_organization_order_by: Origin_Organization_Order_By;
  origin_organization_pk_columns_input: Origin_Organization_Pk_Columns_Input;
  origin_organization_select_column: Origin_Organization_Select_Column;
  origin_organization_set_input: Origin_Organization_Set_Input;
  origin_organization_stream_cursor_input: Origin_Organization_Stream_Cursor_Input;
  origin_organization_stream_cursor_value_input: Origin_Organization_Stream_Cursor_Value_Input;
  origin_organization_update_column: Origin_Organization_Update_Column;
  origin_organization_updates: Origin_Organization_Updates;
  origin_policy: ResolverTypeWrapper<Origin_Policy>;
  origin_policy_aggregate: ResolverTypeWrapper<Origin_Policy_Aggregate>;
  origin_policy_aggregate_fields: ResolverTypeWrapper<Origin_Policy_Aggregate_Fields>;
  origin_policy_append_input: Origin_Policy_Append_Input;
  origin_policy_bool_exp: Origin_Policy_Bool_Exp;
  origin_policy_constraint: Origin_Policy_Constraint;
  origin_policy_delete_at_path_input: Origin_Policy_Delete_At_Path_Input;
  origin_policy_delete_elem_input: Origin_Policy_Delete_Elem_Input;
  origin_policy_delete_key_input: Origin_Policy_Delete_Key_Input;
  origin_policy_insert_input: Origin_Policy_Insert_Input;
  origin_policy_max_fields: ResolverTypeWrapper<Origin_Policy_Max_Fields>;
  origin_policy_min_fields: ResolverTypeWrapper<Origin_Policy_Min_Fields>;
  origin_policy_mutation_response: ResolverTypeWrapper<Origin_Policy_Mutation_Response>;
  origin_policy_on_conflict: Origin_Policy_On_Conflict;
  origin_policy_order_by: Origin_Policy_Order_By;
  origin_policy_pk_columns_input: Origin_Policy_Pk_Columns_Input;
  origin_policy_prepend_input: Origin_Policy_Prepend_Input;
  origin_policy_select_column: Origin_Policy_Select_Column;
  origin_policy_set_input: Origin_Policy_Set_Input;
  origin_policy_stream_cursor_input: Origin_Policy_Stream_Cursor_Input;
  origin_policy_stream_cursor_value_input: Origin_Policy_Stream_Cursor_Value_Input;
  origin_policy_update_column: Origin_Policy_Update_Column;
  origin_policy_updates: Origin_Policy_Updates;
  origin_role: ResolverTypeWrapper<Origin_Role>;
  origin_role_aggregate: ResolverTypeWrapper<Origin_Role_Aggregate>;
  origin_role_aggregate_fields: ResolverTypeWrapper<Origin_Role_Aggregate_Fields>;
  origin_role_bool_exp: Origin_Role_Bool_Exp;
  origin_role_constraint: Origin_Role_Constraint;
  origin_role_insert_input: Origin_Role_Insert_Input;
  origin_role_max_fields: ResolverTypeWrapper<Origin_Role_Max_Fields>;
  origin_role_min_fields: ResolverTypeWrapper<Origin_Role_Min_Fields>;
  origin_role_mutation_response: ResolverTypeWrapper<Origin_Role_Mutation_Response>;
  origin_role_obj_rel_insert_input: Origin_Role_Obj_Rel_Insert_Input;
  origin_role_on_conflict: Origin_Role_On_Conflict;
  origin_role_order_by: Origin_Role_Order_By;
  origin_role_pk_columns_input: Origin_Role_Pk_Columns_Input;
  origin_role_select_column: Origin_Role_Select_Column;
  origin_role_set_input: Origin_Role_Set_Input;
  origin_role_stream_cursor_input: Origin_Role_Stream_Cursor_Input;
  origin_role_stream_cursor_value_input: Origin_Role_Stream_Cursor_Value_Input;
  origin_role_update_column: Origin_Role_Update_Column;
  origin_role_updates: Origin_Role_Updates;
  origin_share: ResolverTypeWrapper<Origin_Share>;
  origin_share_aggregate: ResolverTypeWrapper<Origin_Share_Aggregate>;
  origin_share_aggregate_bool_exp: Origin_Share_Aggregate_Bool_Exp;
  origin_share_aggregate_bool_exp_count: Origin_Share_Aggregate_Bool_Exp_Count;
  origin_share_aggregate_fields: ResolverTypeWrapper<Origin_Share_Aggregate_Fields>;
  origin_share_aggregate_order_by: Origin_Share_Aggregate_Order_By;
  origin_share_append_input: Origin_Share_Append_Input;
  origin_share_arr_rel_insert_input: Origin_Share_Arr_Rel_Insert_Input;
  origin_share_avg_fields: ResolverTypeWrapper<Origin_Share_Avg_Fields>;
  origin_share_avg_order_by: Origin_Share_Avg_Order_By;
  origin_share_bool_exp: Origin_Share_Bool_Exp;
  origin_share_constraint: Origin_Share_Constraint;
  origin_share_delete_at_path_input: Origin_Share_Delete_At_Path_Input;
  origin_share_delete_elem_input: Origin_Share_Delete_Elem_Input;
  origin_share_delete_key_input: Origin_Share_Delete_Key_Input;
  origin_share_inc_input: Origin_Share_Inc_Input;
  origin_share_insert_input: Origin_Share_Insert_Input;
  origin_share_max_fields: ResolverTypeWrapper<Origin_Share_Max_Fields>;
  origin_share_max_order_by: Origin_Share_Max_Order_By;
  origin_share_min_fields: ResolverTypeWrapper<Origin_Share_Min_Fields>;
  origin_share_min_order_by: Origin_Share_Min_Order_By;
  origin_share_mutation_response: ResolverTypeWrapper<Origin_Share_Mutation_Response>;
  origin_share_obj_rel_insert_input: Origin_Share_Obj_Rel_Insert_Input;
  origin_share_on_conflict: Origin_Share_On_Conflict;
  origin_share_order_by: Origin_Share_Order_By;
  origin_share_pk_columns_input: Origin_Share_Pk_Columns_Input;
  origin_share_prepend_input: Origin_Share_Prepend_Input;
  origin_share_select_column: Origin_Share_Select_Column;
  origin_share_set_input: Origin_Share_Set_Input;
  origin_share_stddev_fields: ResolverTypeWrapper<Origin_Share_Stddev_Fields>;
  origin_share_stddev_order_by: Origin_Share_Stddev_Order_By;
  origin_share_stddev_pop_fields: ResolverTypeWrapper<Origin_Share_Stddev_Pop_Fields>;
  origin_share_stddev_pop_order_by: Origin_Share_Stddev_Pop_Order_By;
  origin_share_stddev_samp_fields: ResolverTypeWrapper<Origin_Share_Stddev_Samp_Fields>;
  origin_share_stddev_samp_order_by: Origin_Share_Stddev_Samp_Order_By;
  origin_share_stream_cursor_input: Origin_Share_Stream_Cursor_Input;
  origin_share_stream_cursor_value_input: Origin_Share_Stream_Cursor_Value_Input;
  origin_share_sum_fields: ResolverTypeWrapper<Origin_Share_Sum_Fields>;
  origin_share_sum_order_by: Origin_Share_Sum_Order_By;
  origin_share_update_column: Origin_Share_Update_Column;
  origin_share_updates: Origin_Share_Updates;
  origin_share_var_pop_fields: ResolverTypeWrapper<Origin_Share_Var_Pop_Fields>;
  origin_share_var_pop_order_by: Origin_Share_Var_Pop_Order_By;
  origin_share_var_samp_fields: ResolverTypeWrapper<Origin_Share_Var_Samp_Fields>;
  origin_share_var_samp_order_by: Origin_Share_Var_Samp_Order_By;
  origin_share_variance_fields: ResolverTypeWrapper<Origin_Share_Variance_Fields>;
  origin_share_variance_order_by: Origin_Share_Variance_Order_By;
  origin_snapshot: ResolverTypeWrapper<Origin_Snapshot>;
  origin_snapshot_aggregate: ResolverTypeWrapper<Origin_Snapshot_Aggregate>;
  origin_snapshot_aggregate_bool_exp: Origin_Snapshot_Aggregate_Bool_Exp;
  origin_snapshot_aggregate_bool_exp_count: Origin_Snapshot_Aggregate_Bool_Exp_Count;
  origin_snapshot_aggregate_fields: ResolverTypeWrapper<Origin_Snapshot_Aggregate_Fields>;
  origin_snapshot_aggregate_order_by: Origin_Snapshot_Aggregate_Order_By;
  origin_snapshot_append_input: Origin_Snapshot_Append_Input;
  origin_snapshot_arr_rel_insert_input: Origin_Snapshot_Arr_Rel_Insert_Input;
  origin_snapshot_bool_exp: Origin_Snapshot_Bool_Exp;
  origin_snapshot_constraint: Origin_Snapshot_Constraint;
  origin_snapshot_delete_at_path_input: Origin_Snapshot_Delete_At_Path_Input;
  origin_snapshot_delete_elem_input: Origin_Snapshot_Delete_Elem_Input;
  origin_snapshot_delete_key_input: Origin_Snapshot_Delete_Key_Input;
  origin_snapshot_insert_input: Origin_Snapshot_Insert_Input;
  origin_snapshot_max_fields: ResolverTypeWrapper<Origin_Snapshot_Max_Fields>;
  origin_snapshot_max_order_by: Origin_Snapshot_Max_Order_By;
  origin_snapshot_min_fields: ResolverTypeWrapper<Origin_Snapshot_Min_Fields>;
  origin_snapshot_min_order_by: Origin_Snapshot_Min_Order_By;
  origin_snapshot_mutation_response: ResolverTypeWrapper<Origin_Snapshot_Mutation_Response>;
  origin_snapshot_on_conflict: Origin_Snapshot_On_Conflict;
  origin_snapshot_order_by: Origin_Snapshot_Order_By;
  origin_snapshot_pk_columns_input: Origin_Snapshot_Pk_Columns_Input;
  origin_snapshot_prepend_input: Origin_Snapshot_Prepend_Input;
  origin_snapshot_select_column: Origin_Snapshot_Select_Column;
  origin_snapshot_set_input: Origin_Snapshot_Set_Input;
  origin_snapshot_stream_cursor_input: Origin_Snapshot_Stream_Cursor_Input;
  origin_snapshot_stream_cursor_value_input: Origin_Snapshot_Stream_Cursor_Value_Input;
  origin_snapshot_update_column: Origin_Snapshot_Update_Column;
  origin_snapshot_updates: Origin_Snapshot_Updates;
  origin_source: ResolverTypeWrapper<Origin_Source>;
  origin_source_aggregate: ResolverTypeWrapper<Origin_Source_Aggregate>;
  origin_source_aggregate_bool_exp: Origin_Source_Aggregate_Bool_Exp;
  origin_source_aggregate_bool_exp_count: Origin_Source_Aggregate_Bool_Exp_Count;
  origin_source_aggregate_fields: ResolverTypeWrapper<Origin_Source_Aggregate_Fields>;
  origin_source_aggregate_order_by: Origin_Source_Aggregate_Order_By;
  origin_source_append_input: Origin_Source_Append_Input;
  origin_source_arr_rel_insert_input: Origin_Source_Arr_Rel_Insert_Input;
  origin_source_avg_fields: ResolverTypeWrapper<Origin_Source_Avg_Fields>;
  origin_source_avg_order_by: Origin_Source_Avg_Order_By;
  origin_source_bool_exp: Origin_Source_Bool_Exp;
  origin_source_constraint: Origin_Source_Constraint;
  origin_source_delete_at_path_input: Origin_Source_Delete_At_Path_Input;
  origin_source_delete_elem_input: Origin_Source_Delete_Elem_Input;
  origin_source_delete_key_input: Origin_Source_Delete_Key_Input;
  origin_source_inc_input: Origin_Source_Inc_Input;
  origin_source_insert_input: Origin_Source_Insert_Input;
  origin_source_max_fields: ResolverTypeWrapper<Origin_Source_Max_Fields>;
  origin_source_max_order_by: Origin_Source_Max_Order_By;
  origin_source_min_fields: ResolverTypeWrapper<Origin_Source_Min_Fields>;
  origin_source_min_order_by: Origin_Source_Min_Order_By;
  origin_source_mutation_response: ResolverTypeWrapper<Origin_Source_Mutation_Response>;
  origin_source_obj_rel_insert_input: Origin_Source_Obj_Rel_Insert_Input;
  origin_source_on_conflict: Origin_Source_On_Conflict;
  origin_source_order_by: Origin_Source_Order_By;
  origin_source_pk_columns_input: Origin_Source_Pk_Columns_Input;
  origin_source_prepend_input: Origin_Source_Prepend_Input;
  origin_source_select_column: Origin_Source_Select_Column;
  origin_source_set_input: Origin_Source_Set_Input;
  origin_source_stddev_fields: ResolverTypeWrapper<Origin_Source_Stddev_Fields>;
  origin_source_stddev_order_by: Origin_Source_Stddev_Order_By;
  origin_source_stddev_pop_fields: ResolverTypeWrapper<Origin_Source_Stddev_Pop_Fields>;
  origin_source_stddev_pop_order_by: Origin_Source_Stddev_Pop_Order_By;
  origin_source_stddev_samp_fields: ResolverTypeWrapper<Origin_Source_Stddev_Samp_Fields>;
  origin_source_stddev_samp_order_by: Origin_Source_Stddev_Samp_Order_By;
  origin_source_stream_cursor_input: Origin_Source_Stream_Cursor_Input;
  origin_source_stream_cursor_value_input: Origin_Source_Stream_Cursor_Value_Input;
  origin_source_sum_fields: ResolverTypeWrapper<Origin_Source_Sum_Fields>;
  origin_source_sum_order_by: Origin_Source_Sum_Order_By;
  origin_source_update_column: Origin_Source_Update_Column;
  origin_source_updates: Origin_Source_Updates;
  origin_source_var_pop_fields: ResolverTypeWrapper<Origin_Source_Var_Pop_Fields>;
  origin_source_var_pop_order_by: Origin_Source_Var_Pop_Order_By;
  origin_source_var_samp_fields: ResolverTypeWrapper<Origin_Source_Var_Samp_Fields>;
  origin_source_var_samp_order_by: Origin_Source_Var_Samp_Order_By;
  origin_source_variance_fields: ResolverTypeWrapper<Origin_Source_Variance_Fields>;
  origin_source_variance_order_by: Origin_Source_Variance_Order_By;
  origin_user: ResolverTypeWrapper<Origin_User>;
  origin_user__group: ResolverTypeWrapper<Origin_User__Group>;
  origin_user__group_aggregate: ResolverTypeWrapper<Origin_User__Group_Aggregate>;
  origin_user__group_aggregate_bool_exp: Origin_User__Group_Aggregate_Bool_Exp;
  origin_user__group_aggregate_bool_exp_count: Origin_User__Group_Aggregate_Bool_Exp_Count;
  origin_user__group_aggregate_fields: ResolverTypeWrapper<Origin_User__Group_Aggregate_Fields>;
  origin_user__group_aggregate_order_by: Origin_User__Group_Aggregate_Order_By;
  origin_user__group_arr_rel_insert_input: Origin_User__Group_Arr_Rel_Insert_Input;
  origin_user__group_bool_exp: Origin_User__Group_Bool_Exp;
  origin_user__group_constraint: Origin_User__Group_Constraint;
  origin_user__group_insert_input: Origin_User__Group_Insert_Input;
  origin_user__group_max_fields: ResolverTypeWrapper<Origin_User__Group_Max_Fields>;
  origin_user__group_max_order_by: Origin_User__Group_Max_Order_By;
  origin_user__group_min_fields: ResolverTypeWrapper<Origin_User__Group_Min_Fields>;
  origin_user__group_min_order_by: Origin_User__Group_Min_Order_By;
  origin_user__group_mutation_response: ResolverTypeWrapper<Origin_User__Group_Mutation_Response>;
  origin_user__group_on_conflict: Origin_User__Group_On_Conflict;
  origin_user__group_order_by: Origin_User__Group_Order_By;
  origin_user__group_pk_columns_input: Origin_User__Group_Pk_Columns_Input;
  origin_user__group_select_column: Origin_User__Group_Select_Column;
  origin_user__group_set_input: Origin_User__Group_Set_Input;
  origin_user__group_stream_cursor_input: Origin_User__Group_Stream_Cursor_Input;
  origin_user__group_stream_cursor_value_input: Origin_User__Group_Stream_Cursor_Value_Input;
  origin_user__group_update_column: Origin_User__Group_Update_Column;
  origin_user__group_updates: Origin_User__Group_Updates;
  origin_user__organization: ResolverTypeWrapper<Origin_User__Organization>;
  origin_user__organization_aggregate: ResolverTypeWrapper<Origin_User__Organization_Aggregate>;
  origin_user__organization_aggregate_bool_exp: Origin_User__Organization_Aggregate_Bool_Exp;
  origin_user__organization_aggregate_bool_exp_count: Origin_User__Organization_Aggregate_Bool_Exp_Count;
  origin_user__organization_aggregate_fields: ResolverTypeWrapper<Origin_User__Organization_Aggregate_Fields>;
  origin_user__organization_aggregate_order_by: Origin_User__Organization_Aggregate_Order_By;
  origin_user__organization_arr_rel_insert_input: Origin_User__Organization_Arr_Rel_Insert_Input;
  origin_user__organization_bool_exp: Origin_User__Organization_Bool_Exp;
  origin_user__organization_constraint: Origin_User__Organization_Constraint;
  origin_user__organization_insert_input: Origin_User__Organization_Insert_Input;
  origin_user__organization_max_fields: ResolverTypeWrapper<Origin_User__Organization_Max_Fields>;
  origin_user__organization_max_order_by: Origin_User__Organization_Max_Order_By;
  origin_user__organization_min_fields: ResolverTypeWrapper<Origin_User__Organization_Min_Fields>;
  origin_user__organization_min_order_by: Origin_User__Organization_Min_Order_By;
  origin_user__organization_mutation_response: ResolverTypeWrapper<Origin_User__Organization_Mutation_Response>;
  origin_user__organization_on_conflict: Origin_User__Organization_On_Conflict;
  origin_user__organization_order_by: Origin_User__Organization_Order_By;
  origin_user__organization_pk_columns_input: Origin_User__Organization_Pk_Columns_Input;
  origin_user__organization_select_column: Origin_User__Organization_Select_Column;
  origin_user__organization_set_input: Origin_User__Organization_Set_Input;
  origin_user__organization_stream_cursor_input: Origin_User__Organization_Stream_Cursor_Input;
  origin_user__organization_stream_cursor_value_input: Origin_User__Organization_Stream_Cursor_Value_Input;
  origin_user__organization_update_column: Origin_User__Organization_Update_Column;
  origin_user__organization_updates: Origin_User__Organization_Updates;
  origin_user__role: ResolverTypeWrapper<Origin_User__Role>;
  origin_user__role_aggregate: ResolverTypeWrapper<Origin_User__Role_Aggregate>;
  origin_user__role_aggregate_bool_exp: Origin_User__Role_Aggregate_Bool_Exp;
  origin_user__role_aggregate_bool_exp_count: Origin_User__Role_Aggregate_Bool_Exp_Count;
  origin_user__role_aggregate_fields: ResolverTypeWrapper<Origin_User__Role_Aggregate_Fields>;
  origin_user__role_aggregate_order_by: Origin_User__Role_Aggregate_Order_By;
  origin_user__role_arr_rel_insert_input: Origin_User__Role_Arr_Rel_Insert_Input;
  origin_user__role_bool_exp: Origin_User__Role_Bool_Exp;
  origin_user__role_constraint: Origin_User__Role_Constraint;
  origin_user__role_insert_input: Origin_User__Role_Insert_Input;
  origin_user__role_max_fields: ResolverTypeWrapper<Origin_User__Role_Max_Fields>;
  origin_user__role_max_order_by: Origin_User__Role_Max_Order_By;
  origin_user__role_min_fields: ResolverTypeWrapper<Origin_User__Role_Min_Fields>;
  origin_user__role_min_order_by: Origin_User__Role_Min_Order_By;
  origin_user__role_mutation_response: ResolverTypeWrapper<Origin_User__Role_Mutation_Response>;
  origin_user__role_on_conflict: Origin_User__Role_On_Conflict;
  origin_user__role_order_by: Origin_User__Role_Order_By;
  origin_user__role_pk_columns_input: Origin_User__Role_Pk_Columns_Input;
  origin_user__role_select_column: Origin_User__Role_Select_Column;
  origin_user__role_set_input: Origin_User__Role_Set_Input;
  origin_user__role_stream_cursor_input: Origin_User__Role_Stream_Cursor_Input;
  origin_user__role_stream_cursor_value_input: Origin_User__Role_Stream_Cursor_Value_Input;
  origin_user__role_update_column: Origin_User__Role_Update_Column;
  origin_user__role_updates: Origin_User__Role_Updates;
  origin_user__share: ResolverTypeWrapper<Origin_User__Share>;
  origin_user__share_aggregate: ResolverTypeWrapper<Origin_User__Share_Aggregate>;
  origin_user__share_aggregate_bool_exp: Origin_User__Share_Aggregate_Bool_Exp;
  origin_user__share_aggregate_bool_exp_count: Origin_User__Share_Aggregate_Bool_Exp_Count;
  origin_user__share_aggregate_fields: ResolverTypeWrapper<Origin_User__Share_Aggregate_Fields>;
  origin_user__share_aggregate_order_by: Origin_User__Share_Aggregate_Order_By;
  origin_user__share_arr_rel_insert_input: Origin_User__Share_Arr_Rel_Insert_Input;
  origin_user__share_bool_exp: Origin_User__Share_Bool_Exp;
  origin_user__share_constraint: Origin_User__Share_Constraint;
  origin_user__share_insert_input: Origin_User__Share_Insert_Input;
  origin_user__share_max_fields: ResolverTypeWrapper<Origin_User__Share_Max_Fields>;
  origin_user__share_max_order_by: Origin_User__Share_Max_Order_By;
  origin_user__share_min_fields: ResolverTypeWrapper<Origin_User__Share_Min_Fields>;
  origin_user__share_min_order_by: Origin_User__Share_Min_Order_By;
  origin_user__share_mutation_response: ResolverTypeWrapper<Origin_User__Share_Mutation_Response>;
  origin_user__share_on_conflict: Origin_User__Share_On_Conflict;
  origin_user__share_order_by: Origin_User__Share_Order_By;
  origin_user__share_pk_columns_input: Origin_User__Share_Pk_Columns_Input;
  origin_user__share_select_column: Origin_User__Share_Select_Column;
  origin_user__share_set_input: Origin_User__Share_Set_Input;
  origin_user__share_stream_cursor_input: Origin_User__Share_Stream_Cursor_Input;
  origin_user__share_stream_cursor_value_input: Origin_User__Share_Stream_Cursor_Value_Input;
  origin_user__share_update_column: Origin_User__Share_Update_Column;
  origin_user__share_updates: Origin_User__Share_Updates;
  origin_user_aggregate: ResolverTypeWrapper<Origin_User_Aggregate>;
  origin_user_aggregate_fields: ResolverTypeWrapper<Origin_User_Aggregate_Fields>;
  origin_user_bool_exp: Origin_User_Bool_Exp;
  origin_user_constraint: Origin_User_Constraint;
  origin_user_insert_input: Origin_User_Insert_Input;
  origin_user_max_fields: ResolverTypeWrapper<Origin_User_Max_Fields>;
  origin_user_min_fields: ResolverTypeWrapper<Origin_User_Min_Fields>;
  origin_user_mutation_response: ResolverTypeWrapper<Origin_User_Mutation_Response>;
  origin_user_obj_rel_insert_input: Origin_User_Obj_Rel_Insert_Input;
  origin_user_on_conflict: Origin_User_On_Conflict;
  origin_user_order_by: Origin_User_Order_By;
  origin_user_pk_columns_input: Origin_User_Pk_Columns_Input;
  origin_user_select_column: Origin_User_Select_Column;
  origin_user_set_input: Origin_User_Set_Input;
  origin_user_stream_cursor_input: Origin_User_Stream_Cursor_Input;
  origin_user_stream_cursor_value_input: Origin_User_Stream_Cursor_Value_Input;
  origin_user_update_column: Origin_User_Update_Column;
  origin_user_updates: Origin_User_Updates;
  query_root: ResolverTypeWrapper<{}>;
  subscription_root: ResolverTypeWrapper<{}>;
  timestamptz: ResolverTypeWrapper<Scalars['timestamptz']['output']>;
  timestamptz_comparison_exp: Timestamptz_Comparison_Exp;
  uuid: ResolverTypeWrapper<Scalars['uuid']['output']>;
  uuid_comparison_exp: Uuid_Comparison_Exp;
};

/** Mapping between all available schema types and the resolvers parents */
export type ResolversParentTypes = {
  Boolean: Scalars['Boolean']['output'];
  Float: Scalars['Float']['output'];
  Int: Scalars['Int']['output'];
  Int_comparison_exp: Int_Comparison_Exp;
  String: Scalars['String']['output'];
  String_comparison_exp: String_Comparison_Exp;
  bigint: Scalars['bigint']['output'];
  bigint_comparison_exp: Bigint_Comparison_Exp;
  jsonb: Scalars['jsonb']['output'];
  jsonb_array_comparison_exp: Jsonb_Array_Comparison_Exp;
  jsonb_cast_exp: Jsonb_Cast_Exp;
  jsonb_comparison_exp: Jsonb_Comparison_Exp;
  mutation_root: {};
  origin_credential: Origin_Credential;
  origin_credential_aggregate: Origin_Credential_Aggregate;
  origin_credential_aggregate_fields: Origin_Credential_Aggregate_Fields;
  origin_credential_append_input: Origin_Credential_Append_Input;
  origin_credential_bool_exp: Origin_Credential_Bool_Exp;
  origin_credential_delete_at_path_input: Origin_Credential_Delete_At_Path_Input;
  origin_credential_delete_elem_input: Origin_Credential_Delete_Elem_Input;
  origin_credential_delete_key_input: Origin_Credential_Delete_Key_Input;
  origin_credential_insert_input: Origin_Credential_Insert_Input;
  origin_credential_max_fields: Origin_Credential_Max_Fields;
  origin_credential_min_fields: Origin_Credential_Min_Fields;
  origin_credential_mutation_response: Origin_Credential_Mutation_Response;
  origin_credential_obj_rel_insert_input: Origin_Credential_Obj_Rel_Insert_Input;
  origin_credential_on_conflict: Origin_Credential_On_Conflict;
  origin_credential_order_by: Origin_Credential_Order_By;
  origin_credential_pk_columns_input: Origin_Credential_Pk_Columns_Input;
  origin_credential_prepend_input: Origin_Credential_Prepend_Input;
  origin_credential_set_input: Origin_Credential_Set_Input;
  origin_credential_stream_cursor_input: Origin_Credential_Stream_Cursor_Input;
  origin_credential_stream_cursor_value_input: Origin_Credential_Stream_Cursor_Value_Input;
  origin_credential_updates: Origin_Credential_Updates;
  origin_group: Origin_Group;
  origin_group__share: Origin_Group__Share;
  origin_group__share_aggregate: Origin_Group__Share_Aggregate;
  origin_group__share_aggregate_bool_exp: Origin_Group__Share_Aggregate_Bool_Exp;
  origin_group__share_aggregate_bool_exp_count: Origin_Group__Share_Aggregate_Bool_Exp_Count;
  origin_group__share_aggregate_fields: Origin_Group__Share_Aggregate_Fields;
  origin_group__share_aggregate_order_by: Origin_Group__Share_Aggregate_Order_By;
  origin_group__share_arr_rel_insert_input: Origin_Group__Share_Arr_Rel_Insert_Input;
  origin_group__share_bool_exp: Origin_Group__Share_Bool_Exp;
  origin_group__share_insert_input: Origin_Group__Share_Insert_Input;
  origin_group__share_max_fields: Origin_Group__Share_Max_Fields;
  origin_group__share_max_order_by: Origin_Group__Share_Max_Order_By;
  origin_group__share_min_fields: Origin_Group__Share_Min_Fields;
  origin_group__share_min_order_by: Origin_Group__Share_Min_Order_By;
  origin_group__share_mutation_response: Origin_Group__Share_Mutation_Response;
  origin_group__share_on_conflict: Origin_Group__Share_On_Conflict;
  origin_group__share_order_by: Origin_Group__Share_Order_By;
  origin_group__share_pk_columns_input: Origin_Group__Share_Pk_Columns_Input;
  origin_group__share_set_input: Origin_Group__Share_Set_Input;
  origin_group__share_stream_cursor_input: Origin_Group__Share_Stream_Cursor_Input;
  origin_group__share_stream_cursor_value_input: Origin_Group__Share_Stream_Cursor_Value_Input;
  origin_group__share_updates: Origin_Group__Share_Updates;
  origin_group_aggregate: Origin_Group_Aggregate;
  origin_group_aggregate_fields: Origin_Group_Aggregate_Fields;
  origin_group_bool_exp: Origin_Group_Bool_Exp;
  origin_group_insert_input: Origin_Group_Insert_Input;
  origin_group_max_fields: Origin_Group_Max_Fields;
  origin_group_min_fields: Origin_Group_Min_Fields;
  origin_group_mutation_response: Origin_Group_Mutation_Response;
  origin_group_obj_rel_insert_input: Origin_Group_Obj_Rel_Insert_Input;
  origin_group_on_conflict: Origin_Group_On_Conflict;
  origin_group_order_by: Origin_Group_Order_By;
  origin_group_pk_columns_input: Origin_Group_Pk_Columns_Input;
  origin_group_set_input: Origin_Group_Set_Input;
  origin_group_stream_cursor_input: Origin_Group_Stream_Cursor_Input;
  origin_group_stream_cursor_value_input: Origin_Group_Stream_Cursor_Value_Input;
  origin_group_updates: Origin_Group_Updates;
  origin_organization: Origin_Organization;
  origin_organization_aggregate: Origin_Organization_Aggregate;
  origin_organization_aggregate_fields: Origin_Organization_Aggregate_Fields;
  origin_organization_bool_exp: Origin_Organization_Bool_Exp;
  origin_organization_insert_input: Origin_Organization_Insert_Input;
  origin_organization_max_fields: Origin_Organization_Max_Fields;
  origin_organization_min_fields: Origin_Organization_Min_Fields;
  origin_organization_mutation_response: Origin_Organization_Mutation_Response;
  origin_organization_obj_rel_insert_input: Origin_Organization_Obj_Rel_Insert_Input;
  origin_organization_on_conflict: Origin_Organization_On_Conflict;
  origin_organization_order_by: Origin_Organization_Order_By;
  origin_organization_pk_columns_input: Origin_Organization_Pk_Columns_Input;
  origin_organization_set_input: Origin_Organization_Set_Input;
  origin_organization_stream_cursor_input: Origin_Organization_Stream_Cursor_Input;
  origin_organization_stream_cursor_value_input: Origin_Organization_Stream_Cursor_Value_Input;
  origin_organization_updates: Origin_Organization_Updates;
  origin_policy: Origin_Policy;
  origin_policy_aggregate: Origin_Policy_Aggregate;
  origin_policy_aggregate_fields: Origin_Policy_Aggregate_Fields;
  origin_policy_append_input: Origin_Policy_Append_Input;
  origin_policy_bool_exp: Origin_Policy_Bool_Exp;
  origin_policy_delete_at_path_input: Origin_Policy_Delete_At_Path_Input;
  origin_policy_delete_elem_input: Origin_Policy_Delete_Elem_Input;
  origin_policy_delete_key_input: Origin_Policy_Delete_Key_Input;
  origin_policy_insert_input: Origin_Policy_Insert_Input;
  origin_policy_max_fields: Origin_Policy_Max_Fields;
  origin_policy_min_fields: Origin_Policy_Min_Fields;
  origin_policy_mutation_response: Origin_Policy_Mutation_Response;
  origin_policy_on_conflict: Origin_Policy_On_Conflict;
  origin_policy_order_by: Origin_Policy_Order_By;
  origin_policy_pk_columns_input: Origin_Policy_Pk_Columns_Input;
  origin_policy_prepend_input: Origin_Policy_Prepend_Input;
  origin_policy_set_input: Origin_Policy_Set_Input;
  origin_policy_stream_cursor_input: Origin_Policy_Stream_Cursor_Input;
  origin_policy_stream_cursor_value_input: Origin_Policy_Stream_Cursor_Value_Input;
  origin_policy_updates: Origin_Policy_Updates;
  origin_role: Origin_Role;
  origin_role_aggregate: Origin_Role_Aggregate;
  origin_role_aggregate_fields: Origin_Role_Aggregate_Fields;
  origin_role_bool_exp: Origin_Role_Bool_Exp;
  origin_role_insert_input: Origin_Role_Insert_Input;
  origin_role_max_fields: Origin_Role_Max_Fields;
  origin_role_min_fields: Origin_Role_Min_Fields;
  origin_role_mutation_response: Origin_Role_Mutation_Response;
  origin_role_obj_rel_insert_input: Origin_Role_Obj_Rel_Insert_Input;
  origin_role_on_conflict: Origin_Role_On_Conflict;
  origin_role_order_by: Origin_Role_Order_By;
  origin_role_pk_columns_input: Origin_Role_Pk_Columns_Input;
  origin_role_set_input: Origin_Role_Set_Input;
  origin_role_stream_cursor_input: Origin_Role_Stream_Cursor_Input;
  origin_role_stream_cursor_value_input: Origin_Role_Stream_Cursor_Value_Input;
  origin_role_updates: Origin_Role_Updates;
  origin_share: Origin_Share;
  origin_share_aggregate: Origin_Share_Aggregate;
  origin_share_aggregate_bool_exp: Origin_Share_Aggregate_Bool_Exp;
  origin_share_aggregate_bool_exp_count: Origin_Share_Aggregate_Bool_Exp_Count;
  origin_share_aggregate_fields: Origin_Share_Aggregate_Fields;
  origin_share_aggregate_order_by: Origin_Share_Aggregate_Order_By;
  origin_share_append_input: Origin_Share_Append_Input;
  origin_share_arr_rel_insert_input: Origin_Share_Arr_Rel_Insert_Input;
  origin_share_avg_fields: Origin_Share_Avg_Fields;
  origin_share_avg_order_by: Origin_Share_Avg_Order_By;
  origin_share_bool_exp: Origin_Share_Bool_Exp;
  origin_share_delete_at_path_input: Origin_Share_Delete_At_Path_Input;
  origin_share_delete_elem_input: Origin_Share_Delete_Elem_Input;
  origin_share_delete_key_input: Origin_Share_Delete_Key_Input;
  origin_share_inc_input: Origin_Share_Inc_Input;
  origin_share_insert_input: Origin_Share_Insert_Input;
  origin_share_max_fields: Origin_Share_Max_Fields;
  origin_share_max_order_by: Origin_Share_Max_Order_By;
  origin_share_min_fields: Origin_Share_Min_Fields;
  origin_share_min_order_by: Origin_Share_Min_Order_By;
  origin_share_mutation_response: Origin_Share_Mutation_Response;
  origin_share_obj_rel_insert_input: Origin_Share_Obj_Rel_Insert_Input;
  origin_share_on_conflict: Origin_Share_On_Conflict;
  origin_share_order_by: Origin_Share_Order_By;
  origin_share_pk_columns_input: Origin_Share_Pk_Columns_Input;
  origin_share_prepend_input: Origin_Share_Prepend_Input;
  origin_share_set_input: Origin_Share_Set_Input;
  origin_share_stddev_fields: Origin_Share_Stddev_Fields;
  origin_share_stddev_order_by: Origin_Share_Stddev_Order_By;
  origin_share_stddev_pop_fields: Origin_Share_Stddev_Pop_Fields;
  origin_share_stddev_pop_order_by: Origin_Share_Stddev_Pop_Order_By;
  origin_share_stddev_samp_fields: Origin_Share_Stddev_Samp_Fields;
  origin_share_stddev_samp_order_by: Origin_Share_Stddev_Samp_Order_By;
  origin_share_stream_cursor_input: Origin_Share_Stream_Cursor_Input;
  origin_share_stream_cursor_value_input: Origin_Share_Stream_Cursor_Value_Input;
  origin_share_sum_fields: Origin_Share_Sum_Fields;
  origin_share_sum_order_by: Origin_Share_Sum_Order_By;
  origin_share_updates: Origin_Share_Updates;
  origin_share_var_pop_fields: Origin_Share_Var_Pop_Fields;
  origin_share_var_pop_order_by: Origin_Share_Var_Pop_Order_By;
  origin_share_var_samp_fields: Origin_Share_Var_Samp_Fields;
  origin_share_var_samp_order_by: Origin_Share_Var_Samp_Order_By;
  origin_share_variance_fields: Origin_Share_Variance_Fields;
  origin_share_variance_order_by: Origin_Share_Variance_Order_By;
  origin_snapshot: Origin_Snapshot;
  origin_snapshot_aggregate: Origin_Snapshot_Aggregate;
  origin_snapshot_aggregate_bool_exp: Origin_Snapshot_Aggregate_Bool_Exp;
  origin_snapshot_aggregate_bool_exp_count: Origin_Snapshot_Aggregate_Bool_Exp_Count;
  origin_snapshot_aggregate_fields: Origin_Snapshot_Aggregate_Fields;
  origin_snapshot_aggregate_order_by: Origin_Snapshot_Aggregate_Order_By;
  origin_snapshot_append_input: Origin_Snapshot_Append_Input;
  origin_snapshot_arr_rel_insert_input: Origin_Snapshot_Arr_Rel_Insert_Input;
  origin_snapshot_bool_exp: Origin_Snapshot_Bool_Exp;
  origin_snapshot_delete_at_path_input: Origin_Snapshot_Delete_At_Path_Input;
  origin_snapshot_delete_elem_input: Origin_Snapshot_Delete_Elem_Input;
  origin_snapshot_delete_key_input: Origin_Snapshot_Delete_Key_Input;
  origin_snapshot_insert_input: Origin_Snapshot_Insert_Input;
  origin_snapshot_max_fields: Origin_Snapshot_Max_Fields;
  origin_snapshot_max_order_by: Origin_Snapshot_Max_Order_By;
  origin_snapshot_min_fields: Origin_Snapshot_Min_Fields;
  origin_snapshot_min_order_by: Origin_Snapshot_Min_Order_By;
  origin_snapshot_mutation_response: Origin_Snapshot_Mutation_Response;
  origin_snapshot_on_conflict: Origin_Snapshot_On_Conflict;
  origin_snapshot_order_by: Origin_Snapshot_Order_By;
  origin_snapshot_pk_columns_input: Origin_Snapshot_Pk_Columns_Input;
  origin_snapshot_prepend_input: Origin_Snapshot_Prepend_Input;
  origin_snapshot_set_input: Origin_Snapshot_Set_Input;
  origin_snapshot_stream_cursor_input: Origin_Snapshot_Stream_Cursor_Input;
  origin_snapshot_stream_cursor_value_input: Origin_Snapshot_Stream_Cursor_Value_Input;
  origin_snapshot_updates: Origin_Snapshot_Updates;
  origin_source: Origin_Source;
  origin_source_aggregate: Origin_Source_Aggregate;
  origin_source_aggregate_bool_exp: Origin_Source_Aggregate_Bool_Exp;
  origin_source_aggregate_bool_exp_count: Origin_Source_Aggregate_Bool_Exp_Count;
  origin_source_aggregate_fields: Origin_Source_Aggregate_Fields;
  origin_source_aggregate_order_by: Origin_Source_Aggregate_Order_By;
  origin_source_append_input: Origin_Source_Append_Input;
  origin_source_arr_rel_insert_input: Origin_Source_Arr_Rel_Insert_Input;
  origin_source_avg_fields: Origin_Source_Avg_Fields;
  origin_source_avg_order_by: Origin_Source_Avg_Order_By;
  origin_source_bool_exp: Origin_Source_Bool_Exp;
  origin_source_delete_at_path_input: Origin_Source_Delete_At_Path_Input;
  origin_source_delete_elem_input: Origin_Source_Delete_Elem_Input;
  origin_source_delete_key_input: Origin_Source_Delete_Key_Input;
  origin_source_inc_input: Origin_Source_Inc_Input;
  origin_source_insert_input: Origin_Source_Insert_Input;
  origin_source_max_fields: Origin_Source_Max_Fields;
  origin_source_max_order_by: Origin_Source_Max_Order_By;
  origin_source_min_fields: Origin_Source_Min_Fields;
  origin_source_min_order_by: Origin_Source_Min_Order_By;
  origin_source_mutation_response: Origin_Source_Mutation_Response;
  origin_source_obj_rel_insert_input: Origin_Source_Obj_Rel_Insert_Input;
  origin_source_on_conflict: Origin_Source_On_Conflict;
  origin_source_order_by: Origin_Source_Order_By;
  origin_source_pk_columns_input: Origin_Source_Pk_Columns_Input;
  origin_source_prepend_input: Origin_Source_Prepend_Input;
  origin_source_set_input: Origin_Source_Set_Input;
  origin_source_stddev_fields: Origin_Source_Stddev_Fields;
  origin_source_stddev_order_by: Origin_Source_Stddev_Order_By;
  origin_source_stddev_pop_fields: Origin_Source_Stddev_Pop_Fields;
  origin_source_stddev_pop_order_by: Origin_Source_Stddev_Pop_Order_By;
  origin_source_stddev_samp_fields: Origin_Source_Stddev_Samp_Fields;
  origin_source_stddev_samp_order_by: Origin_Source_Stddev_Samp_Order_By;
  origin_source_stream_cursor_input: Origin_Source_Stream_Cursor_Input;
  origin_source_stream_cursor_value_input: Origin_Source_Stream_Cursor_Value_Input;
  origin_source_sum_fields: Origin_Source_Sum_Fields;
  origin_source_sum_order_by: Origin_Source_Sum_Order_By;
  origin_source_updates: Origin_Source_Updates;
  origin_source_var_pop_fields: Origin_Source_Var_Pop_Fields;
  origin_source_var_pop_order_by: Origin_Source_Var_Pop_Order_By;
  origin_source_var_samp_fields: Origin_Source_Var_Samp_Fields;
  origin_source_var_samp_order_by: Origin_Source_Var_Samp_Order_By;
  origin_source_variance_fields: Origin_Source_Variance_Fields;
  origin_source_variance_order_by: Origin_Source_Variance_Order_By;
  origin_user: Origin_User;
  origin_user__group: Origin_User__Group;
  origin_user__group_aggregate: Origin_User__Group_Aggregate;
  origin_user__group_aggregate_bool_exp: Origin_User__Group_Aggregate_Bool_Exp;
  origin_user__group_aggregate_bool_exp_count: Origin_User__Group_Aggregate_Bool_Exp_Count;
  origin_user__group_aggregate_fields: Origin_User__Group_Aggregate_Fields;
  origin_user__group_aggregate_order_by: Origin_User__Group_Aggregate_Order_By;
  origin_user__group_arr_rel_insert_input: Origin_User__Group_Arr_Rel_Insert_Input;
  origin_user__group_bool_exp: Origin_User__Group_Bool_Exp;
  origin_user__group_insert_input: Origin_User__Group_Insert_Input;
  origin_user__group_max_fields: Origin_User__Group_Max_Fields;
  origin_user__group_max_order_by: Origin_User__Group_Max_Order_By;
  origin_user__group_min_fields: Origin_User__Group_Min_Fields;
  origin_user__group_min_order_by: Origin_User__Group_Min_Order_By;
  origin_user__group_mutation_response: Origin_User__Group_Mutation_Response;
  origin_user__group_on_conflict: Origin_User__Group_On_Conflict;
  origin_user__group_order_by: Origin_User__Group_Order_By;
  origin_user__group_pk_columns_input: Origin_User__Group_Pk_Columns_Input;
  origin_user__group_set_input: Origin_User__Group_Set_Input;
  origin_user__group_stream_cursor_input: Origin_User__Group_Stream_Cursor_Input;
  origin_user__group_stream_cursor_value_input: Origin_User__Group_Stream_Cursor_Value_Input;
  origin_user__group_updates: Origin_User__Group_Updates;
  origin_user__organization: Origin_User__Organization;
  origin_user__organization_aggregate: Origin_User__Organization_Aggregate;
  origin_user__organization_aggregate_bool_exp: Origin_User__Organization_Aggregate_Bool_Exp;
  origin_user__organization_aggregate_bool_exp_count: Origin_User__Organization_Aggregate_Bool_Exp_Count;
  origin_user__organization_aggregate_fields: Origin_User__Organization_Aggregate_Fields;
  origin_user__organization_aggregate_order_by: Origin_User__Organization_Aggregate_Order_By;
  origin_user__organization_arr_rel_insert_input: Origin_User__Organization_Arr_Rel_Insert_Input;
  origin_user__organization_bool_exp: Origin_User__Organization_Bool_Exp;
  origin_user__organization_insert_input: Origin_User__Organization_Insert_Input;
  origin_user__organization_max_fields: Origin_User__Organization_Max_Fields;
  origin_user__organization_max_order_by: Origin_User__Organization_Max_Order_By;
  origin_user__organization_min_fields: Origin_User__Organization_Min_Fields;
  origin_user__organization_min_order_by: Origin_User__Organization_Min_Order_By;
  origin_user__organization_mutation_response: Origin_User__Organization_Mutation_Response;
  origin_user__organization_on_conflict: Origin_User__Organization_On_Conflict;
  origin_user__organization_order_by: Origin_User__Organization_Order_By;
  origin_user__organization_pk_columns_input: Origin_User__Organization_Pk_Columns_Input;
  origin_user__organization_set_input: Origin_User__Organization_Set_Input;
  origin_user__organization_stream_cursor_input: Origin_User__Organization_Stream_Cursor_Input;
  origin_user__organization_stream_cursor_value_input: Origin_User__Organization_Stream_Cursor_Value_Input;
  origin_user__organization_updates: Origin_User__Organization_Updates;
  origin_user__role: Origin_User__Role;
  origin_user__role_aggregate: Origin_User__Role_Aggregate;
  origin_user__role_aggregate_bool_exp: Origin_User__Role_Aggregate_Bool_Exp;
  origin_user__role_aggregate_bool_exp_count: Origin_User__Role_Aggregate_Bool_Exp_Count;
  origin_user__role_aggregate_fields: Origin_User__Role_Aggregate_Fields;
  origin_user__role_aggregate_order_by: Origin_User__Role_Aggregate_Order_By;
  origin_user__role_arr_rel_insert_input: Origin_User__Role_Arr_Rel_Insert_Input;
  origin_user__role_bool_exp: Origin_User__Role_Bool_Exp;
  origin_user__role_insert_input: Origin_User__Role_Insert_Input;
  origin_user__role_max_fields: Origin_User__Role_Max_Fields;
  origin_user__role_max_order_by: Origin_User__Role_Max_Order_By;
  origin_user__role_min_fields: Origin_User__Role_Min_Fields;
  origin_user__role_min_order_by: Origin_User__Role_Min_Order_By;
  origin_user__role_mutation_response: Origin_User__Role_Mutation_Response;
  origin_user__role_on_conflict: Origin_User__Role_On_Conflict;
  origin_user__role_order_by: Origin_User__Role_Order_By;
  origin_user__role_pk_columns_input: Origin_User__Role_Pk_Columns_Input;
  origin_user__role_set_input: Origin_User__Role_Set_Input;
  origin_user__role_stream_cursor_input: Origin_User__Role_Stream_Cursor_Input;
  origin_user__role_stream_cursor_value_input: Origin_User__Role_Stream_Cursor_Value_Input;
  origin_user__role_updates: Origin_User__Role_Updates;
  origin_user__share: Origin_User__Share;
  origin_user__share_aggregate: Origin_User__Share_Aggregate;
  origin_user__share_aggregate_bool_exp: Origin_User__Share_Aggregate_Bool_Exp;
  origin_user__share_aggregate_bool_exp_count: Origin_User__Share_Aggregate_Bool_Exp_Count;
  origin_user__share_aggregate_fields: Origin_User__Share_Aggregate_Fields;
  origin_user__share_aggregate_order_by: Origin_User__Share_Aggregate_Order_By;
  origin_user__share_arr_rel_insert_input: Origin_User__Share_Arr_Rel_Insert_Input;
  origin_user__share_bool_exp: Origin_User__Share_Bool_Exp;
  origin_user__share_insert_input: Origin_User__Share_Insert_Input;
  origin_user__share_max_fields: Origin_User__Share_Max_Fields;
  origin_user__share_max_order_by: Origin_User__Share_Max_Order_By;
  origin_user__share_min_fields: Origin_User__Share_Min_Fields;
  origin_user__share_min_order_by: Origin_User__Share_Min_Order_By;
  origin_user__share_mutation_response: Origin_User__Share_Mutation_Response;
  origin_user__share_on_conflict: Origin_User__Share_On_Conflict;
  origin_user__share_order_by: Origin_User__Share_Order_By;
  origin_user__share_pk_columns_input: Origin_User__Share_Pk_Columns_Input;
  origin_user__share_set_input: Origin_User__Share_Set_Input;
  origin_user__share_stream_cursor_input: Origin_User__Share_Stream_Cursor_Input;
  origin_user__share_stream_cursor_value_input: Origin_User__Share_Stream_Cursor_Value_Input;
  origin_user__share_updates: Origin_User__Share_Updates;
  origin_user_aggregate: Origin_User_Aggregate;
  origin_user_aggregate_fields: Origin_User_Aggregate_Fields;
  origin_user_bool_exp: Origin_User_Bool_Exp;
  origin_user_insert_input: Origin_User_Insert_Input;
  origin_user_max_fields: Origin_User_Max_Fields;
  origin_user_min_fields: Origin_User_Min_Fields;
  origin_user_mutation_response: Origin_User_Mutation_Response;
  origin_user_obj_rel_insert_input: Origin_User_Obj_Rel_Insert_Input;
  origin_user_on_conflict: Origin_User_On_Conflict;
  origin_user_order_by: Origin_User_Order_By;
  origin_user_pk_columns_input: Origin_User_Pk_Columns_Input;
  origin_user_set_input: Origin_User_Set_Input;
  origin_user_stream_cursor_input: Origin_User_Stream_Cursor_Input;
  origin_user_stream_cursor_value_input: Origin_User_Stream_Cursor_Value_Input;
  origin_user_updates: Origin_User_Updates;
  query_root: {};
  subscription_root: {};
  timestamptz: Scalars['timestamptz']['output'];
  timestamptz_comparison_exp: Timestamptz_Comparison_Exp;
  uuid: Scalars['uuid']['output'];
  uuid_comparison_exp: Uuid_Comparison_Exp;
};

export type CachedDirectiveArgs = {
  refresh?: Scalars['Boolean']['input'];
  ttl?: Scalars['Int']['input'];
};

export type CachedDirectiveResolver<
  Result,
  Parent,
  ContextType = any,
  Args = CachedDirectiveArgs,
> = DirectiveResolverFn<Result, Parent, ContextType, Args>;

export interface BigintScalarConfig
  extends GraphQLScalarTypeConfig<ResolversTypes['bigint'], any> {
  name: 'bigint';
}

export interface JsonbScalarConfig
  extends GraphQLScalarTypeConfig<ResolversTypes['jsonb'], any> {
  name: 'jsonb';
}

export type Mutation_RootResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['mutation_root'] = ResolversParentTypes['mutation_root'],
> = {
  delete_origin_credential?: Resolver<
    Maybe<ResolversTypes['origin_credential_mutation_response']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootDelete_Origin_CredentialArgs, 'where'>
  >;
  delete_origin_credential_by_pk?: Resolver<
    Maybe<ResolversTypes['origin_credential']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootDelete_Origin_Credential_By_PkArgs, 'id'>
  >;
  delete_origin_group?: Resolver<
    Maybe<ResolversTypes['origin_group_mutation_response']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootDelete_Origin_GroupArgs, 'where'>
  >;
  delete_origin_group__share?: Resolver<
    Maybe<ResolversTypes['origin_group__share_mutation_response']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootDelete_Origin_Group__ShareArgs, 'where'>
  >;
  delete_origin_group__share_by_pk?: Resolver<
    Maybe<ResolversTypes['origin_group__share']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootDelete_Origin_Group__Share_By_PkArgs, 'id'>
  >;
  delete_origin_group_by_pk?: Resolver<
    Maybe<ResolversTypes['origin_group']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootDelete_Origin_Group_By_PkArgs, 'id'>
  >;
  delete_origin_organization?: Resolver<
    Maybe<ResolversTypes['origin_organization_mutation_response']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootDelete_Origin_OrganizationArgs, 'where'>
  >;
  delete_origin_organization_by_pk?: Resolver<
    Maybe<ResolversTypes['origin_organization']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootDelete_Origin_Organization_By_PkArgs, 'id'>
  >;
  delete_origin_policy?: Resolver<
    Maybe<ResolversTypes['origin_policy_mutation_response']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootDelete_Origin_PolicyArgs, 'where'>
  >;
  delete_origin_policy_by_pk?: Resolver<
    Maybe<ResolversTypes['origin_policy']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootDelete_Origin_Policy_By_PkArgs, 'id'>
  >;
  delete_origin_role?: Resolver<
    Maybe<ResolversTypes['origin_role_mutation_response']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootDelete_Origin_RoleArgs, 'where'>
  >;
  delete_origin_role_by_pk?: Resolver<
    Maybe<ResolversTypes['origin_role']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootDelete_Origin_Role_By_PkArgs, 'id'>
  >;
  delete_origin_share?: Resolver<
    Maybe<ResolversTypes['origin_share_mutation_response']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootDelete_Origin_ShareArgs, 'where'>
  >;
  delete_origin_share_by_pk?: Resolver<
    Maybe<ResolversTypes['origin_share']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootDelete_Origin_Share_By_PkArgs, 'id'>
  >;
  delete_origin_snapshot?: Resolver<
    Maybe<ResolversTypes['origin_snapshot_mutation_response']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootDelete_Origin_SnapshotArgs, 'where'>
  >;
  delete_origin_snapshot_by_pk?: Resolver<
    Maybe<ResolversTypes['origin_snapshot']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootDelete_Origin_Snapshot_By_PkArgs, 'id'>
  >;
  delete_origin_source?: Resolver<
    Maybe<ResolversTypes['origin_source_mutation_response']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootDelete_Origin_SourceArgs, 'where'>
  >;
  delete_origin_source_by_pk?: Resolver<
    Maybe<ResolversTypes['origin_source']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootDelete_Origin_Source_By_PkArgs, 'id'>
  >;
  delete_origin_user?: Resolver<
    Maybe<ResolversTypes['origin_user_mutation_response']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootDelete_Origin_UserArgs, 'where'>
  >;
  delete_origin_user__group?: Resolver<
    Maybe<ResolversTypes['origin_user__group_mutation_response']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootDelete_Origin_User__GroupArgs, 'where'>
  >;
  delete_origin_user__group_by_pk?: Resolver<
    Maybe<ResolversTypes['origin_user__group']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootDelete_Origin_User__Group_By_PkArgs, 'id'>
  >;
  delete_origin_user__organization?: Resolver<
    Maybe<ResolversTypes['origin_user__organization_mutation_response']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootDelete_Origin_User__OrganizationArgs, 'where'>
  >;
  delete_origin_user__organization_by_pk?: Resolver<
    Maybe<ResolversTypes['origin_user__organization']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootDelete_Origin_User__Organization_By_PkArgs, 'id'>
  >;
  delete_origin_user__role?: Resolver<
    Maybe<ResolversTypes['origin_user__role_mutation_response']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootDelete_Origin_User__RoleArgs, 'where'>
  >;
  delete_origin_user__role_by_pk?: Resolver<
    Maybe<ResolversTypes['origin_user__role']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootDelete_Origin_User__Role_By_PkArgs, 'id'>
  >;
  delete_origin_user__share?: Resolver<
    Maybe<ResolversTypes['origin_user__share_mutation_response']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootDelete_Origin_User__ShareArgs, 'where'>
  >;
  delete_origin_user__share_by_pk?: Resolver<
    Maybe<ResolversTypes['origin_user__share']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootDelete_Origin_User__Share_By_PkArgs, 'id'>
  >;
  delete_origin_user_by_pk?: Resolver<
    Maybe<ResolversTypes['origin_user']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootDelete_Origin_User_By_PkArgs, 'id'>
  >;
  insert_origin_credential?: Resolver<
    Maybe<ResolversTypes['origin_credential_mutation_response']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootInsert_Origin_CredentialArgs, 'objects'>
  >;
  insert_origin_credential_one?: Resolver<
    Maybe<ResolversTypes['origin_credential']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootInsert_Origin_Credential_OneArgs, 'object'>
  >;
  insert_origin_group?: Resolver<
    Maybe<ResolversTypes['origin_group_mutation_response']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootInsert_Origin_GroupArgs, 'objects'>
  >;
  insert_origin_group__share?: Resolver<
    Maybe<ResolversTypes['origin_group__share_mutation_response']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootInsert_Origin_Group__ShareArgs, 'objects'>
  >;
  insert_origin_group__share_one?: Resolver<
    Maybe<ResolversTypes['origin_group__share']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootInsert_Origin_Group__Share_OneArgs, 'object'>
  >;
  insert_origin_group_one?: Resolver<
    Maybe<ResolversTypes['origin_group']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootInsert_Origin_Group_OneArgs, 'object'>
  >;
  insert_origin_organization?: Resolver<
    Maybe<ResolversTypes['origin_organization_mutation_response']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootInsert_Origin_OrganizationArgs, 'objects'>
  >;
  insert_origin_organization_one?: Resolver<
    Maybe<ResolversTypes['origin_organization']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootInsert_Origin_Organization_OneArgs, 'object'>
  >;
  insert_origin_policy?: Resolver<
    Maybe<ResolversTypes['origin_policy_mutation_response']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootInsert_Origin_PolicyArgs, 'objects'>
  >;
  insert_origin_policy_one?: Resolver<
    Maybe<ResolversTypes['origin_policy']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootInsert_Origin_Policy_OneArgs, 'object'>
  >;
  insert_origin_role?: Resolver<
    Maybe<ResolversTypes['origin_role_mutation_response']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootInsert_Origin_RoleArgs, 'objects'>
  >;
  insert_origin_role_one?: Resolver<
    Maybe<ResolversTypes['origin_role']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootInsert_Origin_Role_OneArgs, 'object'>
  >;
  insert_origin_share?: Resolver<
    Maybe<ResolversTypes['origin_share_mutation_response']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootInsert_Origin_ShareArgs, 'objects'>
  >;
  insert_origin_share_one?: Resolver<
    Maybe<ResolversTypes['origin_share']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootInsert_Origin_Share_OneArgs, 'object'>
  >;
  insert_origin_snapshot?: Resolver<
    Maybe<ResolversTypes['origin_snapshot_mutation_response']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootInsert_Origin_SnapshotArgs, 'objects'>
  >;
  insert_origin_snapshot_one?: Resolver<
    Maybe<ResolversTypes['origin_snapshot']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootInsert_Origin_Snapshot_OneArgs, 'object'>
  >;
  insert_origin_source?: Resolver<
    Maybe<ResolversTypes['origin_source_mutation_response']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootInsert_Origin_SourceArgs, 'objects'>
  >;
  insert_origin_source_one?: Resolver<
    Maybe<ResolversTypes['origin_source']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootInsert_Origin_Source_OneArgs, 'object'>
  >;
  insert_origin_user?: Resolver<
    Maybe<ResolversTypes['origin_user_mutation_response']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootInsert_Origin_UserArgs, 'objects'>
  >;
  insert_origin_user__group?: Resolver<
    Maybe<ResolversTypes['origin_user__group_mutation_response']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootInsert_Origin_User__GroupArgs, 'objects'>
  >;
  insert_origin_user__group_one?: Resolver<
    Maybe<ResolversTypes['origin_user__group']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootInsert_Origin_User__Group_OneArgs, 'object'>
  >;
  insert_origin_user__organization?: Resolver<
    Maybe<ResolversTypes['origin_user__organization_mutation_response']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootInsert_Origin_User__OrganizationArgs, 'objects'>
  >;
  insert_origin_user__organization_one?: Resolver<
    Maybe<ResolversTypes['origin_user__organization']>,
    ParentType,
    ContextType,
    RequireFields<
      Mutation_RootInsert_Origin_User__Organization_OneArgs,
      'object'
    >
  >;
  insert_origin_user__role?: Resolver<
    Maybe<ResolversTypes['origin_user__role_mutation_response']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootInsert_Origin_User__RoleArgs, 'objects'>
  >;
  insert_origin_user__role_one?: Resolver<
    Maybe<ResolversTypes['origin_user__role']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootInsert_Origin_User__Role_OneArgs, 'object'>
  >;
  insert_origin_user__share?: Resolver<
    Maybe<ResolversTypes['origin_user__share_mutation_response']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootInsert_Origin_User__ShareArgs, 'objects'>
  >;
  insert_origin_user__share_one?: Resolver<
    Maybe<ResolversTypes['origin_user__share']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootInsert_Origin_User__Share_OneArgs, 'object'>
  >;
  insert_origin_user_one?: Resolver<
    Maybe<ResolversTypes['origin_user']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootInsert_Origin_User_OneArgs, 'object'>
  >;
  update_origin_credential?: Resolver<
    Maybe<ResolversTypes['origin_credential_mutation_response']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootUpdate_Origin_CredentialArgs, 'where'>
  >;
  update_origin_credential_by_pk?: Resolver<
    Maybe<ResolversTypes['origin_credential']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootUpdate_Origin_Credential_By_PkArgs, 'pk_columns'>
  >;
  update_origin_credential_many?: Resolver<
    Maybe<Array<Maybe<ResolversTypes['origin_credential_mutation_response']>>>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootUpdate_Origin_Credential_ManyArgs, 'updates'>
  >;
  update_origin_group?: Resolver<
    Maybe<ResolversTypes['origin_group_mutation_response']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootUpdate_Origin_GroupArgs, 'where'>
  >;
  update_origin_group__share?: Resolver<
    Maybe<ResolversTypes['origin_group__share_mutation_response']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootUpdate_Origin_Group__ShareArgs, 'where'>
  >;
  update_origin_group__share_by_pk?: Resolver<
    Maybe<ResolversTypes['origin_group__share']>,
    ParentType,
    ContextType,
    RequireFields<
      Mutation_RootUpdate_Origin_Group__Share_By_PkArgs,
      'pk_columns'
    >
  >;
  update_origin_group__share_many?: Resolver<
    Maybe<
      Array<Maybe<ResolversTypes['origin_group__share_mutation_response']>>
    >,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootUpdate_Origin_Group__Share_ManyArgs, 'updates'>
  >;
  update_origin_group_by_pk?: Resolver<
    Maybe<ResolversTypes['origin_group']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootUpdate_Origin_Group_By_PkArgs, 'pk_columns'>
  >;
  update_origin_group_many?: Resolver<
    Maybe<Array<Maybe<ResolversTypes['origin_group_mutation_response']>>>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootUpdate_Origin_Group_ManyArgs, 'updates'>
  >;
  update_origin_organization?: Resolver<
    Maybe<ResolversTypes['origin_organization_mutation_response']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootUpdate_Origin_OrganizationArgs, 'where'>
  >;
  update_origin_organization_by_pk?: Resolver<
    Maybe<ResolversTypes['origin_organization']>,
    ParentType,
    ContextType,
    RequireFields<
      Mutation_RootUpdate_Origin_Organization_By_PkArgs,
      'pk_columns'
    >
  >;
  update_origin_organization_many?: Resolver<
    Maybe<
      Array<Maybe<ResolversTypes['origin_organization_mutation_response']>>
    >,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootUpdate_Origin_Organization_ManyArgs, 'updates'>
  >;
  update_origin_policy?: Resolver<
    Maybe<ResolversTypes['origin_policy_mutation_response']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootUpdate_Origin_PolicyArgs, 'where'>
  >;
  update_origin_policy_by_pk?: Resolver<
    Maybe<ResolversTypes['origin_policy']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootUpdate_Origin_Policy_By_PkArgs, 'pk_columns'>
  >;
  update_origin_policy_many?: Resolver<
    Maybe<Array<Maybe<ResolversTypes['origin_policy_mutation_response']>>>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootUpdate_Origin_Policy_ManyArgs, 'updates'>
  >;
  update_origin_role?: Resolver<
    Maybe<ResolversTypes['origin_role_mutation_response']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootUpdate_Origin_RoleArgs, 'where'>
  >;
  update_origin_role_by_pk?: Resolver<
    Maybe<ResolversTypes['origin_role']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootUpdate_Origin_Role_By_PkArgs, 'pk_columns'>
  >;
  update_origin_role_many?: Resolver<
    Maybe<Array<Maybe<ResolversTypes['origin_role_mutation_response']>>>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootUpdate_Origin_Role_ManyArgs, 'updates'>
  >;
  update_origin_share?: Resolver<
    Maybe<ResolversTypes['origin_share_mutation_response']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootUpdate_Origin_ShareArgs, 'where'>
  >;
  update_origin_share_by_pk?: Resolver<
    Maybe<ResolversTypes['origin_share']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootUpdate_Origin_Share_By_PkArgs, 'pk_columns'>
  >;
  update_origin_share_many?: Resolver<
    Maybe<Array<Maybe<ResolversTypes['origin_share_mutation_response']>>>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootUpdate_Origin_Share_ManyArgs, 'updates'>
  >;
  update_origin_snapshot?: Resolver<
    Maybe<ResolversTypes['origin_snapshot_mutation_response']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootUpdate_Origin_SnapshotArgs, 'where'>
  >;
  update_origin_snapshot_by_pk?: Resolver<
    Maybe<ResolversTypes['origin_snapshot']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootUpdate_Origin_Snapshot_By_PkArgs, 'pk_columns'>
  >;
  update_origin_snapshot_many?: Resolver<
    Maybe<Array<Maybe<ResolversTypes['origin_snapshot_mutation_response']>>>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootUpdate_Origin_Snapshot_ManyArgs, 'updates'>
  >;
  update_origin_source?: Resolver<
    Maybe<ResolversTypes['origin_source_mutation_response']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootUpdate_Origin_SourceArgs, 'where'>
  >;
  update_origin_source_by_pk?: Resolver<
    Maybe<ResolversTypes['origin_source']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootUpdate_Origin_Source_By_PkArgs, 'pk_columns'>
  >;
  update_origin_source_many?: Resolver<
    Maybe<Array<Maybe<ResolversTypes['origin_source_mutation_response']>>>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootUpdate_Origin_Source_ManyArgs, 'updates'>
  >;
  update_origin_user?: Resolver<
    Maybe<ResolversTypes['origin_user_mutation_response']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootUpdate_Origin_UserArgs, 'where'>
  >;
  update_origin_user__group?: Resolver<
    Maybe<ResolversTypes['origin_user__group_mutation_response']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootUpdate_Origin_User__GroupArgs, 'where'>
  >;
  update_origin_user__group_by_pk?: Resolver<
    Maybe<ResolversTypes['origin_user__group']>,
    ParentType,
    ContextType,
    RequireFields<
      Mutation_RootUpdate_Origin_User__Group_By_PkArgs,
      'pk_columns'
    >
  >;
  update_origin_user__group_many?: Resolver<
    Maybe<Array<Maybe<ResolversTypes['origin_user__group_mutation_response']>>>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootUpdate_Origin_User__Group_ManyArgs, 'updates'>
  >;
  update_origin_user__organization?: Resolver<
    Maybe<ResolversTypes['origin_user__organization_mutation_response']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootUpdate_Origin_User__OrganizationArgs, 'where'>
  >;
  update_origin_user__organization_by_pk?: Resolver<
    Maybe<ResolversTypes['origin_user__organization']>,
    ParentType,
    ContextType,
    RequireFields<
      Mutation_RootUpdate_Origin_User__Organization_By_PkArgs,
      'pk_columns'
    >
  >;
  update_origin_user__organization_many?: Resolver<
    Maybe<
      Array<
        Maybe<ResolversTypes['origin_user__organization_mutation_response']>
      >
    >,
    ParentType,
    ContextType,
    RequireFields<
      Mutation_RootUpdate_Origin_User__Organization_ManyArgs,
      'updates'
    >
  >;
  update_origin_user__role?: Resolver<
    Maybe<ResolversTypes['origin_user__role_mutation_response']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootUpdate_Origin_User__RoleArgs, 'where'>
  >;
  update_origin_user__role_by_pk?: Resolver<
    Maybe<ResolversTypes['origin_user__role']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootUpdate_Origin_User__Role_By_PkArgs, 'pk_columns'>
  >;
  update_origin_user__role_many?: Resolver<
    Maybe<Array<Maybe<ResolversTypes['origin_user__role_mutation_response']>>>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootUpdate_Origin_User__Role_ManyArgs, 'updates'>
  >;
  update_origin_user__share?: Resolver<
    Maybe<ResolversTypes['origin_user__share_mutation_response']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootUpdate_Origin_User__ShareArgs, 'where'>
  >;
  update_origin_user__share_by_pk?: Resolver<
    Maybe<ResolversTypes['origin_user__share']>,
    ParentType,
    ContextType,
    RequireFields<
      Mutation_RootUpdate_Origin_User__Share_By_PkArgs,
      'pk_columns'
    >
  >;
  update_origin_user__share_many?: Resolver<
    Maybe<Array<Maybe<ResolversTypes['origin_user__share_mutation_response']>>>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootUpdate_Origin_User__Share_ManyArgs, 'updates'>
  >;
  update_origin_user_by_pk?: Resolver<
    Maybe<ResolversTypes['origin_user']>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootUpdate_Origin_User_By_PkArgs, 'pk_columns'>
  >;
  update_origin_user_many?: Resolver<
    Maybe<Array<Maybe<ResolversTypes['origin_user_mutation_response']>>>,
    ParentType,
    ContextType,
    RequireFields<Mutation_RootUpdate_Origin_User_ManyArgs, 'updates'>
  >;
};

export type Origin_CredentialResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_credential'] = ResolversParentTypes['origin_credential'],
> = {
  created_at?: Resolver<ResolversTypes['timestamptz'], ParentType, ContextType>;
  description?: Resolver<
    Maybe<ResolversTypes['String']>,
    ParentType,
    ContextType
  >;
  id?: Resolver<ResolversTypes['uuid'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  organization?: Resolver<
    ResolversTypes['origin_organization'],
    ParentType,
    ContextType
  >;
  organization_id?: Resolver<ResolversTypes['uuid'], ParentType, ContextType>;
  owner?: Resolver<ResolversTypes['origin_user'], ParentType, ContextType>;
  owner_id?: Resolver<ResolversTypes['uuid'], ParentType, ContextType>;
  resources?: Resolver<
    Maybe<ResolversTypes['jsonb']>,
    ParentType,
    ContextType,
    Partial<Origin_CredentialResourcesArgs>
  >;
  secrets?: Resolver<
    Maybe<ResolversTypes['jsonb']>,
    ParentType,
    ContextType,
    Partial<Origin_CredentialSecretsArgs>
  >;
  sources?: Resolver<
    Array<ResolversTypes['origin_source']>,
    ParentType,
    ContextType,
    Partial<Origin_CredentialSourcesArgs>
  >;
  sources_aggregate?: Resolver<
    ResolversTypes['origin_source_aggregate'],
    ParentType,
    ContextType,
    Partial<Origin_CredentialSources_AggregateArgs>
  >;
  type?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  updated_at?: Resolver<ResolversTypes['timestamptz'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Credential_AggregateResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_credential_aggregate'] = ResolversParentTypes['origin_credential_aggregate'],
> = {
  aggregate?: Resolver<
    Maybe<ResolversTypes['origin_credential_aggregate_fields']>,
    ParentType,
    ContextType
  >;
  nodes?: Resolver<
    Array<ResolversTypes['origin_credential']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Credential_Aggregate_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_credential_aggregate_fields'] = ResolversParentTypes['origin_credential_aggregate_fields'],
> = {
  count?: Resolver<
    ResolversTypes['Int'],
    ParentType,
    ContextType,
    Partial<Origin_Credential_Aggregate_FieldsCountArgs>
  >;
  max?: Resolver<
    Maybe<ResolversTypes['origin_credential_max_fields']>,
    ParentType,
    ContextType
  >;
  min?: Resolver<
    Maybe<ResolversTypes['origin_credential_min_fields']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Credential_Max_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_credential_max_fields'] = ResolversParentTypes['origin_credential_max_fields'],
> = {
  created_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  description?: Resolver<
    Maybe<ResolversTypes['String']>,
    ParentType,
    ContextType
  >;
  id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  name?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  organization_id?: Resolver<
    Maybe<ResolversTypes['uuid']>,
    ParentType,
    ContextType
  >;
  owner_id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  type?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  updated_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Credential_Min_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_credential_min_fields'] = ResolversParentTypes['origin_credential_min_fields'],
> = {
  created_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  description?: Resolver<
    Maybe<ResolversTypes['String']>,
    ParentType,
    ContextType
  >;
  id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  name?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  organization_id?: Resolver<
    Maybe<ResolversTypes['uuid']>,
    ParentType,
    ContextType
  >;
  owner_id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  type?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  updated_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Credential_Mutation_ResponseResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_credential_mutation_response'] = ResolversParentTypes['origin_credential_mutation_response'],
> = {
  affected_rows?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  returning?: Resolver<
    Array<ResolversTypes['origin_credential']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_GroupResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_group'] = ResolversParentTypes['origin_group'],
> = {
  created_at?: Resolver<ResolversTypes['timestamptz'], ParentType, ContextType>;
  description?: Resolver<
    Maybe<ResolversTypes['String']>,
    ParentType,
    ContextType
  >;
  group__shares?: Resolver<
    Array<ResolversTypes['origin_group__share']>,
    ParentType,
    ContextType,
    Partial<Origin_GroupGroup__SharesArgs>
  >;
  group__shares_aggregate?: Resolver<
    ResolversTypes['origin_group__share_aggregate'],
    ParentType,
    ContextType,
    Partial<Origin_GroupGroup__Shares_AggregateArgs>
  >;
  id?: Resolver<ResolversTypes['uuid'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  organization?: Resolver<
    ResolversTypes['origin_organization'],
    ParentType,
    ContextType
  >;
  organization_id?: Resolver<ResolversTypes['uuid'], ParentType, ContextType>;
  updated_at?: Resolver<ResolversTypes['timestamptz'], ParentType, ContextType>;
  user__groups?: Resolver<
    Array<ResolversTypes['origin_user__group']>,
    ParentType,
    ContextType,
    Partial<Origin_GroupUser__GroupsArgs>
  >;
  user__groups_aggregate?: Resolver<
    ResolversTypes['origin_user__group_aggregate'],
    ParentType,
    ContextType,
    Partial<Origin_GroupUser__Groups_AggregateArgs>
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Group__ShareResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_group__share'] = ResolversParentTypes['origin_group__share'],
> = {
  created_at?: Resolver<ResolversTypes['timestamptz'], ParentType, ContextType>;
  group?: Resolver<ResolversTypes['origin_group'], ParentType, ContextType>;
  group_id?: Resolver<ResolversTypes['uuid'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['uuid'], ParentType, ContextType>;
  share?: Resolver<ResolversTypes['origin_share'], ParentType, ContextType>;
  share_id?: Resolver<ResolversTypes['uuid'], ParentType, ContextType>;
  updated_at?: Resolver<ResolversTypes['timestamptz'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Group__Share_AggregateResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_group__share_aggregate'] = ResolversParentTypes['origin_group__share_aggregate'],
> = {
  aggregate?: Resolver<
    Maybe<ResolversTypes['origin_group__share_aggregate_fields']>,
    ParentType,
    ContextType
  >;
  nodes?: Resolver<
    Array<ResolversTypes['origin_group__share']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Group__Share_Aggregate_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_group__share_aggregate_fields'] = ResolversParentTypes['origin_group__share_aggregate_fields'],
> = {
  count?: Resolver<
    ResolversTypes['Int'],
    ParentType,
    ContextType,
    Partial<Origin_Group__Share_Aggregate_FieldsCountArgs>
  >;
  max?: Resolver<
    Maybe<ResolversTypes['origin_group__share_max_fields']>,
    ParentType,
    ContextType
  >;
  min?: Resolver<
    Maybe<ResolversTypes['origin_group__share_min_fields']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Group__Share_Max_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_group__share_max_fields'] = ResolversParentTypes['origin_group__share_max_fields'],
> = {
  created_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  group_id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  share_id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  updated_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Group__Share_Min_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_group__share_min_fields'] = ResolversParentTypes['origin_group__share_min_fields'],
> = {
  created_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  group_id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  share_id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  updated_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Group__Share_Mutation_ResponseResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_group__share_mutation_response'] = ResolversParentTypes['origin_group__share_mutation_response'],
> = {
  affected_rows?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  returning?: Resolver<
    Array<ResolversTypes['origin_group__share']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Group_AggregateResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_group_aggregate'] = ResolversParentTypes['origin_group_aggregate'],
> = {
  aggregate?: Resolver<
    Maybe<ResolversTypes['origin_group_aggregate_fields']>,
    ParentType,
    ContextType
  >;
  nodes?: Resolver<
    Array<ResolversTypes['origin_group']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Group_Aggregate_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_group_aggregate_fields'] = ResolversParentTypes['origin_group_aggregate_fields'],
> = {
  count?: Resolver<
    ResolversTypes['Int'],
    ParentType,
    ContextType,
    Partial<Origin_Group_Aggregate_FieldsCountArgs>
  >;
  max?: Resolver<
    Maybe<ResolversTypes['origin_group_max_fields']>,
    ParentType,
    ContextType
  >;
  min?: Resolver<
    Maybe<ResolversTypes['origin_group_min_fields']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Group_Max_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_group_max_fields'] = ResolversParentTypes['origin_group_max_fields'],
> = {
  created_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  description?: Resolver<
    Maybe<ResolversTypes['String']>,
    ParentType,
    ContextType
  >;
  id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  name?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  organization_id?: Resolver<
    Maybe<ResolversTypes['uuid']>,
    ParentType,
    ContextType
  >;
  updated_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Group_Min_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_group_min_fields'] = ResolversParentTypes['origin_group_min_fields'],
> = {
  created_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  description?: Resolver<
    Maybe<ResolversTypes['String']>,
    ParentType,
    ContextType
  >;
  id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  name?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  organization_id?: Resolver<
    Maybe<ResolversTypes['uuid']>,
    ParentType,
    ContextType
  >;
  updated_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Group_Mutation_ResponseResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_group_mutation_response'] = ResolversParentTypes['origin_group_mutation_response'],
> = {
  affected_rows?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  returning?: Resolver<
    Array<ResolversTypes['origin_group']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_OrganizationResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_organization'] = ResolversParentTypes['origin_organization'],
> = {
  created_at?: Resolver<ResolversTypes['timestamptz'], ParentType, ContextType>;
  external_auth_id?: Resolver<
    ResolversTypes['String'],
    ParentType,
    ContextType
  >;
  id?: Resolver<ResolversTypes['uuid'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  slug?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  updated_at?: Resolver<ResolversTypes['timestamptz'], ParentType, ContextType>;
  user__organizations?: Resolver<
    Array<ResolversTypes['origin_user__organization']>,
    ParentType,
    ContextType,
    Partial<Origin_OrganizationUser__OrganizationsArgs>
  >;
  user__organizations_aggregate?: Resolver<
    ResolversTypes['origin_user__organization_aggregate'],
    ParentType,
    ContextType,
    Partial<Origin_OrganizationUser__Organizations_AggregateArgs>
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Organization_AggregateResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_organization_aggregate'] = ResolversParentTypes['origin_organization_aggregate'],
> = {
  aggregate?: Resolver<
    Maybe<ResolversTypes['origin_organization_aggregate_fields']>,
    ParentType,
    ContextType
  >;
  nodes?: Resolver<
    Array<ResolversTypes['origin_organization']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Organization_Aggregate_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_organization_aggregate_fields'] = ResolversParentTypes['origin_organization_aggregate_fields'],
> = {
  count?: Resolver<
    ResolversTypes['Int'],
    ParentType,
    ContextType,
    Partial<Origin_Organization_Aggregate_FieldsCountArgs>
  >;
  max?: Resolver<
    Maybe<ResolversTypes['origin_organization_max_fields']>,
    ParentType,
    ContextType
  >;
  min?: Resolver<
    Maybe<ResolversTypes['origin_organization_min_fields']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Organization_Max_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_organization_max_fields'] = ResolversParentTypes['origin_organization_max_fields'],
> = {
  created_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  external_auth_id?: Resolver<
    Maybe<ResolversTypes['String']>,
    ParentType,
    ContextType
  >;
  id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  name?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  slug?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  updated_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Organization_Min_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_organization_min_fields'] = ResolversParentTypes['origin_organization_min_fields'],
> = {
  created_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  external_auth_id?: Resolver<
    Maybe<ResolversTypes['String']>,
    ParentType,
    ContextType
  >;
  id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  name?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  slug?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  updated_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Organization_Mutation_ResponseResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_organization_mutation_response'] = ResolversParentTypes['origin_organization_mutation_response'],
> = {
  affected_rows?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  returning?: Resolver<
    Array<ResolversTypes['origin_organization']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_PolicyResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_policy'] = ResolversParentTypes['origin_policy'],
> = {
  created_at?: Resolver<ResolversTypes['timestamptz'], ParentType, ContextType>;
  documents?: Resolver<
    Maybe<Array<ResolversTypes['jsonb']>>,
    ParentType,
    ContextType
  >;
  id?: Resolver<ResolversTypes['uuid'], ParentType, ContextType>;
  location?: Resolver<
    Maybe<ResolversTypes['jsonb']>,
    ParentType,
    ContextType,
    Partial<Origin_PolicyLocationArgs>
  >;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  organization?: Resolver<
    ResolversTypes['origin_organization'],
    ParentType,
    ContextType
  >;
  organization_id?: Resolver<ResolversTypes['uuid'], ParentType, ContextType>;
  source?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  status?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  type?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  updated_at?: Resolver<ResolversTypes['timestamptz'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Policy_AggregateResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_policy_aggregate'] = ResolversParentTypes['origin_policy_aggregate'],
> = {
  aggregate?: Resolver<
    Maybe<ResolversTypes['origin_policy_aggregate_fields']>,
    ParentType,
    ContextType
  >;
  nodes?: Resolver<
    Array<ResolversTypes['origin_policy']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Policy_Aggregate_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_policy_aggregate_fields'] = ResolversParentTypes['origin_policy_aggregate_fields'],
> = {
  count?: Resolver<
    ResolversTypes['Int'],
    ParentType,
    ContextType,
    Partial<Origin_Policy_Aggregate_FieldsCountArgs>
  >;
  max?: Resolver<
    Maybe<ResolversTypes['origin_policy_max_fields']>,
    ParentType,
    ContextType
  >;
  min?: Resolver<
    Maybe<ResolversTypes['origin_policy_min_fields']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Policy_Max_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_policy_max_fields'] = ResolversParentTypes['origin_policy_max_fields'],
> = {
  created_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  documents?: Resolver<
    Maybe<Array<ResolversTypes['jsonb']>>,
    ParentType,
    ContextType
  >;
  id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  name?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  organization_id?: Resolver<
    Maybe<ResolversTypes['uuid']>,
    ParentType,
    ContextType
  >;
  source?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  status?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  type?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  updated_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Policy_Min_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_policy_min_fields'] = ResolversParentTypes['origin_policy_min_fields'],
> = {
  created_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  documents?: Resolver<
    Maybe<Array<ResolversTypes['jsonb']>>,
    ParentType,
    ContextType
  >;
  id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  name?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  organization_id?: Resolver<
    Maybe<ResolversTypes['uuid']>,
    ParentType,
    ContextType
  >;
  source?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  status?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  type?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  updated_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Policy_Mutation_ResponseResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_policy_mutation_response'] = ResolversParentTypes['origin_policy_mutation_response'],
> = {
  affected_rows?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  returning?: Resolver<
    Array<ResolversTypes['origin_policy']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_RoleResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_role'] = ResolversParentTypes['origin_role'],
> = {
  created_at?: Resolver<ResolversTypes['timestamptz'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['uuid'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  organization?: Resolver<
    ResolversTypes['origin_organization'],
    ParentType,
    ContextType
  >;
  organization_id?: Resolver<ResolversTypes['uuid'], ParentType, ContextType>;
  updated_at?: Resolver<ResolversTypes['timestamptz'], ParentType, ContextType>;
  user__roles?: Resolver<
    Array<ResolversTypes['origin_user__role']>,
    ParentType,
    ContextType,
    Partial<Origin_RoleUser__RolesArgs>
  >;
  user__roles_aggregate?: Resolver<
    ResolversTypes['origin_user__role_aggregate'],
    ParentType,
    ContextType,
    Partial<Origin_RoleUser__Roles_AggregateArgs>
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Role_AggregateResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_role_aggregate'] = ResolversParentTypes['origin_role_aggregate'],
> = {
  aggregate?: Resolver<
    Maybe<ResolversTypes['origin_role_aggregate_fields']>,
    ParentType,
    ContextType
  >;
  nodes?: Resolver<
    Array<ResolversTypes['origin_role']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Role_Aggregate_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_role_aggregate_fields'] = ResolversParentTypes['origin_role_aggregate_fields'],
> = {
  count?: Resolver<
    ResolversTypes['Int'],
    ParentType,
    ContextType,
    Partial<Origin_Role_Aggregate_FieldsCountArgs>
  >;
  max?: Resolver<
    Maybe<ResolversTypes['origin_role_max_fields']>,
    ParentType,
    ContextType
  >;
  min?: Resolver<
    Maybe<ResolversTypes['origin_role_min_fields']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Role_Max_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_role_max_fields'] = ResolversParentTypes['origin_role_max_fields'],
> = {
  created_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  name?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  organization_id?: Resolver<
    Maybe<ResolversTypes['uuid']>,
    ParentType,
    ContextType
  >;
  updated_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Role_Min_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_role_min_fields'] = ResolversParentTypes['origin_role_min_fields'],
> = {
  created_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  name?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  organization_id?: Resolver<
    Maybe<ResolversTypes['uuid']>,
    ParentType,
    ContextType
  >;
  updated_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Role_Mutation_ResponseResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_role_mutation_response'] = ResolversParentTypes['origin_role_mutation_response'],
> = {
  affected_rows?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  returning?: Resolver<
    Array<ResolversTypes['origin_role']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_ShareResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_share'] = ResolversParentTypes['origin_share'],
> = {
  group__shares?: Resolver<
    Array<ResolversTypes['origin_group__share']>,
    ParentType,
    ContextType,
    Partial<Origin_ShareGroup__SharesArgs>
  >;
  group__shares_aggregate?: Resolver<
    ResolversTypes['origin_group__share_aggregate'],
    ParentType,
    ContextType,
    Partial<Origin_ShareGroup__Shares_AggregateArgs>
  >;
  id?: Resolver<ResolversTypes['uuid'], ParentType, ContextType>;
  location?: Resolver<
    Maybe<ResolversTypes['jsonb']>,
    ParentType,
    ContextType,
    Partial<Origin_ShareLocationArgs>
  >;
  name?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  organization?: Resolver<
    ResolversTypes['origin_organization'],
    ParentType,
    ContextType
  >;
  organization_id?: Resolver<ResolversTypes['uuid'], ParentType, ContextType>;
  preview_url?: Resolver<
    Maybe<ResolversTypes['String']>,
    ParentType,
    ContextType
  >;
  share_index?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  snapshots?: Resolver<
    Array<ResolversTypes['origin_snapshot']>,
    ParentType,
    ContextType,
    Partial<Origin_ShareSnapshotsArgs>
  >;
  snapshots_aggregate?: Resolver<
    ResolversTypes['origin_snapshot_aggregate'],
    ParentType,
    ContextType,
    Partial<Origin_ShareSnapshots_AggregateArgs>
  >;
  source?: Resolver<ResolversTypes['origin_source'], ParentType, ContextType>;
  source_id?: Resolver<ResolversTypes['uuid'], ParentType, ContextType>;
  transform_config?: Resolver<
    Maybe<ResolversTypes['jsonb']>,
    ParentType,
    ContextType,
    Partial<Origin_ShareTransform_ConfigArgs>
  >;
  user__shares?: Resolver<
    Array<ResolversTypes['origin_user__share']>,
    ParentType,
    ContextType,
    Partial<Origin_ShareUser__SharesArgs>
  >;
  user__shares_aggregate?: Resolver<
    ResolversTypes['origin_user__share_aggregate'],
    ParentType,
    ContextType,
    Partial<Origin_ShareUser__Shares_AggregateArgs>
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Share_AggregateResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_share_aggregate'] = ResolversParentTypes['origin_share_aggregate'],
> = {
  aggregate?: Resolver<
    Maybe<ResolversTypes['origin_share_aggregate_fields']>,
    ParentType,
    ContextType
  >;
  nodes?: Resolver<
    Array<ResolversTypes['origin_share']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Share_Aggregate_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_share_aggregate_fields'] = ResolversParentTypes['origin_share_aggregate_fields'],
> = {
  avg?: Resolver<
    Maybe<ResolversTypes['origin_share_avg_fields']>,
    ParentType,
    ContextType
  >;
  count?: Resolver<
    ResolversTypes['Int'],
    ParentType,
    ContextType,
    Partial<Origin_Share_Aggregate_FieldsCountArgs>
  >;
  max?: Resolver<
    Maybe<ResolversTypes['origin_share_max_fields']>,
    ParentType,
    ContextType
  >;
  min?: Resolver<
    Maybe<ResolversTypes['origin_share_min_fields']>,
    ParentType,
    ContextType
  >;
  stddev?: Resolver<
    Maybe<ResolversTypes['origin_share_stddev_fields']>,
    ParentType,
    ContextType
  >;
  stddev_pop?: Resolver<
    Maybe<ResolversTypes['origin_share_stddev_pop_fields']>,
    ParentType,
    ContextType
  >;
  stddev_samp?: Resolver<
    Maybe<ResolversTypes['origin_share_stddev_samp_fields']>,
    ParentType,
    ContextType
  >;
  sum?: Resolver<
    Maybe<ResolversTypes['origin_share_sum_fields']>,
    ParentType,
    ContextType
  >;
  var_pop?: Resolver<
    Maybe<ResolversTypes['origin_share_var_pop_fields']>,
    ParentType,
    ContextType
  >;
  var_samp?: Resolver<
    Maybe<ResolversTypes['origin_share_var_samp_fields']>,
    ParentType,
    ContextType
  >;
  variance?: Resolver<
    Maybe<ResolversTypes['origin_share_variance_fields']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Share_Avg_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_share_avg_fields'] = ResolversParentTypes['origin_share_avg_fields'],
> = {
  share_index?: Resolver<
    Maybe<ResolversTypes['Float']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Share_Max_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_share_max_fields'] = ResolversParentTypes['origin_share_max_fields'],
> = {
  id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  name?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  organization_id?: Resolver<
    Maybe<ResolversTypes['uuid']>,
    ParentType,
    ContextType
  >;
  preview_url?: Resolver<
    Maybe<ResolversTypes['String']>,
    ParentType,
    ContextType
  >;
  share_index?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  source_id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Share_Min_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_share_min_fields'] = ResolversParentTypes['origin_share_min_fields'],
> = {
  id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  name?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  organization_id?: Resolver<
    Maybe<ResolversTypes['uuid']>,
    ParentType,
    ContextType
  >;
  preview_url?: Resolver<
    Maybe<ResolversTypes['String']>,
    ParentType,
    ContextType
  >;
  share_index?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  source_id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Share_Mutation_ResponseResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_share_mutation_response'] = ResolversParentTypes['origin_share_mutation_response'],
> = {
  affected_rows?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  returning?: Resolver<
    Array<ResolversTypes['origin_share']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Share_Stddev_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_share_stddev_fields'] = ResolversParentTypes['origin_share_stddev_fields'],
> = {
  share_index?: Resolver<
    Maybe<ResolversTypes['Float']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Share_Stddev_Pop_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_share_stddev_pop_fields'] = ResolversParentTypes['origin_share_stddev_pop_fields'],
> = {
  share_index?: Resolver<
    Maybe<ResolversTypes['Float']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Share_Stddev_Samp_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_share_stddev_samp_fields'] = ResolversParentTypes['origin_share_stddev_samp_fields'],
> = {
  share_index?: Resolver<
    Maybe<ResolversTypes['Float']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Share_Sum_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_share_sum_fields'] = ResolversParentTypes['origin_share_sum_fields'],
> = {
  share_index?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Share_Var_Pop_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_share_var_pop_fields'] = ResolversParentTypes['origin_share_var_pop_fields'],
> = {
  share_index?: Resolver<
    Maybe<ResolversTypes['Float']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Share_Var_Samp_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_share_var_samp_fields'] = ResolversParentTypes['origin_share_var_samp_fields'],
> = {
  share_index?: Resolver<
    Maybe<ResolversTypes['Float']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Share_Variance_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_share_variance_fields'] = ResolversParentTypes['origin_share_variance_fields'],
> = {
  share_index?: Resolver<
    Maybe<ResolversTypes['Float']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_SnapshotResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_snapshot'] = ResolversParentTypes['origin_snapshot'],
> = {
  created_at?: Resolver<ResolversTypes['timestamptz'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['uuid'], ParentType, ContextType>;
  organization?: Resolver<
    ResolversTypes['origin_organization'],
    ParentType,
    ContextType
  >;
  organization_id?: Resolver<ResolversTypes['uuid'], ParentType, ContextType>;
  owner_id?: Resolver<ResolversTypes['uuid'], ParentType, ContextType>;
  share?: Resolver<ResolversTypes['origin_share'], ParentType, ContextType>;
  share_id?: Resolver<ResolversTypes['uuid'], ParentType, ContextType>;
  storage_connection_info?: Resolver<
    Maybe<ResolversTypes['jsonb']>,
    ParentType,
    ContextType,
    Partial<Origin_SnapshotStorage_Connection_InfoArgs>
  >;
  transform_config?: Resolver<
    ResolversTypes['jsonb'],
    ParentType,
    ContextType,
    Partial<Origin_SnapshotTransform_ConfigArgs>
  >;
  updated_at?: Resolver<ResolversTypes['timestamptz'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Snapshot_AggregateResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_snapshot_aggregate'] = ResolversParentTypes['origin_snapshot_aggregate'],
> = {
  aggregate?: Resolver<
    Maybe<ResolversTypes['origin_snapshot_aggregate_fields']>,
    ParentType,
    ContextType
  >;
  nodes?: Resolver<
    Array<ResolversTypes['origin_snapshot']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Snapshot_Aggregate_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_snapshot_aggregate_fields'] = ResolversParentTypes['origin_snapshot_aggregate_fields'],
> = {
  count?: Resolver<
    ResolversTypes['Int'],
    ParentType,
    ContextType,
    Partial<Origin_Snapshot_Aggregate_FieldsCountArgs>
  >;
  max?: Resolver<
    Maybe<ResolversTypes['origin_snapshot_max_fields']>,
    ParentType,
    ContextType
  >;
  min?: Resolver<
    Maybe<ResolversTypes['origin_snapshot_min_fields']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Snapshot_Max_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_snapshot_max_fields'] = ResolversParentTypes['origin_snapshot_max_fields'],
> = {
  created_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  organization_id?: Resolver<
    Maybe<ResolversTypes['uuid']>,
    ParentType,
    ContextType
  >;
  owner_id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  share_id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  updated_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Snapshot_Min_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_snapshot_min_fields'] = ResolversParentTypes['origin_snapshot_min_fields'],
> = {
  created_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  organization_id?: Resolver<
    Maybe<ResolversTypes['uuid']>,
    ParentType,
    ContextType
  >;
  owner_id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  share_id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  updated_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Snapshot_Mutation_ResponseResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_snapshot_mutation_response'] = ResolversParentTypes['origin_snapshot_mutation_response'],
> = {
  affected_rows?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  returning?: Resolver<
    Array<ResolversTypes['origin_snapshot']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_SourceResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_source'] = ResolversParentTypes['origin_source'],
> = {
  created_at?: Resolver<ResolversTypes['timestamptz'], ParentType, ContextType>;
  credential?: Resolver<
    Maybe<ResolversTypes['origin_credential']>,
    ParentType,
    ContextType
  >;
  credential_id?: Resolver<
    Maybe<ResolversTypes['uuid']>,
    ParentType,
    ContextType
  >;
  description?: Resolver<
    Maybe<ResolversTypes['String']>,
    ParentType,
    ContextType
  >;
  id?: Resolver<ResolversTypes['uuid'], ParentType, ContextType>;
  location?: Resolver<
    Maybe<ResolversTypes['jsonb']>,
    ParentType,
    ContextType,
    Partial<Origin_SourceLocationArgs>
  >;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  organization?: Resolver<
    ResolversTypes['origin_organization'],
    ParentType,
    ContextType
  >;
  organization_id?: Resolver<ResolversTypes['uuid'], ParentType, ContextType>;
  owner?: Resolver<ResolversTypes['origin_user'], ParentType, ContextType>;
  owner_id?: Resolver<ResolversTypes['uuid'], ParentType, ContextType>;
  shares?: Resolver<
    Array<ResolversTypes['origin_share']>,
    ParentType,
    ContextType,
    Partial<Origin_SourceSharesArgs>
  >;
  shares_aggregate?: Resolver<
    ResolversTypes['origin_share_aggregate'],
    ParentType,
    ContextType,
    Partial<Origin_SourceShares_AggregateArgs>
  >;
  size?: Resolver<Maybe<ResolversTypes['bigint']>, ParentType, ContextType>;
  storage_connection_info?: Resolver<
    ResolversTypes['jsonb'],
    ParentType,
    ContextType,
    Partial<Origin_SourceStorage_Connection_InfoArgs>
  >;
  storage_type?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  type?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  updated_at?: Resolver<ResolversTypes['timestamptz'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Source_AggregateResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_source_aggregate'] = ResolversParentTypes['origin_source_aggregate'],
> = {
  aggregate?: Resolver<
    Maybe<ResolversTypes['origin_source_aggregate_fields']>,
    ParentType,
    ContextType
  >;
  nodes?: Resolver<
    Array<ResolversTypes['origin_source']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Source_Aggregate_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_source_aggregate_fields'] = ResolversParentTypes['origin_source_aggregate_fields'],
> = {
  avg?: Resolver<
    Maybe<ResolversTypes['origin_source_avg_fields']>,
    ParentType,
    ContextType
  >;
  count?: Resolver<
    ResolversTypes['Int'],
    ParentType,
    ContextType,
    Partial<Origin_Source_Aggregate_FieldsCountArgs>
  >;
  max?: Resolver<
    Maybe<ResolversTypes['origin_source_max_fields']>,
    ParentType,
    ContextType
  >;
  min?: Resolver<
    Maybe<ResolversTypes['origin_source_min_fields']>,
    ParentType,
    ContextType
  >;
  stddev?: Resolver<
    Maybe<ResolversTypes['origin_source_stddev_fields']>,
    ParentType,
    ContextType
  >;
  stddev_pop?: Resolver<
    Maybe<ResolversTypes['origin_source_stddev_pop_fields']>,
    ParentType,
    ContextType
  >;
  stddev_samp?: Resolver<
    Maybe<ResolversTypes['origin_source_stddev_samp_fields']>,
    ParentType,
    ContextType
  >;
  sum?: Resolver<
    Maybe<ResolversTypes['origin_source_sum_fields']>,
    ParentType,
    ContextType
  >;
  var_pop?: Resolver<
    Maybe<ResolversTypes['origin_source_var_pop_fields']>,
    ParentType,
    ContextType
  >;
  var_samp?: Resolver<
    Maybe<ResolversTypes['origin_source_var_samp_fields']>,
    ParentType,
    ContextType
  >;
  variance?: Resolver<
    Maybe<ResolversTypes['origin_source_variance_fields']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Source_Avg_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_source_avg_fields'] = ResolversParentTypes['origin_source_avg_fields'],
> = {
  size?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Source_Max_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_source_max_fields'] = ResolversParentTypes['origin_source_max_fields'],
> = {
  created_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  credential_id?: Resolver<
    Maybe<ResolversTypes['uuid']>,
    ParentType,
    ContextType
  >;
  description?: Resolver<
    Maybe<ResolversTypes['String']>,
    ParentType,
    ContextType
  >;
  id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  name?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  organization_id?: Resolver<
    Maybe<ResolversTypes['uuid']>,
    ParentType,
    ContextType
  >;
  owner_id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  size?: Resolver<Maybe<ResolversTypes['bigint']>, ParentType, ContextType>;
  storage_type?: Resolver<
    Maybe<ResolversTypes['String']>,
    ParentType,
    ContextType
  >;
  type?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  updated_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Source_Min_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_source_min_fields'] = ResolversParentTypes['origin_source_min_fields'],
> = {
  created_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  credential_id?: Resolver<
    Maybe<ResolversTypes['uuid']>,
    ParentType,
    ContextType
  >;
  description?: Resolver<
    Maybe<ResolversTypes['String']>,
    ParentType,
    ContextType
  >;
  id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  name?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  organization_id?: Resolver<
    Maybe<ResolversTypes['uuid']>,
    ParentType,
    ContextType
  >;
  owner_id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  size?: Resolver<Maybe<ResolversTypes['bigint']>, ParentType, ContextType>;
  storage_type?: Resolver<
    Maybe<ResolversTypes['String']>,
    ParentType,
    ContextType
  >;
  type?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  updated_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Source_Mutation_ResponseResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_source_mutation_response'] = ResolversParentTypes['origin_source_mutation_response'],
> = {
  affected_rows?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  returning?: Resolver<
    Array<ResolversTypes['origin_source']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Source_Stddev_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_source_stddev_fields'] = ResolversParentTypes['origin_source_stddev_fields'],
> = {
  size?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Source_Stddev_Pop_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_source_stddev_pop_fields'] = ResolversParentTypes['origin_source_stddev_pop_fields'],
> = {
  size?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Source_Stddev_Samp_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_source_stddev_samp_fields'] = ResolversParentTypes['origin_source_stddev_samp_fields'],
> = {
  size?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Source_Sum_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_source_sum_fields'] = ResolversParentTypes['origin_source_sum_fields'],
> = {
  size?: Resolver<Maybe<ResolversTypes['bigint']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Source_Var_Pop_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_source_var_pop_fields'] = ResolversParentTypes['origin_source_var_pop_fields'],
> = {
  size?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Source_Var_Samp_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_source_var_samp_fields'] = ResolversParentTypes['origin_source_var_samp_fields'],
> = {
  size?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_Source_Variance_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_source_variance_fields'] = ResolversParentTypes['origin_source_variance_fields'],
> = {
  size?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_UserResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_user'] = ResolversParentTypes['origin_user'],
> = {
  created_at?: Resolver<ResolversTypes['timestamptz'], ParentType, ContextType>;
  email?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['uuid'], ParentType, ContextType>;
  name?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  sources?: Resolver<
    Array<ResolversTypes['origin_source']>,
    ParentType,
    ContextType,
    Partial<Origin_UserSourcesArgs>
  >;
  sources_aggregate?: Resolver<
    ResolversTypes['origin_source_aggregate'],
    ParentType,
    ContextType,
    Partial<Origin_UserSources_AggregateArgs>
  >;
  updated_at?: Resolver<ResolversTypes['timestamptz'], ParentType, ContextType>;
  user__groups?: Resolver<
    Array<ResolversTypes['origin_user__group']>,
    ParentType,
    ContextType,
    Partial<Origin_UserUser__GroupsArgs>
  >;
  user__groups_aggregate?: Resolver<
    ResolversTypes['origin_user__group_aggregate'],
    ParentType,
    ContextType,
    Partial<Origin_UserUser__Groups_AggregateArgs>
  >;
  user__organizations?: Resolver<
    Array<ResolversTypes['origin_user__organization']>,
    ParentType,
    ContextType,
    Partial<Origin_UserUser__OrganizationsArgs>
  >;
  user__organizations_aggregate?: Resolver<
    ResolversTypes['origin_user__organization_aggregate'],
    ParentType,
    ContextType,
    Partial<Origin_UserUser__Organizations_AggregateArgs>
  >;
  user__roles?: Resolver<
    Array<ResolversTypes['origin_user__role']>,
    ParentType,
    ContextType,
    Partial<Origin_UserUser__RolesArgs>
  >;
  user__roles_aggregate?: Resolver<
    ResolversTypes['origin_user__role_aggregate'],
    ParentType,
    ContextType,
    Partial<Origin_UserUser__Roles_AggregateArgs>
  >;
  user__shares?: Resolver<
    Array<ResolversTypes['origin_user__share']>,
    ParentType,
    ContextType,
    Partial<Origin_UserUser__SharesArgs>
  >;
  user__shares_aggregate?: Resolver<
    ResolversTypes['origin_user__share_aggregate'],
    ParentType,
    ContextType,
    Partial<Origin_UserUser__Shares_AggregateArgs>
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_User__GroupResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_user__group'] = ResolversParentTypes['origin_user__group'],
> = {
  created_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  group?: Resolver<ResolversTypes['origin_group'], ParentType, ContextType>;
  group_id?: Resolver<ResolversTypes['uuid'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['uuid'], ParentType, ContextType>;
  updated_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  user?: Resolver<ResolversTypes['origin_user'], ParentType, ContextType>;
  user_id?: Resolver<ResolversTypes['uuid'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_User__Group_AggregateResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_user__group_aggregate'] = ResolversParentTypes['origin_user__group_aggregate'],
> = {
  aggregate?: Resolver<
    Maybe<ResolversTypes['origin_user__group_aggregate_fields']>,
    ParentType,
    ContextType
  >;
  nodes?: Resolver<
    Array<ResolversTypes['origin_user__group']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_User__Group_Aggregate_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_user__group_aggregate_fields'] = ResolversParentTypes['origin_user__group_aggregate_fields'],
> = {
  count?: Resolver<
    ResolversTypes['Int'],
    ParentType,
    ContextType,
    Partial<Origin_User__Group_Aggregate_FieldsCountArgs>
  >;
  max?: Resolver<
    Maybe<ResolversTypes['origin_user__group_max_fields']>,
    ParentType,
    ContextType
  >;
  min?: Resolver<
    Maybe<ResolversTypes['origin_user__group_min_fields']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_User__Group_Max_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_user__group_max_fields'] = ResolversParentTypes['origin_user__group_max_fields'],
> = {
  created_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  group_id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  updated_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  user_id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_User__Group_Min_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_user__group_min_fields'] = ResolversParentTypes['origin_user__group_min_fields'],
> = {
  created_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  group_id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  updated_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  user_id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_User__Group_Mutation_ResponseResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_user__group_mutation_response'] = ResolversParentTypes['origin_user__group_mutation_response'],
> = {
  affected_rows?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  returning?: Resolver<
    Array<ResolversTypes['origin_user__group']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_User__OrganizationResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_user__organization'] = ResolversParentTypes['origin_user__organization'],
> = {
  created_at?: Resolver<ResolversTypes['timestamptz'], ParentType, ContextType>;
  external_auth_id?: Resolver<
    ResolversTypes['String'],
    ParentType,
    ContextType
  >;
  id?: Resolver<ResolversTypes['uuid'], ParentType, ContextType>;
  organization?: Resolver<
    ResolversTypes['origin_organization'],
    ParentType,
    ContextType
  >;
  organization_id?: Resolver<ResolversTypes['uuid'], ParentType, ContextType>;
  user?: Resolver<ResolversTypes['origin_user'], ParentType, ContextType>;
  user_id?: Resolver<ResolversTypes['uuid'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_User__Organization_AggregateResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_user__organization_aggregate'] = ResolversParentTypes['origin_user__organization_aggregate'],
> = {
  aggregate?: Resolver<
    Maybe<ResolversTypes['origin_user__organization_aggregate_fields']>,
    ParentType,
    ContextType
  >;
  nodes?: Resolver<
    Array<ResolversTypes['origin_user__organization']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_User__Organization_Aggregate_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_user__organization_aggregate_fields'] = ResolversParentTypes['origin_user__organization_aggregate_fields'],
> = {
  count?: Resolver<
    ResolversTypes['Int'],
    ParentType,
    ContextType,
    Partial<Origin_User__Organization_Aggregate_FieldsCountArgs>
  >;
  max?: Resolver<
    Maybe<ResolversTypes['origin_user__organization_max_fields']>,
    ParentType,
    ContextType
  >;
  min?: Resolver<
    Maybe<ResolversTypes['origin_user__organization_min_fields']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_User__Organization_Max_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_user__organization_max_fields'] = ResolversParentTypes['origin_user__organization_max_fields'],
> = {
  created_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  external_auth_id?: Resolver<
    Maybe<ResolversTypes['String']>,
    ParentType,
    ContextType
  >;
  id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  organization_id?: Resolver<
    Maybe<ResolversTypes['uuid']>,
    ParentType,
    ContextType
  >;
  user_id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_User__Organization_Min_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_user__organization_min_fields'] = ResolversParentTypes['origin_user__organization_min_fields'],
> = {
  created_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  external_auth_id?: Resolver<
    Maybe<ResolversTypes['String']>,
    ParentType,
    ContextType
  >;
  id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  organization_id?: Resolver<
    Maybe<ResolversTypes['uuid']>,
    ParentType,
    ContextType
  >;
  user_id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_User__Organization_Mutation_ResponseResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_user__organization_mutation_response'] = ResolversParentTypes['origin_user__organization_mutation_response'],
> = {
  affected_rows?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  returning?: Resolver<
    Array<ResolversTypes['origin_user__organization']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_User__RoleResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_user__role'] = ResolversParentTypes['origin_user__role'],
> = {
  created_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  id?: Resolver<ResolversTypes['uuid'], ParentType, ContextType>;
  role?: Resolver<ResolversTypes['origin_role'], ParentType, ContextType>;
  role_id?: Resolver<ResolversTypes['uuid'], ParentType, ContextType>;
  updated_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  user?: Resolver<ResolversTypes['origin_user'], ParentType, ContextType>;
  user_id?: Resolver<ResolversTypes['uuid'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_User__Role_AggregateResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_user__role_aggregate'] = ResolversParentTypes['origin_user__role_aggregate'],
> = {
  aggregate?: Resolver<
    Maybe<ResolversTypes['origin_user__role_aggregate_fields']>,
    ParentType,
    ContextType
  >;
  nodes?: Resolver<
    Array<ResolversTypes['origin_user__role']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_User__Role_Aggregate_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_user__role_aggregate_fields'] = ResolversParentTypes['origin_user__role_aggregate_fields'],
> = {
  count?: Resolver<
    ResolversTypes['Int'],
    ParentType,
    ContextType,
    Partial<Origin_User__Role_Aggregate_FieldsCountArgs>
  >;
  max?: Resolver<
    Maybe<ResolversTypes['origin_user__role_max_fields']>,
    ParentType,
    ContextType
  >;
  min?: Resolver<
    Maybe<ResolversTypes['origin_user__role_min_fields']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_User__Role_Max_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_user__role_max_fields'] = ResolversParentTypes['origin_user__role_max_fields'],
> = {
  created_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  role_id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  updated_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  user_id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_User__Role_Min_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_user__role_min_fields'] = ResolversParentTypes['origin_user__role_min_fields'],
> = {
  created_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  role_id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  updated_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  user_id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_User__Role_Mutation_ResponseResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_user__role_mutation_response'] = ResolversParentTypes['origin_user__role_mutation_response'],
> = {
  affected_rows?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  returning?: Resolver<
    Array<ResolversTypes['origin_user__role']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_User__ShareResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_user__share'] = ResolversParentTypes['origin_user__share'],
> = {
  created_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  id?: Resolver<ResolversTypes['uuid'], ParentType, ContextType>;
  permission_level?: Resolver<
    ResolversTypes['String'],
    ParentType,
    ContextType
  >;
  share?: Resolver<ResolversTypes['origin_share'], ParentType, ContextType>;
  share_id?: Resolver<ResolversTypes['uuid'], ParentType, ContextType>;
  updated_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  user?: Resolver<ResolversTypes['origin_user'], ParentType, ContextType>;
  user_id?: Resolver<ResolversTypes['uuid'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_User__Share_AggregateResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_user__share_aggregate'] = ResolversParentTypes['origin_user__share_aggregate'],
> = {
  aggregate?: Resolver<
    Maybe<ResolversTypes['origin_user__share_aggregate_fields']>,
    ParentType,
    ContextType
  >;
  nodes?: Resolver<
    Array<ResolversTypes['origin_user__share']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_User__Share_Aggregate_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_user__share_aggregate_fields'] = ResolversParentTypes['origin_user__share_aggregate_fields'],
> = {
  count?: Resolver<
    ResolversTypes['Int'],
    ParentType,
    ContextType,
    Partial<Origin_User__Share_Aggregate_FieldsCountArgs>
  >;
  max?: Resolver<
    Maybe<ResolversTypes['origin_user__share_max_fields']>,
    ParentType,
    ContextType
  >;
  min?: Resolver<
    Maybe<ResolversTypes['origin_user__share_min_fields']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_User__Share_Max_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_user__share_max_fields'] = ResolversParentTypes['origin_user__share_max_fields'],
> = {
  created_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  permission_level?: Resolver<
    Maybe<ResolversTypes['String']>,
    ParentType,
    ContextType
  >;
  share_id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  updated_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  user_id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_User__Share_Min_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_user__share_min_fields'] = ResolversParentTypes['origin_user__share_min_fields'],
> = {
  created_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  permission_level?: Resolver<
    Maybe<ResolversTypes['String']>,
    ParentType,
    ContextType
  >;
  share_id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  updated_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  user_id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_User__Share_Mutation_ResponseResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_user__share_mutation_response'] = ResolversParentTypes['origin_user__share_mutation_response'],
> = {
  affected_rows?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  returning?: Resolver<
    Array<ResolversTypes['origin_user__share']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_User_AggregateResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_user_aggregate'] = ResolversParentTypes['origin_user_aggregate'],
> = {
  aggregate?: Resolver<
    Maybe<ResolversTypes['origin_user_aggregate_fields']>,
    ParentType,
    ContextType
  >;
  nodes?: Resolver<
    Array<ResolversTypes['origin_user']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_User_Aggregate_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_user_aggregate_fields'] = ResolversParentTypes['origin_user_aggregate_fields'],
> = {
  count?: Resolver<
    ResolversTypes['Int'],
    ParentType,
    ContextType,
    Partial<Origin_User_Aggregate_FieldsCountArgs>
  >;
  max?: Resolver<
    Maybe<ResolversTypes['origin_user_max_fields']>,
    ParentType,
    ContextType
  >;
  min?: Resolver<
    Maybe<ResolversTypes['origin_user_min_fields']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_User_Max_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_user_max_fields'] = ResolversParentTypes['origin_user_max_fields'],
> = {
  created_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  email?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  name?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  updated_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_User_Min_FieldsResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_user_min_fields'] = ResolversParentTypes['origin_user_min_fields'],
> = {
  created_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  email?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  id?: Resolver<Maybe<ResolversTypes['uuid']>, ParentType, ContextType>;
  name?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  updated_at?: Resolver<
    Maybe<ResolversTypes['timestamptz']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Origin_User_Mutation_ResponseResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['origin_user_mutation_response'] = ResolversParentTypes['origin_user_mutation_response'],
> = {
  affected_rows?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  returning?: Resolver<
    Array<ResolversTypes['origin_user']>,
    ParentType,
    ContextType
  >;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Query_RootResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['query_root'] = ResolversParentTypes['query_root'],
> = {
  origin_credential?: Resolver<
    Array<ResolversTypes['origin_credential']>,
    ParentType,
    ContextType,
    Partial<Query_RootOrigin_CredentialArgs>
  >;
  origin_credential_aggregate?: Resolver<
    ResolversTypes['origin_credential_aggregate'],
    ParentType,
    ContextType,
    Partial<Query_RootOrigin_Credential_AggregateArgs>
  >;
  origin_credential_by_pk?: Resolver<
    Maybe<ResolversTypes['origin_credential']>,
    ParentType,
    ContextType,
    RequireFields<Query_RootOrigin_Credential_By_PkArgs, 'id'>
  >;
  origin_group?: Resolver<
    Array<ResolversTypes['origin_group']>,
    ParentType,
    ContextType,
    Partial<Query_RootOrigin_GroupArgs>
  >;
  origin_group__share?: Resolver<
    Array<ResolversTypes['origin_group__share']>,
    ParentType,
    ContextType,
    Partial<Query_RootOrigin_Group__ShareArgs>
  >;
  origin_group__share_aggregate?: Resolver<
    ResolversTypes['origin_group__share_aggregate'],
    ParentType,
    ContextType,
    Partial<Query_RootOrigin_Group__Share_AggregateArgs>
  >;
  origin_group__share_by_pk?: Resolver<
    Maybe<ResolversTypes['origin_group__share']>,
    ParentType,
    ContextType,
    RequireFields<Query_RootOrigin_Group__Share_By_PkArgs, 'id'>
  >;
  origin_group_aggregate?: Resolver<
    ResolversTypes['origin_group_aggregate'],
    ParentType,
    ContextType,
    Partial<Query_RootOrigin_Group_AggregateArgs>
  >;
  origin_group_by_pk?: Resolver<
    Maybe<ResolversTypes['origin_group']>,
    ParentType,
    ContextType,
    RequireFields<Query_RootOrigin_Group_By_PkArgs, 'id'>
  >;
  origin_organization?: Resolver<
    Array<ResolversTypes['origin_organization']>,
    ParentType,
    ContextType,
    Partial<Query_RootOrigin_OrganizationArgs>
  >;
  origin_organization_aggregate?: Resolver<
    ResolversTypes['origin_organization_aggregate'],
    ParentType,
    ContextType,
    Partial<Query_RootOrigin_Organization_AggregateArgs>
  >;
  origin_organization_by_pk?: Resolver<
    Maybe<ResolversTypes['origin_organization']>,
    ParentType,
    ContextType,
    RequireFields<Query_RootOrigin_Organization_By_PkArgs, 'id'>
  >;
  origin_policy?: Resolver<
    Array<ResolversTypes['origin_policy']>,
    ParentType,
    ContextType,
    Partial<Query_RootOrigin_PolicyArgs>
  >;
  origin_policy_aggregate?: Resolver<
    ResolversTypes['origin_policy_aggregate'],
    ParentType,
    ContextType,
    Partial<Query_RootOrigin_Policy_AggregateArgs>
  >;
  origin_policy_by_pk?: Resolver<
    Maybe<ResolversTypes['origin_policy']>,
    ParentType,
    ContextType,
    RequireFields<Query_RootOrigin_Policy_By_PkArgs, 'id'>
  >;
  origin_role?: Resolver<
    Array<ResolversTypes['origin_role']>,
    ParentType,
    ContextType,
    Partial<Query_RootOrigin_RoleArgs>
  >;
  origin_role_aggregate?: Resolver<
    ResolversTypes['origin_role_aggregate'],
    ParentType,
    ContextType,
    Partial<Query_RootOrigin_Role_AggregateArgs>
  >;
  origin_role_by_pk?: Resolver<
    Maybe<ResolversTypes['origin_role']>,
    ParentType,
    ContextType,
    RequireFields<Query_RootOrigin_Role_By_PkArgs, 'id'>
  >;
  origin_share?: Resolver<
    Array<ResolversTypes['origin_share']>,
    ParentType,
    ContextType,
    Partial<Query_RootOrigin_ShareArgs>
  >;
  origin_share_aggregate?: Resolver<
    ResolversTypes['origin_share_aggregate'],
    ParentType,
    ContextType,
    Partial<Query_RootOrigin_Share_AggregateArgs>
  >;
  origin_share_by_pk?: Resolver<
    Maybe<ResolversTypes['origin_share']>,
    ParentType,
    ContextType,
    RequireFields<Query_RootOrigin_Share_By_PkArgs, 'id'>
  >;
  origin_snapshot?: Resolver<
    Array<ResolversTypes['origin_snapshot']>,
    ParentType,
    ContextType,
    Partial<Query_RootOrigin_SnapshotArgs>
  >;
  origin_snapshot_aggregate?: Resolver<
    ResolversTypes['origin_snapshot_aggregate'],
    ParentType,
    ContextType,
    Partial<Query_RootOrigin_Snapshot_AggregateArgs>
  >;
  origin_snapshot_by_pk?: Resolver<
    Maybe<ResolversTypes['origin_snapshot']>,
    ParentType,
    ContextType,
    RequireFields<Query_RootOrigin_Snapshot_By_PkArgs, 'id'>
  >;
  origin_source?: Resolver<
    Array<ResolversTypes['origin_source']>,
    ParentType,
    ContextType,
    Partial<Query_RootOrigin_SourceArgs>
  >;
  origin_source_aggregate?: Resolver<
    ResolversTypes['origin_source_aggregate'],
    ParentType,
    ContextType,
    Partial<Query_RootOrigin_Source_AggregateArgs>
  >;
  origin_source_by_pk?: Resolver<
    Maybe<ResolversTypes['origin_source']>,
    ParentType,
    ContextType,
    RequireFields<Query_RootOrigin_Source_By_PkArgs, 'id'>
  >;
  origin_user?: Resolver<
    Array<ResolversTypes['origin_user']>,
    ParentType,
    ContextType,
    Partial<Query_RootOrigin_UserArgs>
  >;
  origin_user__group?: Resolver<
    Array<ResolversTypes['origin_user__group']>,
    ParentType,
    ContextType,
    Partial<Query_RootOrigin_User__GroupArgs>
  >;
  origin_user__group_aggregate?: Resolver<
    ResolversTypes['origin_user__group_aggregate'],
    ParentType,
    ContextType,
    Partial<Query_RootOrigin_User__Group_AggregateArgs>
  >;
  origin_user__group_by_pk?: Resolver<
    Maybe<ResolversTypes['origin_user__group']>,
    ParentType,
    ContextType,
    RequireFields<Query_RootOrigin_User__Group_By_PkArgs, 'id'>
  >;
  origin_user__organization?: Resolver<
    Array<ResolversTypes['origin_user__organization']>,
    ParentType,
    ContextType,
    Partial<Query_RootOrigin_User__OrganizationArgs>
  >;
  origin_user__organization_aggregate?: Resolver<
    ResolversTypes['origin_user__organization_aggregate'],
    ParentType,
    ContextType,
    Partial<Query_RootOrigin_User__Organization_AggregateArgs>
  >;
  origin_user__organization_by_pk?: Resolver<
    Maybe<ResolversTypes['origin_user__organization']>,
    ParentType,
    ContextType,
    RequireFields<Query_RootOrigin_User__Organization_By_PkArgs, 'id'>
  >;
  origin_user__role?: Resolver<
    Array<ResolversTypes['origin_user__role']>,
    ParentType,
    ContextType,
    Partial<Query_RootOrigin_User__RoleArgs>
  >;
  origin_user__role_aggregate?: Resolver<
    ResolversTypes['origin_user__role_aggregate'],
    ParentType,
    ContextType,
    Partial<Query_RootOrigin_User__Role_AggregateArgs>
  >;
  origin_user__role_by_pk?: Resolver<
    Maybe<ResolversTypes['origin_user__role']>,
    ParentType,
    ContextType,
    RequireFields<Query_RootOrigin_User__Role_By_PkArgs, 'id'>
  >;
  origin_user__share?: Resolver<
    Array<ResolversTypes['origin_user__share']>,
    ParentType,
    ContextType,
    Partial<Query_RootOrigin_User__ShareArgs>
  >;
  origin_user__share_aggregate?: Resolver<
    ResolversTypes['origin_user__share_aggregate'],
    ParentType,
    ContextType,
    Partial<Query_RootOrigin_User__Share_AggregateArgs>
  >;
  origin_user__share_by_pk?: Resolver<
    Maybe<ResolversTypes['origin_user__share']>,
    ParentType,
    ContextType,
    RequireFields<Query_RootOrigin_User__Share_By_PkArgs, 'id'>
  >;
  origin_user_aggregate?: Resolver<
    ResolversTypes['origin_user_aggregate'],
    ParentType,
    ContextType,
    Partial<Query_RootOrigin_User_AggregateArgs>
  >;
  origin_user_by_pk?: Resolver<
    Maybe<ResolversTypes['origin_user']>,
    ParentType,
    ContextType,
    RequireFields<Query_RootOrigin_User_By_PkArgs, 'id'>
  >;
};

export type Subscription_RootResolvers<
  ContextType = any,
  ParentType extends
    ResolversParentTypes['subscription_root'] = ResolversParentTypes['subscription_root'],
> = {
  origin_credential?: SubscriptionResolver<
    Array<ResolversTypes['origin_credential']>,
    'origin_credential',
    ParentType,
    ContextType,
    Partial<Subscription_RootOrigin_CredentialArgs>
  >;
  origin_credential_aggregate?: SubscriptionResolver<
    ResolversTypes['origin_credential_aggregate'],
    'origin_credential_aggregate',
    ParentType,
    ContextType,
    Partial<Subscription_RootOrigin_Credential_AggregateArgs>
  >;
  origin_credential_by_pk?: SubscriptionResolver<
    Maybe<ResolversTypes['origin_credential']>,
    'origin_credential_by_pk',
    ParentType,
    ContextType,
    RequireFields<Subscription_RootOrigin_Credential_By_PkArgs, 'id'>
  >;
  origin_credential_stream?: SubscriptionResolver<
    Array<ResolversTypes['origin_credential']>,
    'origin_credential_stream',
    ParentType,
    ContextType,
    RequireFields<
      Subscription_RootOrigin_Credential_StreamArgs,
      'batch_size' | 'cursor'
    >
  >;
  origin_group?: SubscriptionResolver<
    Array<ResolversTypes['origin_group']>,
    'origin_group',
    ParentType,
    ContextType,
    Partial<Subscription_RootOrigin_GroupArgs>
  >;
  origin_group__share?: SubscriptionResolver<
    Array<ResolversTypes['origin_group__share']>,
    'origin_group__share',
    ParentType,
    ContextType,
    Partial<Subscription_RootOrigin_Group__ShareArgs>
  >;
  origin_group__share_aggregate?: SubscriptionResolver<
    ResolversTypes['origin_group__share_aggregate'],
    'origin_group__share_aggregate',
    ParentType,
    ContextType,
    Partial<Subscription_RootOrigin_Group__Share_AggregateArgs>
  >;
  origin_group__share_by_pk?: SubscriptionResolver<
    Maybe<ResolversTypes['origin_group__share']>,
    'origin_group__share_by_pk',
    ParentType,
    ContextType,
    RequireFields<Subscription_RootOrigin_Group__Share_By_PkArgs, 'id'>
  >;
  origin_group__share_stream?: SubscriptionResolver<
    Array<ResolversTypes['origin_group__share']>,
    'origin_group__share_stream',
    ParentType,
    ContextType,
    RequireFields<
      Subscription_RootOrigin_Group__Share_StreamArgs,
      'batch_size' | 'cursor'
    >
  >;
  origin_group_aggregate?: SubscriptionResolver<
    ResolversTypes['origin_group_aggregate'],
    'origin_group_aggregate',
    ParentType,
    ContextType,
    Partial<Subscription_RootOrigin_Group_AggregateArgs>
  >;
  origin_group_by_pk?: SubscriptionResolver<
    Maybe<ResolversTypes['origin_group']>,
    'origin_group_by_pk',
    ParentType,
    ContextType,
    RequireFields<Subscription_RootOrigin_Group_By_PkArgs, 'id'>
  >;
  origin_group_stream?: SubscriptionResolver<
    Array<ResolversTypes['origin_group']>,
    'origin_group_stream',
    ParentType,
    ContextType,
    RequireFields<
      Subscription_RootOrigin_Group_StreamArgs,
      'batch_size' | 'cursor'
    >
  >;
  origin_organization?: SubscriptionResolver<
    Array<ResolversTypes['origin_organization']>,
    'origin_organization',
    ParentType,
    ContextType,
    Partial<Subscription_RootOrigin_OrganizationArgs>
  >;
  origin_organization_aggregate?: SubscriptionResolver<
    ResolversTypes['origin_organization_aggregate'],
    'origin_organization_aggregate',
    ParentType,
    ContextType,
    Partial<Subscription_RootOrigin_Organization_AggregateArgs>
  >;
  origin_organization_by_pk?: SubscriptionResolver<
    Maybe<ResolversTypes['origin_organization']>,
    'origin_organization_by_pk',
    ParentType,
    ContextType,
    RequireFields<Subscription_RootOrigin_Organization_By_PkArgs, 'id'>
  >;
  origin_organization_stream?: SubscriptionResolver<
    Array<ResolversTypes['origin_organization']>,
    'origin_organization_stream',
    ParentType,
    ContextType,
    RequireFields<
      Subscription_RootOrigin_Organization_StreamArgs,
      'batch_size' | 'cursor'
    >
  >;
  origin_policy?: SubscriptionResolver<
    Array<ResolversTypes['origin_policy']>,
    'origin_policy',
    ParentType,
    ContextType,
    Partial<Subscription_RootOrigin_PolicyArgs>
  >;
  origin_policy_aggregate?: SubscriptionResolver<
    ResolversTypes['origin_policy_aggregate'],
    'origin_policy_aggregate',
    ParentType,
    ContextType,
    Partial<Subscription_RootOrigin_Policy_AggregateArgs>
  >;
  origin_policy_by_pk?: SubscriptionResolver<
    Maybe<ResolversTypes['origin_policy']>,
    'origin_policy_by_pk',
    ParentType,
    ContextType,
    RequireFields<Subscription_RootOrigin_Policy_By_PkArgs, 'id'>
  >;
  origin_policy_stream?: SubscriptionResolver<
    Array<ResolversTypes['origin_policy']>,
    'origin_policy_stream',
    ParentType,
    ContextType,
    RequireFields<
      Subscription_RootOrigin_Policy_StreamArgs,
      'batch_size' | 'cursor'
    >
  >;
  origin_role?: SubscriptionResolver<
    Array<ResolversTypes['origin_role']>,
    'origin_role',
    ParentType,
    ContextType,
    Partial<Subscription_RootOrigin_RoleArgs>
  >;
  origin_role_aggregate?: SubscriptionResolver<
    ResolversTypes['origin_role_aggregate'],
    'origin_role_aggregate',
    ParentType,
    ContextType,
    Partial<Subscription_RootOrigin_Role_AggregateArgs>
  >;
  origin_role_by_pk?: SubscriptionResolver<
    Maybe<ResolversTypes['origin_role']>,
    'origin_role_by_pk',
    ParentType,
    ContextType,
    RequireFields<Subscription_RootOrigin_Role_By_PkArgs, 'id'>
  >;
  origin_role_stream?: SubscriptionResolver<
    Array<ResolversTypes['origin_role']>,
    'origin_role_stream',
    ParentType,
    ContextType,
    RequireFields<
      Subscription_RootOrigin_Role_StreamArgs,
      'batch_size' | 'cursor'
    >
  >;
  origin_share?: SubscriptionResolver<
    Array<ResolversTypes['origin_share']>,
    'origin_share',
    ParentType,
    ContextType,
    Partial<Subscription_RootOrigin_ShareArgs>
  >;
  origin_share_aggregate?: SubscriptionResolver<
    ResolversTypes['origin_share_aggregate'],
    'origin_share_aggregate',
    ParentType,
    ContextType,
    Partial<Subscription_RootOrigin_Share_AggregateArgs>
  >;
  origin_share_by_pk?: SubscriptionResolver<
    Maybe<ResolversTypes['origin_share']>,
    'origin_share_by_pk',
    ParentType,
    ContextType,
    RequireFields<Subscription_RootOrigin_Share_By_PkArgs, 'id'>
  >;
  origin_share_stream?: SubscriptionResolver<
    Array<ResolversTypes['origin_share']>,
    'origin_share_stream',
    ParentType,
    ContextType,
    RequireFields<
      Subscription_RootOrigin_Share_StreamArgs,
      'batch_size' | 'cursor'
    >
  >;
  origin_snapshot?: SubscriptionResolver<
    Array<ResolversTypes['origin_snapshot']>,
    'origin_snapshot',
    ParentType,
    ContextType,
    Partial<Subscription_RootOrigin_SnapshotArgs>
  >;
  origin_snapshot_aggregate?: SubscriptionResolver<
    ResolversTypes['origin_snapshot_aggregate'],
    'origin_snapshot_aggregate',
    ParentType,
    ContextType,
    Partial<Subscription_RootOrigin_Snapshot_AggregateArgs>
  >;
  origin_snapshot_by_pk?: SubscriptionResolver<
    Maybe<ResolversTypes['origin_snapshot']>,
    'origin_snapshot_by_pk',
    ParentType,
    ContextType,
    RequireFields<Subscription_RootOrigin_Snapshot_By_PkArgs, 'id'>
  >;
  origin_snapshot_stream?: SubscriptionResolver<
    Array<ResolversTypes['origin_snapshot']>,
    'origin_snapshot_stream',
    ParentType,
    ContextType,
    RequireFields<
      Subscription_RootOrigin_Snapshot_StreamArgs,
      'batch_size' | 'cursor'
    >
  >;
  origin_source?: SubscriptionResolver<
    Array<ResolversTypes['origin_source']>,
    'origin_source',
    ParentType,
    ContextType,
    Partial<Subscription_RootOrigin_SourceArgs>
  >;
  origin_source_aggregate?: SubscriptionResolver<
    ResolversTypes['origin_source_aggregate'],
    'origin_source_aggregate',
    ParentType,
    ContextType,
    Partial<Subscription_RootOrigin_Source_AggregateArgs>
  >;
  origin_source_by_pk?: SubscriptionResolver<
    Maybe<ResolversTypes['origin_source']>,
    'origin_source_by_pk',
    ParentType,
    ContextType,
    RequireFields<Subscription_RootOrigin_Source_By_PkArgs, 'id'>
  >;
  origin_source_stream?: SubscriptionResolver<
    Array<ResolversTypes['origin_source']>,
    'origin_source_stream',
    ParentType,
    ContextType,
    RequireFields<
      Subscription_RootOrigin_Source_StreamArgs,
      'batch_size' | 'cursor'
    >
  >;
  origin_user?: SubscriptionResolver<
    Array<ResolversTypes['origin_user']>,
    'origin_user',
    ParentType,
    ContextType,
    Partial<Subscription_RootOrigin_UserArgs>
  >;
  origin_user__group?: SubscriptionResolver<
    Array<ResolversTypes['origin_user__group']>,
    'origin_user__group',
    ParentType,
    ContextType,
    Partial<Subscription_RootOrigin_User__GroupArgs>
  >;
  origin_user__group_aggregate?: SubscriptionResolver<
    ResolversTypes['origin_user__group_aggregate'],
    'origin_user__group_aggregate',
    ParentType,
    ContextType,
    Partial<Subscription_RootOrigin_User__Group_AggregateArgs>
  >;
  origin_user__group_by_pk?: SubscriptionResolver<
    Maybe<ResolversTypes['origin_user__group']>,
    'origin_user__group_by_pk',
    ParentType,
    ContextType,
    RequireFields<Subscription_RootOrigin_User__Group_By_PkArgs, 'id'>
  >;
  origin_user__group_stream?: SubscriptionResolver<
    Array<ResolversTypes['origin_user__group']>,
    'origin_user__group_stream',
    ParentType,
    ContextType,
    RequireFields<
      Subscription_RootOrigin_User__Group_StreamArgs,
      'batch_size' | 'cursor'
    >
  >;
  origin_user__organization?: SubscriptionResolver<
    Array<ResolversTypes['origin_user__organization']>,
    'origin_user__organization',
    ParentType,
    ContextType,
    Partial<Subscription_RootOrigin_User__OrganizationArgs>
  >;
  origin_user__organization_aggregate?: SubscriptionResolver<
    ResolversTypes['origin_user__organization_aggregate'],
    'origin_user__organization_aggregate',
    ParentType,
    ContextType,
    Partial<Subscription_RootOrigin_User__Organization_AggregateArgs>
  >;
  origin_user__organization_by_pk?: SubscriptionResolver<
    Maybe<ResolversTypes['origin_user__organization']>,
    'origin_user__organization_by_pk',
    ParentType,
    ContextType,
    RequireFields<Subscription_RootOrigin_User__Organization_By_PkArgs, 'id'>
  >;
  origin_user__organization_stream?: SubscriptionResolver<
    Array<ResolversTypes['origin_user__organization']>,
    'origin_user__organization_stream',
    ParentType,
    ContextType,
    RequireFields<
      Subscription_RootOrigin_User__Organization_StreamArgs,
      'batch_size' | 'cursor'
    >
  >;
  origin_user__role?: SubscriptionResolver<
    Array<ResolversTypes['origin_user__role']>,
    'origin_user__role',
    ParentType,
    ContextType,
    Partial<Subscription_RootOrigin_User__RoleArgs>
  >;
  origin_user__role_aggregate?: SubscriptionResolver<
    ResolversTypes['origin_user__role_aggregate'],
    'origin_user__role_aggregate',
    ParentType,
    ContextType,
    Partial<Subscription_RootOrigin_User__Role_AggregateArgs>
  >;
  origin_user__role_by_pk?: SubscriptionResolver<
    Maybe<ResolversTypes['origin_user__role']>,
    'origin_user__role_by_pk',
    ParentType,
    ContextType,
    RequireFields<Subscription_RootOrigin_User__Role_By_PkArgs, 'id'>
  >;
  origin_user__role_stream?: SubscriptionResolver<
    Array<ResolversTypes['origin_user__role']>,
    'origin_user__role_stream',
    ParentType,
    ContextType,
    RequireFields<
      Subscription_RootOrigin_User__Role_StreamArgs,
      'batch_size' | 'cursor'
    >
  >;
  origin_user__share?: SubscriptionResolver<
    Array<ResolversTypes['origin_user__share']>,
    'origin_user__share',
    ParentType,
    ContextType,
    Partial<Subscription_RootOrigin_User__ShareArgs>
  >;
  origin_user__share_aggregate?: SubscriptionResolver<
    ResolversTypes['origin_user__share_aggregate'],
    'origin_user__share_aggregate',
    ParentType,
    ContextType,
    Partial<Subscription_RootOrigin_User__Share_AggregateArgs>
  >;
  origin_user__share_by_pk?: SubscriptionResolver<
    Maybe<ResolversTypes['origin_user__share']>,
    'origin_user__share_by_pk',
    ParentType,
    ContextType,
    RequireFields<Subscription_RootOrigin_User__Share_By_PkArgs, 'id'>
  >;
  origin_user__share_stream?: SubscriptionResolver<
    Array<ResolversTypes['origin_user__share']>,
    'origin_user__share_stream',
    ParentType,
    ContextType,
    RequireFields<
      Subscription_RootOrigin_User__Share_StreamArgs,
      'batch_size' | 'cursor'
    >
  >;
  origin_user_aggregate?: SubscriptionResolver<
    ResolversTypes['origin_user_aggregate'],
    'origin_user_aggregate',
    ParentType,
    ContextType,
    Partial<Subscription_RootOrigin_User_AggregateArgs>
  >;
  origin_user_by_pk?: SubscriptionResolver<
    Maybe<ResolversTypes['origin_user']>,
    'origin_user_by_pk',
    ParentType,
    ContextType,
    RequireFields<Subscription_RootOrigin_User_By_PkArgs, 'id'>
  >;
  origin_user_stream?: SubscriptionResolver<
    Array<ResolversTypes['origin_user']>,
    'origin_user_stream',
    ParentType,
    ContextType,
    RequireFields<
      Subscription_RootOrigin_User_StreamArgs,
      'batch_size' | 'cursor'
    >
  >;
};

export interface TimestamptzScalarConfig
  extends GraphQLScalarTypeConfig<ResolversTypes['timestamptz'], any> {
  name: 'timestamptz';
}

export interface UuidScalarConfig
  extends GraphQLScalarTypeConfig<ResolversTypes['uuid'], any> {
  name: 'uuid';
}

export type Resolvers<ContextType = any> = {
  bigint?: GraphQLScalarType;
  jsonb?: GraphQLScalarType;
  mutation_root?: Mutation_RootResolvers<ContextType>;
  origin_credential?: Origin_CredentialResolvers<ContextType>;
  origin_credential_aggregate?: Origin_Credential_AggregateResolvers<ContextType>;
  origin_credential_aggregate_fields?: Origin_Credential_Aggregate_FieldsResolvers<ContextType>;
  origin_credential_max_fields?: Origin_Credential_Max_FieldsResolvers<ContextType>;
  origin_credential_min_fields?: Origin_Credential_Min_FieldsResolvers<ContextType>;
  origin_credential_mutation_response?: Origin_Credential_Mutation_ResponseResolvers<ContextType>;
  origin_group?: Origin_GroupResolvers<ContextType>;
  origin_group__share?: Origin_Group__ShareResolvers<ContextType>;
  origin_group__share_aggregate?: Origin_Group__Share_AggregateResolvers<ContextType>;
  origin_group__share_aggregate_fields?: Origin_Group__Share_Aggregate_FieldsResolvers<ContextType>;
  origin_group__share_max_fields?: Origin_Group__Share_Max_FieldsResolvers<ContextType>;
  origin_group__share_min_fields?: Origin_Group__Share_Min_FieldsResolvers<ContextType>;
  origin_group__share_mutation_response?: Origin_Group__Share_Mutation_ResponseResolvers<ContextType>;
  origin_group_aggregate?: Origin_Group_AggregateResolvers<ContextType>;
  origin_group_aggregate_fields?: Origin_Group_Aggregate_FieldsResolvers<ContextType>;
  origin_group_max_fields?: Origin_Group_Max_FieldsResolvers<ContextType>;
  origin_group_min_fields?: Origin_Group_Min_FieldsResolvers<ContextType>;
  origin_group_mutation_response?: Origin_Group_Mutation_ResponseResolvers<ContextType>;
  origin_organization?: Origin_OrganizationResolvers<ContextType>;
  origin_organization_aggregate?: Origin_Organization_AggregateResolvers<ContextType>;
  origin_organization_aggregate_fields?: Origin_Organization_Aggregate_FieldsResolvers<ContextType>;
  origin_organization_max_fields?: Origin_Organization_Max_FieldsResolvers<ContextType>;
  origin_organization_min_fields?: Origin_Organization_Min_FieldsResolvers<ContextType>;
  origin_organization_mutation_response?: Origin_Organization_Mutation_ResponseResolvers<ContextType>;
  origin_policy?: Origin_PolicyResolvers<ContextType>;
  origin_policy_aggregate?: Origin_Policy_AggregateResolvers<ContextType>;
  origin_policy_aggregate_fields?: Origin_Policy_Aggregate_FieldsResolvers<ContextType>;
  origin_policy_max_fields?: Origin_Policy_Max_FieldsResolvers<ContextType>;
  origin_policy_min_fields?: Origin_Policy_Min_FieldsResolvers<ContextType>;
  origin_policy_mutation_response?: Origin_Policy_Mutation_ResponseResolvers<ContextType>;
  origin_role?: Origin_RoleResolvers<ContextType>;
  origin_role_aggregate?: Origin_Role_AggregateResolvers<ContextType>;
  origin_role_aggregate_fields?: Origin_Role_Aggregate_FieldsResolvers<ContextType>;
  origin_role_max_fields?: Origin_Role_Max_FieldsResolvers<ContextType>;
  origin_role_min_fields?: Origin_Role_Min_FieldsResolvers<ContextType>;
  origin_role_mutation_response?: Origin_Role_Mutation_ResponseResolvers<ContextType>;
  origin_share?: Origin_ShareResolvers<ContextType>;
  origin_share_aggregate?: Origin_Share_AggregateResolvers<ContextType>;
  origin_share_aggregate_fields?: Origin_Share_Aggregate_FieldsResolvers<ContextType>;
  origin_share_avg_fields?: Origin_Share_Avg_FieldsResolvers<ContextType>;
  origin_share_max_fields?: Origin_Share_Max_FieldsResolvers<ContextType>;
  origin_share_min_fields?: Origin_Share_Min_FieldsResolvers<ContextType>;
  origin_share_mutation_response?: Origin_Share_Mutation_ResponseResolvers<ContextType>;
  origin_share_stddev_fields?: Origin_Share_Stddev_FieldsResolvers<ContextType>;
  origin_share_stddev_pop_fields?: Origin_Share_Stddev_Pop_FieldsResolvers<ContextType>;
  origin_share_stddev_samp_fields?: Origin_Share_Stddev_Samp_FieldsResolvers<ContextType>;
  origin_share_sum_fields?: Origin_Share_Sum_FieldsResolvers<ContextType>;
  origin_share_var_pop_fields?: Origin_Share_Var_Pop_FieldsResolvers<ContextType>;
  origin_share_var_samp_fields?: Origin_Share_Var_Samp_FieldsResolvers<ContextType>;
  origin_share_variance_fields?: Origin_Share_Variance_FieldsResolvers<ContextType>;
  origin_snapshot?: Origin_SnapshotResolvers<ContextType>;
  origin_snapshot_aggregate?: Origin_Snapshot_AggregateResolvers<ContextType>;
  origin_snapshot_aggregate_fields?: Origin_Snapshot_Aggregate_FieldsResolvers<ContextType>;
  origin_snapshot_max_fields?: Origin_Snapshot_Max_FieldsResolvers<ContextType>;
  origin_snapshot_min_fields?: Origin_Snapshot_Min_FieldsResolvers<ContextType>;
  origin_snapshot_mutation_response?: Origin_Snapshot_Mutation_ResponseResolvers<ContextType>;
  origin_source?: Origin_SourceResolvers<ContextType>;
  origin_source_aggregate?: Origin_Source_AggregateResolvers<ContextType>;
  origin_source_aggregate_fields?: Origin_Source_Aggregate_FieldsResolvers<ContextType>;
  origin_source_avg_fields?: Origin_Source_Avg_FieldsResolvers<ContextType>;
  origin_source_max_fields?: Origin_Source_Max_FieldsResolvers<ContextType>;
  origin_source_min_fields?: Origin_Source_Min_FieldsResolvers<ContextType>;
  origin_source_mutation_response?: Origin_Source_Mutation_ResponseResolvers<ContextType>;
  origin_source_stddev_fields?: Origin_Source_Stddev_FieldsResolvers<ContextType>;
  origin_source_stddev_pop_fields?: Origin_Source_Stddev_Pop_FieldsResolvers<ContextType>;
  origin_source_stddev_samp_fields?: Origin_Source_Stddev_Samp_FieldsResolvers<ContextType>;
  origin_source_sum_fields?: Origin_Source_Sum_FieldsResolvers<ContextType>;
  origin_source_var_pop_fields?: Origin_Source_Var_Pop_FieldsResolvers<ContextType>;
  origin_source_var_samp_fields?: Origin_Source_Var_Samp_FieldsResolvers<ContextType>;
  origin_source_variance_fields?: Origin_Source_Variance_FieldsResolvers<ContextType>;
  origin_user?: Origin_UserResolvers<ContextType>;
  origin_user__group?: Origin_User__GroupResolvers<ContextType>;
  origin_user__group_aggregate?: Origin_User__Group_AggregateResolvers<ContextType>;
  origin_user__group_aggregate_fields?: Origin_User__Group_Aggregate_FieldsResolvers<ContextType>;
  origin_user__group_max_fields?: Origin_User__Group_Max_FieldsResolvers<ContextType>;
  origin_user__group_min_fields?: Origin_User__Group_Min_FieldsResolvers<ContextType>;
  origin_user__group_mutation_response?: Origin_User__Group_Mutation_ResponseResolvers<ContextType>;
  origin_user__organization?: Origin_User__OrganizationResolvers<ContextType>;
  origin_user__organization_aggregate?: Origin_User__Organization_AggregateResolvers<ContextType>;
  origin_user__organization_aggregate_fields?: Origin_User__Organization_Aggregate_FieldsResolvers<ContextType>;
  origin_user__organization_max_fields?: Origin_User__Organization_Max_FieldsResolvers<ContextType>;
  origin_user__organization_min_fields?: Origin_User__Organization_Min_FieldsResolvers<ContextType>;
  origin_user__organization_mutation_response?: Origin_User__Organization_Mutation_ResponseResolvers<ContextType>;
  origin_user__role?: Origin_User__RoleResolvers<ContextType>;
  origin_user__role_aggregate?: Origin_User__Role_AggregateResolvers<ContextType>;
  origin_user__role_aggregate_fields?: Origin_User__Role_Aggregate_FieldsResolvers<ContextType>;
  origin_user__role_max_fields?: Origin_User__Role_Max_FieldsResolvers<ContextType>;
  origin_user__role_min_fields?: Origin_User__Role_Min_FieldsResolvers<ContextType>;
  origin_user__role_mutation_response?: Origin_User__Role_Mutation_ResponseResolvers<ContextType>;
  origin_user__share?: Origin_User__ShareResolvers<ContextType>;
  origin_user__share_aggregate?: Origin_User__Share_AggregateResolvers<ContextType>;
  origin_user__share_aggregate_fields?: Origin_User__Share_Aggregate_FieldsResolvers<ContextType>;
  origin_user__share_max_fields?: Origin_User__Share_Max_FieldsResolvers<ContextType>;
  origin_user__share_min_fields?: Origin_User__Share_Min_FieldsResolvers<ContextType>;
  origin_user__share_mutation_response?: Origin_User__Share_Mutation_ResponseResolvers<ContextType>;
  origin_user_aggregate?: Origin_User_AggregateResolvers<ContextType>;
  origin_user_aggregate_fields?: Origin_User_Aggregate_FieldsResolvers<ContextType>;
  origin_user_max_fields?: Origin_User_Max_FieldsResolvers<ContextType>;
  origin_user_min_fields?: Origin_User_Min_FieldsResolvers<ContextType>;
  origin_user_mutation_response?: Origin_User_Mutation_ResponseResolvers<ContextType>;
  query_root?: Query_RootResolvers<ContextType>;
  subscription_root?: Subscription_RootResolvers<ContextType>;
  timestamptz?: GraphQLScalarType;
  uuid?: GraphQLScalarType;
};

export type DirectiveResolvers<ContextType = any> = {
  cached?: CachedDirectiveResolver<any, any, ContextType>;
};

export const UserMinFragmentDoc = gql`
  fragment UserMin on origin_user {
    __typename
    id
    name
    email
  }
`;
export const GroupMinFragmentDoc = gql`
  fragment GroupMin on origin_group {
    __typename
    id
    name
    description
  }
`;
export const OrganizationMinFragmentDoc = gql`
  fragment OrganizationMin on origin_organization {
    __typename
    id
    external_auth_id
    name
    slug
  }
`;
export const SourceMinFragmentDoc = gql`
  fragment SourceMin on origin_source {
    __typename
    id
    created_at
    updated_at
    name
    type
    storage_type
    storage_connection_info
    owner {
      ...UserMin
    }
    shares_aggregate {
      aggregate {
        count
      }
    }
  }
`;
export const UserFragmentDoc = gql`
  fragment User on origin_user {
    ...UserMin
    created_at
    updated_at
    user__roles {
      role {
        id
        name
      }
    }
    user__groups {
      group {
        ...GroupMin
      }
    }
    user__organizations {
      id
      external_auth_id
      created_at
      organization {
        ...OrganizationMin
      }
    }
    sourceMinimals: sources {
      ...SourceMin
    }
    user__shares_aggregate {
      aggregate {
        count
      }
    }
  }
`;
export const OrganizationFragmentDoc = gql`
  fragment Organization on origin_organization {
    ...OrganizationMin
    created_at
    updated_at
    user__organizations {
      id
      external_auth_id
      user {
        ...UserMin
      }
    }
  }
`;
export const SnapshotFragmentDoc = gql`
  fragment Snapshot on origin_snapshot {
    __typename
    id
    created_at
    storage_connection_info
    share_id
    transform_config
  }
`;
export const ShareFragmentDoc = gql`
  fragment Share on origin_share {
    __typename
    id
    name
    preview_url
    share_index
    transform_config
    location
    source {
      ...SourceMin
    }
    user__shares {
      user {
        ...UserMin
      }
    }
    group__shares {
      group {
        ...GroupMin
      }
    }
    snapshots {
      ...Snapshot
    }
  }
`;
export const CredentialFragmentDoc = gql`
  fragment Credential on origin_credential {
    __typename
    id
    name
    description
    type
    resources
  }
`;
export const SourceFragmentDoc = gql`
  fragment Source on origin_source {
    ...SourceMin
    description
    size
    location
    credential_id
    shares {
      ...Share
    }
    credential {
      ...Credential
    }
  }
`;
export const GroupFragmentDoc = gql`
  fragment Group on origin_group {
    id
    name
    description
    user__groups {
      user {
        ...UserMin
      }
    }
    group__shares_aggregate {
      aggregate {
        count
      }
    }
  }
`;
export const PolicyFragmentDoc = gql`
  fragment Policy on origin_policy {
    __typename
    id
    name
    status
    location
    documents
    type
    source
  }
`;
export const UpsertUserDocument = gql`
  mutation UpsertUser($email: String!, $name: String) {
    insert_origin_user_one(
      object: { email: $email, name: $name }
      on_conflict: { constraint: user_email_key, update_columns: [name] }
    ) {
      ...User
    }
  }
  ${UserFragmentDoc}
  ${UserMinFragmentDoc}
  ${GroupMinFragmentDoc}
  ${OrganizationMinFragmentDoc}
  ${SourceMinFragmentDoc}
`;
export const UpsertUserWithOrganizationDocument = gql`
  mutation UpsertUserWithOrganization(
    $userEmail: String!
    $userName: String
    $userExternalAuthId: String
    $organizationExternalAuthId: String!
    $organizationSlug: String
    $organizationName: String
  ) {
    insert_origin_user_one(
      object: {
        email: $userEmail
        name: $userName
        user__organizations: {
          data: [
            {
              external_auth_id: $userExternalAuthId
              organization: {
                data: {
                  name: $organizationName
                  external_auth_id: $organizationExternalAuthId
                  slug: $organizationSlug
                }
                on_conflict: {
                  constraint: organization_external_auth_id_key
                  update_columns: [name, slug, updated_at]
                }
              }
            }
          ]
          on_conflict: {
            constraint: user__organization_organization_id_user_id_key
            update_columns: []
          }
        }
      }
      on_conflict: {
        constraint: user_email_key
        update_columns: [name, updated_at]
      }
    ) {
      id
      email
      name
      created_at
      updated_at
      user__organizations {
        id
        external_auth_id
        created_at
        organization {
          id
          name
          external_auth_id
          slug
          created_at
          updated_at
        }
      }
    }
  }
`;
export const UnlinkUserFromOrganizationWithAuthIdDocument = gql`
  mutation UnlinkUserFromOrganizationWithAuthId($userExternalAuthId: String!) {
    delete_origin_user__organization(
      where: { external_auth_id: { _eq: $userExternalAuthId } }
    ) {
      returning {
        user {
          id
          user__organizations_aggregate {
            aggregate {
              count
            }
          }
        }
      }
    }
  }
`;
export const DeleteUsersDocument = gql`
  mutation DeleteUsers($userIds: [uuid!]!) {
    delete_origin_user(where: { id: { _in: $userIds } }) {
      affected_rows
    }
  }
`;
export const UpsertOrganizationDocument = gql`
  mutation UpsertOrganization(
    $organizationExternalAuthId: String!
    $organizationSlug: String!
    $organizationName: String!
  ) {
    insert_origin_organization_one(
      object: {
        external_auth_id: $organizationExternalAuthId
        slug: $organizationSlug
        name: $organizationName
      }
      on_conflict: {
        constraint: organization_external_auth_id_key
        update_columns: [slug, name, updated_at]
      }
    ) {
      ...Organization
    }
  }
  ${OrganizationFragmentDoc}
  ${OrganizationMinFragmentDoc}
  ${UserMinFragmentDoc}
`;
export const DeleteOrganizationWithAuthIdDocument = gql`
  mutation DeleteOrganizationWithAuthId($organizationExternalAuthId: String!) {
    delete_origin_organization(
      where: { external_auth_id: { _eq: $organizationExternalAuthId } }
    ) {
      affected_rows
    }
  }
`;
export const DeleteSourceDocument = gql`
  mutation DeleteSource($id: uuid!) {
    delete_origin_source_by_pk(id: $id) {
      id
      name
    }
  }
`;
export const UpsertSourceDocument = gql`
  mutation UpsertSource($object: origin_source_insert_input!) {
    insert_origin_source_one(
      object: $object
      on_conflict: {
        constraint: source_pkey
        update_columns: [
          name
          type
          description
          size
          location
          credential_id
          storage_connection_info
        ]
      }
    ) {
      ...Source
    }
  }
  ${SourceFragmentDoc}
  ${SourceMinFragmentDoc}
  ${UserMinFragmentDoc}
  ${ShareFragmentDoc}
  ${GroupMinFragmentDoc}
  ${SnapshotFragmentDoc}
  ${CredentialFragmentDoc}
`;
export const UpsertUserSharesDocument = gql`
  mutation UpsertUserShares($objects: [origin_user__share_insert_input!]!) {
    insert_origin_user__share(
      objects: $objects
      on_conflict: {
        constraint: user__share_share_id_user_id_key
        update_columns: [updated_at]
      }
    ) {
      affected_rows
    }
  }
`;
export const InsertShareDocument = gql`
  mutation InsertShare($share: origin_share_insert_input!) {
    insert_origin_share_one(
      object: $share
      on_conflict: { constraint: share_pkey, update_columns: [] }
    ) {
      ...Share
    }
  }
  ${ShareFragmentDoc}
  ${SourceMinFragmentDoc}
  ${UserMinFragmentDoc}
  ${GroupMinFragmentDoc}
  ${SnapshotFragmentDoc}
`;
export const UpdateShareDocument = gql`
  mutation UpdateShare(
    $id: uuid!
    $name: String
    $location: jsonb
    $transform_config: jsonb!
    $recipient_users: [origin_user__share_insert_input!]!
    $recipient_groups: [origin_group__share_insert_input!]!
    $recipient_user_id_whitelist: [uuid!]!
    $recipient_group_id_whitelist: [uuid!]!
  ) {
    update_origin_share_by_pk(
      pk_columns: { id: $id }
      _set: {
        name: $name
        location: $location
        transform_config: $transform_config
      }
    ) {
      ...Share
    }
    insert_user_recipients: insert_origin_user__share(
      objects: $recipient_users
      on_conflict: {
        constraint: user__share_share_id_user_id_key
        update_columns: [updated_at]
      }
    ) {
      affected_rows
    }
    insert_group_recipients: insert_origin_group__share(
      objects: $recipient_groups
      on_conflict: {
        constraint: group__share_group_id_share_id_key
        update_columns: [updated_at]
      }
    ) {
      affected_rows
    }
    delete_invalid_user_recipients: delete_origin_user__share(
      where: {
        share_id: { _eq: $id }
        user_id: { _nin: $recipient_user_id_whitelist }
      }
    ) {
      affected_rows
    }
    delete_invalid_group_recipients: delete_origin_group__share(
      where: {
        share_id: { _eq: $id }
        group_id: { _nin: $recipient_group_id_whitelist }
      }
    ) {
      affected_rows
    }
  }
  ${ShareFragmentDoc}
  ${SourceMinFragmentDoc}
  ${UserMinFragmentDoc}
  ${GroupMinFragmentDoc}
  ${SnapshotFragmentDoc}
`;
export const UpsertCredentialDocument = gql`
  mutation UpsertCredential($credential: origin_credential_insert_input!) {
    insert_origin_credential_one(
      object: $credential
      on_conflict: {
        constraint: credential_pkey
        update_columns: [name, description, resources, secrets]
      }
    ) {
      ...Credential
    }
  }
  ${CredentialFragmentDoc}
`;
export const DeleteCredentialDocument = gql`
  mutation DeleteCredential($id: uuid!) {
    delete_origin_credential_by_pk(id: $id) {
      id
    }
  }
`;
export const CreateSnapshotDocument = gql`
  mutation CreateSnapshot($snapshot: origin_snapshot_insert_input!) {
    insert_origin_snapshot_one(
      object: $snapshot
      on_conflict: { constraint: snapshot_pkey, update_columns: [] }
    ) {
      ...Snapshot
    }
  }
  ${SnapshotFragmentDoc}
`;
export const SetSnapshotStorageConnectionInfoDocument = gql`
  mutation SetSnapshotStorageConnectionInfo(
    $snapshotId: uuid!
    $storageConnectionInfo: jsonb!
  ) {
    update_origin_snapshot_by_pk(
      pk_columns: { id: $snapshotId }
      _set: { storage_connection_info: $storageConnectionInfo }
    ) {
      ...Snapshot
    }
  }
  ${SnapshotFragmentDoc}
`;
export const CreateGroupDocument = gql`
  mutation CreateGroup($name: String!, $description: String) {
    insert_origin_group_one(
      object: { name: $name, description: $description }
    ) {
      ...GroupMin
    }
  }
  ${GroupMinFragmentDoc}
`;
export const DeleteGroupDocument = gql`
  mutation DeleteGroup($id: uuid!) {
    delete_origin_group_by_pk(id: $id) {
      id
      name
    }
  }
`;
export const AddUserToGroupDocument = gql`
  mutation AddUserToGroup($userId: uuid!, $groupId: uuid!) {
    insert_origin_user__group_one(
      object: { user_id: $userId, group_id: $groupId }
      on_conflict: {
        constraint: user__group_user_id_group_id_key
        update_columns: []
      }
    ) {
      user_id
      group_id
    }
  }
`;
export const RemoveUserFromGroupDocument = gql`
  mutation RemoveUserFromGroup($userId: uuid!, $groupId: uuid!) {
    delete_origin_user__group(
      where: { user_id: { _eq: $userId }, group_id: { _eq: $groupId } }
    ) {
      affected_rows
    }
  }
`;
export const UpsertPolicyDocument = gql`
  mutation UpsertPolicy($policy: origin_policy_insert_input!) {
    insert_origin_policy_one(
      object: $policy
      on_conflict: { constraint: policy_pkey, update_columns: [] }
    ) {
      ...Policy
    }
  }
  ${PolicyFragmentDoc}
`;
export const UpdatePolicyDocument = gql`
  mutation UpdatePolicy($id: uuid!, $object: origin_policy_set_input!) {
    update_origin_policy_by_pk(pk_columns: { id: $id }, _set: $object) {
      ...Policy
    }
  }
  ${PolicyFragmentDoc}
`;
export const DeletePolicyDocument = gql`
  mutation DeletePolicy($id: uuid!) {
    delete_origin_policy_by_pk(id: $id) {
      id
      name
    }
  }
`;
export const GetUserDocument = gql`
  query GetUser($email: String!) {
    origin_user(where: { email: { _eq: $email } }) {
      ...User
    }
  }
  ${UserFragmentDoc}
  ${UserMinFragmentDoc}
  ${GroupMinFragmentDoc}
  ${OrganizationMinFragmentDoc}
  ${SourceMinFragmentDoc}
`;
export const GetUsersOnlyAssociatedWithOrganizationDocument = gql`
  query getUsersOnlyAssociatedWithOrganization(
    $organizationExternalAuthId: String!
  ) {
    origin_user(
      where: {
        _and: [
          {
            user__organizations: {
              organization: {
                external_auth_id: { _eq: $organizationExternalAuthId }
              }
            }
          }
          {
            user__organizations_aggregate: { count: { predicate: { _eq: 1 } } }
          }
        ]
      }
    ) {
      ...UserMin
    }
  }
  ${UserMinFragmentDoc}
`;
export const GetShareDocument = gql`
  query GetShare($id: uuid!) {
    origin_share_by_pk(id: $id) {
      ...Share
    }
  }
  ${ShareFragmentDoc}
  ${SourceMinFragmentDoc}
  ${UserMinFragmentDoc}
  ${GroupMinFragmentDoc}
  ${SnapshotFragmentDoc}
`;
export const GetSourceDocument = gql`
  query GetSource($id: uuid!) {
    origin_source_by_pk(id: $id) {
      ...Source
    }
  }
  ${SourceFragmentDoc}
  ${SourceMinFragmentDoc}
  ${UserMinFragmentDoc}
  ${ShareFragmentDoc}
  ${GroupMinFragmentDoc}
  ${SnapshotFragmentDoc}
  ${CredentialFragmentDoc}
`;
export const GetSourcesDocument = gql`
  query GetSources {
    origin_source {
      ...SourceMin
    }
  }
  ${SourceMinFragmentDoc}
  ${UserMinFragmentDoc}
`;
export const GetSharesForUserDocument = gql`
  query GetSharesForUser($userId: uuid!) {
    origin_share(
      where: {
        _or: [
          {
            group__shares: {
              group: { user__groups: { user_id: { _eq: $userId } } }
            }
          }
          { user__shares: { user_id: { _eq: $userId } } }
        ]
      }
    ) {
      ...Share
    }
  }
  ${ShareFragmentDoc}
  ${SourceMinFragmentDoc}
  ${UserMinFragmentDoc}
  ${GroupMinFragmentDoc}
  ${SnapshotFragmentDoc}
`;
export const GetUsersDocument = gql`
  query GetUsers {
    origin_user {
      ...UserMin
    }
  }
  ${UserMinFragmentDoc}
`;
export const GetUsersWithGroupsDocument = gql`
  query GetUsersWithGroups {
    origin_user {
      ...UserMin
      user__groups {
        group {
          ...GroupMin
        }
      }
    }
  }
  ${UserMinFragmentDoc}
  ${GroupMinFragmentDoc}
`;
export const GetGroupsDocument = gql`
  query GetGroups {
    origin_group {
      ...GroupMin
    }
  }
  ${GroupMinFragmentDoc}
`;
export const GetCredentialDocument = gql`
  query GetCredential($id: uuid!) {
    origin_credential_by_pk(id: $id) {
      ...Credential
    }
  }
  ${CredentialFragmentDoc}
`;
export const GetCredentialsDocument = gql`
  query GetCredentials {
    origin_credential {
      ...Credential
    }
  }
  ${CredentialFragmentDoc}
`;
export const GetSnapshotDocument = gql`
  query GetSnapshot($id: uuid!) {
    origin_snapshot_by_pk(id: $id) {
      ...Snapshot
      share {
        ...Share
      }
    }
  }
  ${SnapshotFragmentDoc}
  ${ShareFragmentDoc}
  ${SourceMinFragmentDoc}
  ${UserMinFragmentDoc}
  ${GroupMinFragmentDoc}
`;
export const GetPolicyDocument = gql`
  query GetPolicy($id: uuid!) {
    origin_policy_by_pk(id: $id) {
      ...Policy
    }
  }
  ${PolicyFragmentDoc}
`;
export const GetPoliciesDocument = gql`
  query GetPolicies {
    origin_policy {
      ...Policy
    }
  }
  ${PolicyFragmentDoc}
`;
export const GetPoliciesByIdsDocument = gql`
  query GetPoliciesByIds($ids: [uuid!]!) {
    origin_policy(where: { id: { _in: $ids } }) {
      ...Policy
    }
  }
  ${PolicyFragmentDoc}
`;
export const SourceSubscriptionDocument = gql`
  subscription SourceSubscription($sourceId: uuid!) {
    origin_source(where: { id: { _eq: $sourceId } }) {
      ...Source
    }
  }
  ${SourceFragmentDoc}
  ${SourceMinFragmentDoc}
  ${UserMinFragmentDoc}
  ${ShareFragmentDoc}
  ${GroupMinFragmentDoc}
  ${SnapshotFragmentDoc}
  ${CredentialFragmentDoc}
`;
export const ShareSubscriptionDocument = gql`
  subscription ShareSubscription($shareId: uuid!) {
    origin_share_by_pk(id: $shareId) {
      ...Share
    }
  }
  ${ShareFragmentDoc}
  ${SourceMinFragmentDoc}
  ${UserMinFragmentDoc}
  ${GroupMinFragmentDoc}
  ${SnapshotFragmentDoc}
`;
export const UserSubscriptionDocument = gql`
  subscription UserSubscription($email: String!) {
    origin_user(where: { email: { _eq: $email } }) {
      ...User
    }
  }
  ${UserFragmentDoc}
  ${UserMinFragmentDoc}
  ${GroupMinFragmentDoc}
  ${OrganizationMinFragmentDoc}
  ${SourceMinFragmentDoc}
`;
export const RoleSubscriptionDocument = gql`
  subscription RoleSubscription {
    origin_role {
      id
      name
    }
  }
`;
export const PolicySubscriptionDocument = gql`
  subscription PolicySubscription {
    origin_policy {
      ...Policy
    }
  }
  ${PolicyFragmentDoc}
`;
export type Requester<C = {}> = <R, V>(
  doc: DocumentNode,
  vars?: V,
  options?: C,
) => Promise<R> | AsyncIterable<R>;
export function getSdk<C>(requester: Requester<C>) {
  return {
    UpsertUser(
      variables: UpsertUserMutationVariables,
      options?: C,
    ): Promise<UpsertUserMutationResult> {
      return requester<UpsertUserMutationResult, UpsertUserMutationVariables>(
        UpsertUserDocument,
        variables,
        options,
      ) as Promise<UpsertUserMutationResult>;
    },
    UpsertUserWithOrganization(
      variables: UpsertUserWithOrganizationMutationVariables,
      options?: C,
    ): Promise<UpsertUserWithOrganizationMutationResult> {
      return requester<
        UpsertUserWithOrganizationMutationResult,
        UpsertUserWithOrganizationMutationVariables
      >(
        UpsertUserWithOrganizationDocument,
        variables,
        options,
      ) as Promise<UpsertUserWithOrganizationMutationResult>;
    },
    UnlinkUserFromOrganizationWithAuthId(
      variables: UnlinkUserFromOrganizationWithAuthIdMutationVariables,
      options?: C,
    ): Promise<UnlinkUserFromOrganizationWithAuthIdMutationResult> {
      return requester<
        UnlinkUserFromOrganizationWithAuthIdMutationResult,
        UnlinkUserFromOrganizationWithAuthIdMutationVariables
      >(
        UnlinkUserFromOrganizationWithAuthIdDocument,
        variables,
        options,
      ) as Promise<UnlinkUserFromOrganizationWithAuthIdMutationResult>;
    },
    DeleteUsers(
      variables: DeleteUsersMutationVariables,
      options?: C,
    ): Promise<DeleteUsersMutationResult> {
      return requester<DeleteUsersMutationResult, DeleteUsersMutationVariables>(
        DeleteUsersDocument,
        variables,
        options,
      ) as Promise<DeleteUsersMutationResult>;
    },
    UpsertOrganization(
      variables: UpsertOrganizationMutationVariables,
      options?: C,
    ): Promise<UpsertOrganizationMutationResult> {
      return requester<
        UpsertOrganizationMutationResult,
        UpsertOrganizationMutationVariables
      >(
        UpsertOrganizationDocument,
        variables,
        options,
      ) as Promise<UpsertOrganizationMutationResult>;
    },
    DeleteOrganizationWithAuthId(
      variables: DeleteOrganizationWithAuthIdMutationVariables,
      options?: C,
    ): Promise<DeleteOrganizationWithAuthIdMutationResult> {
      return requester<
        DeleteOrganizationWithAuthIdMutationResult,
        DeleteOrganizationWithAuthIdMutationVariables
      >(
        DeleteOrganizationWithAuthIdDocument,
        variables,
        options,
      ) as Promise<DeleteOrganizationWithAuthIdMutationResult>;
    },
    DeleteSource(
      variables: DeleteSourceMutationVariables,
      options?: C,
    ): Promise<DeleteSourceMutationResult> {
      return requester<
        DeleteSourceMutationResult,
        DeleteSourceMutationVariables
      >(
        DeleteSourceDocument,
        variables,
        options,
      ) as Promise<DeleteSourceMutationResult>;
    },
    UpsertSource(
      variables: UpsertSourceMutationVariables,
      options?: C,
    ): Promise<UpsertSourceMutationResult> {
      return requester<
        UpsertSourceMutationResult,
        UpsertSourceMutationVariables
      >(
        UpsertSourceDocument,
        variables,
        options,
      ) as Promise<UpsertSourceMutationResult>;
    },
    UpsertUserShares(
      variables: UpsertUserSharesMutationVariables,
      options?: C,
    ): Promise<UpsertUserSharesMutationResult> {
      return requester<
        UpsertUserSharesMutationResult,
        UpsertUserSharesMutationVariables
      >(
        UpsertUserSharesDocument,
        variables,
        options,
      ) as Promise<UpsertUserSharesMutationResult>;
    },
    InsertShare(
      variables: InsertShareMutationVariables,
      options?: C,
    ): Promise<InsertShareMutationResult> {
      return requester<InsertShareMutationResult, InsertShareMutationVariables>(
        InsertShareDocument,
        variables,
        options,
      ) as Promise<InsertShareMutationResult>;
    },
    UpdateShare(
      variables: UpdateShareMutationVariables,
      options?: C,
    ): Promise<UpdateShareMutationResult> {
      return requester<UpdateShareMutationResult, UpdateShareMutationVariables>(
        UpdateShareDocument,
        variables,
        options,
      ) as Promise<UpdateShareMutationResult>;
    },
    UpsertCredential(
      variables: UpsertCredentialMutationVariables,
      options?: C,
    ): Promise<UpsertCredentialMutationResult> {
      return requester<
        UpsertCredentialMutationResult,
        UpsertCredentialMutationVariables
      >(
        UpsertCredentialDocument,
        variables,
        options,
      ) as Promise<UpsertCredentialMutationResult>;
    },
    DeleteCredential(
      variables: DeleteCredentialMutationVariables,
      options?: C,
    ): Promise<DeleteCredentialMutationResult> {
      return requester<
        DeleteCredentialMutationResult,
        DeleteCredentialMutationVariables
      >(
        DeleteCredentialDocument,
        variables,
        options,
      ) as Promise<DeleteCredentialMutationResult>;
    },
    CreateSnapshot(
      variables: CreateSnapshotMutationVariables,
      options?: C,
    ): Promise<CreateSnapshotMutationResult> {
      return requester<
        CreateSnapshotMutationResult,
        CreateSnapshotMutationVariables
      >(
        CreateSnapshotDocument,
        variables,
        options,
      ) as Promise<CreateSnapshotMutationResult>;
    },
    SetSnapshotStorageConnectionInfo(
      variables: SetSnapshotStorageConnectionInfoMutationVariables,
      options?: C,
    ): Promise<SetSnapshotStorageConnectionInfoMutationResult> {
      return requester<
        SetSnapshotStorageConnectionInfoMutationResult,
        SetSnapshotStorageConnectionInfoMutationVariables
      >(
        SetSnapshotStorageConnectionInfoDocument,
        variables,
        options,
      ) as Promise<SetSnapshotStorageConnectionInfoMutationResult>;
    },
    CreateGroup(
      variables: CreateGroupMutationVariables,
      options?: C,
    ): Promise<CreateGroupMutationResult> {
      return requester<CreateGroupMutationResult, CreateGroupMutationVariables>(
        CreateGroupDocument,
        variables,
        options,
      ) as Promise<CreateGroupMutationResult>;
    },
    DeleteGroup(
      variables: DeleteGroupMutationVariables,
      options?: C,
    ): Promise<DeleteGroupMutationResult> {
      return requester<DeleteGroupMutationResult, DeleteGroupMutationVariables>(
        DeleteGroupDocument,
        variables,
        options,
      ) as Promise<DeleteGroupMutationResult>;
    },
    AddUserToGroup(
      variables: AddUserToGroupMutationVariables,
      options?: C,
    ): Promise<AddUserToGroupMutationResult> {
      return requester<
        AddUserToGroupMutationResult,
        AddUserToGroupMutationVariables
      >(
        AddUserToGroupDocument,
        variables,
        options,
      ) as Promise<AddUserToGroupMutationResult>;
    },
    RemoveUserFromGroup(
      variables: RemoveUserFromGroupMutationVariables,
      options?: C,
    ): Promise<RemoveUserFromGroupMutationResult> {
      return requester<
        RemoveUserFromGroupMutationResult,
        RemoveUserFromGroupMutationVariables
      >(
        RemoveUserFromGroupDocument,
        variables,
        options,
      ) as Promise<RemoveUserFromGroupMutationResult>;
    },
    UpsertPolicy(
      variables: UpsertPolicyMutationVariables,
      options?: C,
    ): Promise<UpsertPolicyMutationResult> {
      return requester<
        UpsertPolicyMutationResult,
        UpsertPolicyMutationVariables
      >(
        UpsertPolicyDocument,
        variables,
        options,
      ) as Promise<UpsertPolicyMutationResult>;
    },
    UpdatePolicy(
      variables: UpdatePolicyMutationVariables,
      options?: C,
    ): Promise<UpdatePolicyMutationResult> {
      return requester<
        UpdatePolicyMutationResult,
        UpdatePolicyMutationVariables
      >(
        UpdatePolicyDocument,
        variables,
        options,
      ) as Promise<UpdatePolicyMutationResult>;
    },
    DeletePolicy(
      variables: DeletePolicyMutationVariables,
      options?: C,
    ): Promise<DeletePolicyMutationResult> {
      return requester<
        DeletePolicyMutationResult,
        DeletePolicyMutationVariables
      >(
        DeletePolicyDocument,
        variables,
        options,
      ) as Promise<DeletePolicyMutationResult>;
    },
    GetUser(
      variables: GetUserQueryVariables,
      options?: C,
    ): Promise<GetUserQueryResult> {
      return requester<GetUserQueryResult, GetUserQueryVariables>(
        GetUserDocument,
        variables,
        options,
      ) as Promise<GetUserQueryResult>;
    },
    getUsersOnlyAssociatedWithOrganization(
      variables: GetUsersOnlyAssociatedWithOrganizationQueryVariables,
      options?: C,
    ): Promise<GetUsersOnlyAssociatedWithOrganizationQueryResult> {
      return requester<
        GetUsersOnlyAssociatedWithOrganizationQueryResult,
        GetUsersOnlyAssociatedWithOrganizationQueryVariables
      >(
        GetUsersOnlyAssociatedWithOrganizationDocument,
        variables,
        options,
      ) as Promise<GetUsersOnlyAssociatedWithOrganizationQueryResult>;
    },
    GetShare(
      variables: GetShareQueryVariables,
      options?: C,
    ): Promise<GetShareQueryResult> {
      return requester<GetShareQueryResult, GetShareQueryVariables>(
        GetShareDocument,
        variables,
        options,
      ) as Promise<GetShareQueryResult>;
    },
    GetSource(
      variables: GetSourceQueryVariables,
      options?: C,
    ): Promise<GetSourceQueryResult> {
      return requester<GetSourceQueryResult, GetSourceQueryVariables>(
        GetSourceDocument,
        variables,
        options,
      ) as Promise<GetSourceQueryResult>;
    },
    GetSources(
      variables?: GetSourcesQueryVariables,
      options?: C,
    ): Promise<GetSourcesQueryResult> {
      return requester<GetSourcesQueryResult, GetSourcesQueryVariables>(
        GetSourcesDocument,
        variables,
        options,
      ) as Promise<GetSourcesQueryResult>;
    },
    GetSharesForUser(
      variables: GetSharesForUserQueryVariables,
      options?: C,
    ): Promise<GetSharesForUserQueryResult> {
      return requester<
        GetSharesForUserQueryResult,
        GetSharesForUserQueryVariables
      >(
        GetSharesForUserDocument,
        variables,
        options,
      ) as Promise<GetSharesForUserQueryResult>;
    },
    GetUsers(
      variables?: GetUsersQueryVariables,
      options?: C,
    ): Promise<GetUsersQueryResult> {
      return requester<GetUsersQueryResult, GetUsersQueryVariables>(
        GetUsersDocument,
        variables,
        options,
      ) as Promise<GetUsersQueryResult>;
    },
    GetUsersWithGroups(
      variables?: GetUsersWithGroupsQueryVariables,
      options?: C,
    ): Promise<GetUsersWithGroupsQueryResult> {
      return requester<
        GetUsersWithGroupsQueryResult,
        GetUsersWithGroupsQueryVariables
      >(
        GetUsersWithGroupsDocument,
        variables,
        options,
      ) as Promise<GetUsersWithGroupsQueryResult>;
    },
    GetGroups(
      variables?: GetGroupsQueryVariables,
      options?: C,
    ): Promise<GetGroupsQueryResult> {
      return requester<GetGroupsQueryResult, GetGroupsQueryVariables>(
        GetGroupsDocument,
        variables,
        options,
      ) as Promise<GetGroupsQueryResult>;
    },
    GetCredential(
      variables: GetCredentialQueryVariables,
      options?: C,
    ): Promise<GetCredentialQueryResult> {
      return requester<GetCredentialQueryResult, GetCredentialQueryVariables>(
        GetCredentialDocument,
        variables,
        options,
      ) as Promise<GetCredentialQueryResult>;
    },
    GetCredentials(
      variables?: GetCredentialsQueryVariables,
      options?: C,
    ): Promise<GetCredentialsQueryResult> {
      return requester<GetCredentialsQueryResult, GetCredentialsQueryVariables>(
        GetCredentialsDocument,
        variables,
        options,
      ) as Promise<GetCredentialsQueryResult>;
    },
    GetSnapshot(
      variables: GetSnapshotQueryVariables,
      options?: C,
    ): Promise<GetSnapshotQueryResult> {
      return requester<GetSnapshotQueryResult, GetSnapshotQueryVariables>(
        GetSnapshotDocument,
        variables,
        options,
      ) as Promise<GetSnapshotQueryResult>;
    },
    GetPolicy(
      variables: GetPolicyQueryVariables,
      options?: C,
    ): Promise<GetPolicyQueryResult> {
      return requester<GetPolicyQueryResult, GetPolicyQueryVariables>(
        GetPolicyDocument,
        variables,
        options,
      ) as Promise<GetPolicyQueryResult>;
    },
    GetPolicies(
      variables?: GetPoliciesQueryVariables,
      options?: C,
    ): Promise<GetPoliciesQueryResult> {
      return requester<GetPoliciesQueryResult, GetPoliciesQueryVariables>(
        GetPoliciesDocument,
        variables,
        options,
      ) as Promise<GetPoliciesQueryResult>;
    },
    GetPoliciesByIds(
      variables: GetPoliciesByIdsQueryVariables,
      options?: C,
    ): Promise<GetPoliciesByIdsQueryResult> {
      return requester<
        GetPoliciesByIdsQueryResult,
        GetPoliciesByIdsQueryVariables
      >(
        GetPoliciesByIdsDocument,
        variables,
        options,
      ) as Promise<GetPoliciesByIdsQueryResult>;
    },
    SourceSubscription(
      variables: SourceSubscriptionSubscriptionVariables,
      options?: C,
    ): AsyncIterable<SourceSubscriptionSubscriptionResult> {
      return requester<
        SourceSubscriptionSubscriptionResult,
        SourceSubscriptionSubscriptionVariables
      >(
        SourceSubscriptionDocument,
        variables,
        options,
      ) as AsyncIterable<SourceSubscriptionSubscriptionResult>;
    },
    ShareSubscription(
      variables: ShareSubscriptionSubscriptionVariables,
      options?: C,
    ): AsyncIterable<ShareSubscriptionSubscriptionResult> {
      return requester<
        ShareSubscriptionSubscriptionResult,
        ShareSubscriptionSubscriptionVariables
      >(
        ShareSubscriptionDocument,
        variables,
        options,
      ) as AsyncIterable<ShareSubscriptionSubscriptionResult>;
    },
    UserSubscription(
      variables: UserSubscriptionSubscriptionVariables,
      options?: C,
    ): AsyncIterable<UserSubscriptionSubscriptionResult> {
      return requester<
        UserSubscriptionSubscriptionResult,
        UserSubscriptionSubscriptionVariables
      >(
        UserSubscriptionDocument,
        variables,
        options,
      ) as AsyncIterable<UserSubscriptionSubscriptionResult>;
    },
    RoleSubscription(
      variables?: RoleSubscriptionSubscriptionVariables,
      options?: C,
    ): AsyncIterable<RoleSubscriptionSubscriptionResult> {
      return requester<
        RoleSubscriptionSubscriptionResult,
        RoleSubscriptionSubscriptionVariables
      >(
        RoleSubscriptionDocument,
        variables,
        options,
      ) as AsyncIterable<RoleSubscriptionSubscriptionResult>;
    },
    PolicySubscription(
      variables?: PolicySubscriptionSubscriptionVariables,
      options?: C,
    ): AsyncIterable<PolicySubscriptionSubscriptionResult> {
      return requester<
        PolicySubscriptionSubscriptionResult,
        PolicySubscriptionSubscriptionVariables
      >(
        PolicySubscriptionDocument,
        variables,
        options,
      ) as AsyncIterable<PolicySubscriptionSubscriptionResult>;
    },
  };
}
export type Sdk = ReturnType<typeof getSdk>;

export const OriginGraphqlSubscriptionDocumentLookup = {
  SourceSubscription: SourceSubscriptionDocument,
  ShareSubscription: ShareSubscriptionDocument,
  UserSubscription: UserSubscriptionDocument,
  RoleSubscription: RoleSubscriptionDocument,
  PolicySubscription: PolicySubscriptionDocument,
} as const;

export type OriginGraphqlSdkMethodName = keyof Sdk;

export type OriginGraphqlSdkMethodParams<M extends OriginGraphqlSdkMethodName> =
  Parameters<Sdk[M]>[0];

export type OriginGraphqlSdkMethodResult<M extends OriginGraphqlSdkMethodName> =
  Awaited<ReturnType<Sdk[M]>>;

export type OriginGraphqlSubscriptionMethodName =
  keyof typeof OriginGraphqlSubscriptionDocumentLookup;

export type OriginGraphqlSubscriptionDocument =
  (typeof OriginGraphqlSubscriptionDocumentLookup)[OriginGraphqlSubscriptionMethodName];

// Utility to extract the inner type of AsyncIterable<T>
type UnwrapAsyncIterable<T> = T extends AsyncIterable<infer U> ? U : T;

// Maps a subscription method to its input param type
export type OriginGraphqlSubscriptionMethodParams<
  M extends OriginGraphqlSubscriptionMethodName,
> = Parameters<Sdk[M]>[0];

// Maps a subscription method to its unwrapped result type
export type OriginGraphqlSubscriptionMethodResult<
  M extends OriginGraphqlSubscriptionMethodName,
> = UnwrapAsyncIterable<ReturnType<Sdk[M]>>;

// Type-safe generic fetcher usable with SWR, React Query, etc.
export const getSwrFetcher = <
  M extends OriginGraphqlSdkMethodName,
  P extends OriginGraphqlSdkMethodParams<M>,
  R extends OriginGraphqlSdkMethodResult<M>,
>(
  sdk: Sdk,
  method: M,
  params: P,
): Promise<R> => {
  return (sdk[method] as (p: P) => Promise<R>)(params);
};
