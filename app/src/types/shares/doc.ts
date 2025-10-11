'use client';

import { makeAutoObservable } from 'mobx';
import pdfToText from 'react-pdftotext';
import { toast } from 'react-toastify';

import {
  JsonValue,
  ShareFragment,
  SourceFragment,
  isJsonObject,
  isJsonValue,
} from '@/lib/graphql/sdk';
import debounce from '@/lib/utils/debounce';
import { SourceType } from '@/types';
import { DocRule } from '@/types/rules/doc';
import { isDocRuleDto } from '@/types/rules/generated-typeguards';

import { makePreview } from '.';

export type DocPreviewValidSourceType =
  | SourceType.DOCX
  | SourceType.PDF
  | SourceType.PPTX;

export class DocShare {
  // Renderable version of the preview data
  previewData: Blob | undefined = undefined;
  previewFileUrl: string | undefined = undefined;
  // Unredacted and stringified version of the preview data
  dataForSensitiveAnalysis: string | undefined = undefined;
  shareFragment: ShareFragment | undefined;
  sourceFragment: SourceFragment;
  sourceType: DocPreviewValidSourceType;
  private _rules: DocRule[] = [];
  previewPage: number = 1;
  pageCount: number = 0;
  private outstandingPreviewRequest: number | undefined = undefined;

  constructor({
    sourceType,
    shareFragment,
    sourceFragment,
    defaultTransformConfigOverride,
  }: {
    sourceType: DocPreviewValidSourceType;
    sourceFragment: SourceFragment;
    shareFragment?: ShareFragment;
    defaultTransformConfigOverride?: JsonValue;
  }) {
    makeAutoObservable(this);
    this.sourceType = sourceType;
    this.shareFragment = shareFragment;
    this.sourceFragment = sourceFragment;
    const transformConfig =
      defaultTransformConfigOverride || shareFragment?.transform_config;

    this._rules = (Array.isArray(transformConfig) ? transformConfig : []).map(
      (r, i) => {
        if (!isDocRuleDto(r)) {
          throw new Error('Invalid rule DTO. Expected DocRuleDto.');
        }
        return new DocRule(this, r);
      },
    );
    this.initialize();
  }

  private initialize = async () => {
    await this.upsertAndExecutePreview();
  };

  get isLoadingPreview() {
    return !!this.outstandingPreviewRequest;
  }

  get totalPages() {
    return isJsonObject(this.sourceFragment.storage_connection_info) &&
      typeof this.sourceFragment.storage_connection_info.totalPages === 'number'
      ? this.sourceFragment.storage_connection_info.totalPages
      : undefined;
  }

  loadPreviousPreviewPage = () => {
    this.setPreviewPage(Math.max(1, this.previewPage - 1));
  };

  loadNextPreviewPage = () => {
    this.setPreviewPage(this.previewPage + 1);
  };

  setPreviewPage = (newPageNumber: number) => {
    this.previewPage = newPageNumber;
    this.upsertAndExecutePreview();
  };

  get rules() {
    return this._rules;
  }

  // needs to be an arrow function for "this" binding to work properly
  setRules = (rules: DocRule[]) => {
    this._rules = rules;
    this.debouncedExecutePreview();
  };

  addRule = (rule?: DocRule) => {
    this.setRules([...this.rules, rule || new DocRule(this)]);
  };

  deleteRule = (deleteId: string) => {
    this.setRules(this.rules.filter((r) => r.id !== deleteId));
  };

  private upsertAndExecutePreview = async () => {
    // track the most recent request so we can ignore stale responses
    const now = Date.now();
    this.outstandingPreviewRequest = now;

    const response = await makePreview({
      sourceFragment: this.sourceFragment,
      transformConfig: this.serializedRules,
      page: this.previewPage,
    });

    // // Bad response handling
    if (!response.ok) return toast.error(await response.json());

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

    const blob = await fetch(this.previewFileUrl).then((res) => res.blob());
    this.previewData = blob;
    this.dataForSensitiveAnalysis = await pdfToText(blob);

    // // just fall on the floor if we've made another request since this one
    if (this.outstandingPreviewRequest !== now) return;
    this.outstandingPreviewRequest = undefined;
  };

  debouncedExecutePreview = debounce(this.upsertAndExecutePreview, 1000);

  get serializedRules(): JsonValue[] {
    return this._rules
      .map((r) => {
        const strippedDto = JSON.parse(JSON.stringify(r.dto));
        return isJsonValue(strippedDto) ? strippedDto : null;
      })
      .filter(Boolean);
  }
}
