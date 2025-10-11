import { makeAutoObservable } from 'mobx';
import { v4 as randomUUID } from 'uuid';

import { DocShare } from '../shares/doc';

// Docs
export enum DocRuleActionType {
  EXCLUDE = 'EXCLUDE',
  REDACT = 'REDACT',
}

export enum DocRuleActionTarget {
  PARAGRAPHS = 'PARAGRAPHS',
  PAGES = 'PAGES',
  WORDS = 'WORDS',
}

export type DocRuleDto = {
  id?: string;
  action: DocRuleActionType;
  target: DocRuleActionTarget;
  text: string;
  pages: number[] | null;
};

const DEFAULTS_DOC_RULE = {
  action: DocRuleActionType.REDACT,
  target: DocRuleActionTarget.WORDS,
  text: '',
  pages: null,
};

export class DocRule {
  share: DocShare;
  id: string = randomUUID();
  action: DocRuleActionType = DEFAULTS_DOC_RULE.action;
  target: DocRuleActionTarget = DEFAULTS_DOC_RULE.target;
  text: string = DEFAULTS_DOC_RULE.text;
  pages: string | null = DEFAULTS_DOC_RULE.pages; // this is the input string, not the parsed array

  constructor(share: DocShare, dto?: DocRuleDto) {
    this.share = share;
    if (dto) this.setValuesFromDto(dto);
    makeAutoObservable(this);
  }

  private setValuesFromDto(dto: DocRuleDto) {
    this.action = dto.action;
    this.target = dto.target;
    this.text = dto.text;
    this.pages = dto.pages ? formatPagesToString(dto.pages) : null;
  }

  get dto() {
    const pages = parsePageInput(this.pages) || [];
    return {
      id: this.id,
      action: this.action,
      target: this.target,
      text: this.text,
      pages,
    };
  }

  setAction(action: DocRuleActionType) {
    this.action = action;
    this.share.debouncedExecutePreview();
  }

  setText(text: string) {
    this.text = text;
    this.share.debouncedExecutePreview();
  }

  setTarget(target: DocRuleActionTarget) {
    this.target = target;
    this.share.debouncedExecutePreview();
  }

  setPages(pages: string | null) {
    this.pages = pages;
    this.share.debouncedExecutePreview();
  }

  equals(that: DocRule): boolean {
    return (
      this.action === that.action &&
      this.target === that.target &&
      this.text === that.text
    );
  }

  delete() {
    this.share.deleteRule(this.id);
    this.share.debouncedExecutePreview();
  }
}

// Convert pages array from an input string
const parsePageInput = (input: string | null): number[] | null => {
  if (!input) return null;
  const pages: number[] = [];
  const parts = input.split(',').map((part) => part.trim());

  for (const part of parts) {
    // detect page range
    if (part.includes('-')) {
      // extract start and end of range
      const [start, end] = part.split('-').map(Number);

      // loop between start and end, tracking pages in range
      if (start <= end) {
        for (let i = start; i <= end; i++) {
          pages.push(i);
        }
      }
    } else {
      // extract single page, confirm it's a number first
      const page = Number(part);
      if (!isNaN(page)) {
        pages.push(page);
      }
    }
  }

  // deduplicate and sort
  return [...new Set(pages)].sort((a, b) => a - b);
};

// convert pages array to a readable input string, automatically grouping
const formatPagesToString = (pages: number[]): string => {
  if (pages.length === 0) return '';
  const ranges: string[] = [];
  let start = pages[0];
  let prev = pages[0];

  // Iterate over the pages array, including one extra iteration to handle the final range
  for (let i = 1; i <= pages.length; i++) {
    // Check if the current page continues a consecutive sequence
    if (i < pages.length && pages[i] === prev + 1) {
      // Update the previous page to the current page
      prev = pages[i];
    } else {
      // If the sequence ends, check if it's a range with 3 or more pages
      if (prev - start >= 2) {
        // Add the range in "start-end" format
        ranges.push(`${start}-${prev}`);
      } else {
        // If the sequence is less than 3 pages, add each page individually
        for (let j = start; j <= prev; j++) {
          ranges.push(j.toString());
        }
      }
      // Update the start and previous page to the next page in the array
      start = pages[i];
      prev = pages[i];
    }
  }

  // Join all ranges and single pages with commas to form the final string
  return ranges.join(', ');
};
