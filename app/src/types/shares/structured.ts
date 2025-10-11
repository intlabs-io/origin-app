'use client';

import { makeAutoObservable } from 'mobx';
import { toast } from 'react-toastify';

import {
  JsonObject,
  JsonValue,
  ShareFragment,
  SourceFragment,
  isJsonObject,
  isJsonValue,
} from '@/lib/graphql/sdk';
import debounce from '@/lib/utils/debounce';
import { SourceType, isStringArray } from '@/types';
import { isStructuredRuleDto } from '@/types/rules/generated-typeguards';
import { StructuredRule } from '@/types/rules/structured';

import { TransformError, makePreview } from '.';

export interface PreviewAttributes {
  paths: string[];
}

export interface StructuredPreviewResponse {
  previewContent: string;
  attributes: PreviewAttributes;
}

export type LazyLagoonPreviewValidSourceType =
  | SourceType.CSV
  | SourceType.JSON
  | SourceType.JSONL
  | SourceType.SQL;

export class StructuredShare {
  fields: string[] = [];
  shareFragment: ShareFragment | undefined;
  sourceType: LazyLagoonPreviewValidSourceType;
  previewId: string | undefined;
  // Unredacted and stringified version of the preview data
  dataForSensitiveAnalysis: string | undefined;
  // Renderable version of the preview data
  previewData: JsonValue | undefined = undefined;
  previewFileUrl: string | undefined = undefined;
  transformError: TransformError | undefined = undefined;
  sourceFragment: SourceFragment;
  isLoadingPreview: boolean = false;
  private _rules: StructuredRule[] = [];
  private mostRecentExecuteRequest: number = 0;

  constructor({
    sourceType,
    shareFragment,
    defaultTransformConfigOverride,
    sourceFragment,
  }: {
    sourceType: LazyLagoonPreviewValidSourceType;
    shareFragment: ShareFragment | undefined;
    defaultTransformConfigOverride?: JsonValue;
    sourceFragment: SourceFragment;
  }) {
    makeAutoObservable(this);
    this.sourceType = sourceType;
    this.shareFragment = shareFragment;
    this.sourceFragment = sourceFragment;

    if (
      isJsonObject(sourceFragment.storage_connection_info) &&
      isJsonObject(sourceFragment.storage_connection_info.attributes)
    ) {
      this.setAttributes(sourceFragment.storage_connection_info.attributes);
    }

    const transformConfig =
      defaultTransformConfigOverride || shareFragment?.transform_config;

    this._rules = (Array.isArray(transformConfig) ? transformConfig : []).map(
      (r) => {
        if (!isStructuredRuleDto(r)) {
          throw new Error('Invalid rule DTO. Expected StructuredRuleDto.');
        }
        return new StructuredRule(this, r);
      },
    );
    this.initialize();
  }

  private initialize = async () => {
    await this.upsertAndExecutePreview();
  };

  // this type of preview store uses transformConfig.rules,
  // instead of the built-in rules array, but we still keep _rules up to date.
  get rules() {
    return this._rules;
  }

  addRule = (rule?: StructuredRule) => {
    this.setRules([...this.rules, rule || new StructuredRule(this)]);
  };

  deleteRule = (id: string) => {
    this.setRules([...this.rules].filter((r) => r.id !== id));
  };

  setRules = (rules: StructuredRule[]) => {
    this._rules = rules; // use _rules because TransformConfig is not observable
    this.debouncedExecutePreview();
  };

  setAttributes(attributes: JsonObject) {
    if (isStringArray(attributes.paths)) {
      this.fields = attributes.paths;
    }
  }

  /* we need to use an arrow function here to bind the
   * context correctly with the debounce, as a result this is the
   * highest scope allowed despite what eslint thinks */
  debouncedExecutePreview = debounce(
    // eslint-disable-next-line unicorn/consistent-function-scoping
    () => this.upsertAndExecutePreview(),
    1000,
  );

  private upsertAndExecutePreview = async () => {
    this.isLoadingPreview = true;
    // track the most recent request so we can ignore stale responses
    const now = Date.now();
    this.mostRecentExecuteRequest = now;

    const response = await makePreview({
      sourceFragment: this.sourceFragment,
      transformConfig: this.serializedRules,
    });
    if (!response.ok)
      return toast.error(`getPreview failed: ${await response.text()}`);
    const responseJson = await response.json();
    const s3Key =
      isJsonObject(responseJson) &&
      typeof responseJson.key === 'string' &&
      responseJson.key;

    if (!s3Key) {
      return toast.error('No s3 key returned in getPreview response.');
    }

    // try to delete old preview to control bloat
    if (this.previewFileUrl) {
      const oldPreviewFileUrl = this.previewFileUrl.toString();
      const asyncDelete = async () => {
        const deleteResponse = await fetch(oldPreviewFileUrl, {
          method: 'DELETE',
        });

        if (!deleteResponse.ok) {
          toast.error(
            'Previous preview was not automatically deleted. It will still expire normally.',
          );
        }
      };
      void asyncDelete();
    }
    this.previewFileUrl = `/api/s3?key=${s3Key}`;

    const fetchPreviewResponse = await fetch(this.previewFileUrl);
    if (!fetchPreviewResponse.ok) return toast.error('Error fetching preview.');
    if (this.mostRecentExecuteRequest !== now) return;

    if (this.sourceFragment.type === SourceType.CSV) {
      this.previewData = await fetchPreviewResponse.text();
    } else if (this.sourceFragment.type === SourceType.JSONL) {
      this.previewData = (await fetchPreviewResponse.text())
        .split('\n')
        .map((line) => JSON.parse(line));
    } else {
      // JSON
      const json = await fetchPreviewResponse.json();
      if (!isJsonValue(json)) {
        return toast.error('Preview response was not json.');
      }
      this.previewData = json;

      if (!this.dataForSensitiveAnalysis)
        this.dataForSensitiveAnalysis = JSON.stringify(json);
    }

    this.transformError = undefined;
    this.isLoadingPreview = false;
  };

  get serializedRules(): JsonValue[] {
    return this._rules
      .map((r) => {
        const strippedDto = JSON.parse(JSON.stringify(r.dto));
        return isJsonValue(strippedDto) ? strippedDto : null;
      })
      .filter(Boolean);
  }
}
