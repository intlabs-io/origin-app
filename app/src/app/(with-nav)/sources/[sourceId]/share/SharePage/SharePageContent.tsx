import { useMemo, useState } from 'react';

import Spreadsheet from '@/components/SensitiveAnalysisModal/Spreadsheet';
import Structured from '@/components/SensitiveAnalysisModal/Structured';
import Unstructured from '@/components/SensitiveAnalysisModal/Unstructured';
import { OriginButton } from '@/components/atoms/OriginButton';
import OriginPanel from '@/components/atoms/OriginPanel';
import { ShareFragment, SourceFragment } from '@/lib/graphql/sdk';
import { SourceType } from '@/types';
import { DocShare } from '@/types/shares/doc';
import { StructuredShare } from '@/types/shares/structured';
import { XlsxShare } from '@/types/shares/xlsx';

import { CsvPreview } from './CsvPreview';
import DocPreview from './DocPreview/DocPreview';
import { DocPreviewControls } from './DocPreview/DocPreviewControls';
import ImportSettingsModal from './ImportSettingsModal';
import { JsonPreview } from './JsonPreview';
import ShareModal from './ShareModal/ShareModal';
import DocRules from './TransformerSettings/DocRules';
import { LazyLagoonRules } from './TransformerSettings/LazyLagoonRules';
import { XlsxRules } from './TransformerSettings/XlsxRules';
import XlsxPreview from './XlsxPreview';

export interface ISharePageContent {
  share: DocShare | StructuredShare | XlsxShare;
  previewContent: React.ReactNode;
  rulesContent: React.ReactNode;
  sensitiveAnalysisContent: React.ReactNode;
  topRightControls?: React.ReactNode;
}

const getContentForShare = ({
  shareFragment,
  prefillOverrideShare,
  sourceFragment,
}: {
  sourceFragment: SourceFragment;
  shareFragment?: ShareFragment;
  prefillOverrideShare?: ShareFragment;
}): ISharePageContent => {
  const sourceType = sourceFragment.type;
  if (
    sourceType === SourceType.PDF ||
    sourceType === SourceType.DOCX ||
    sourceType === SourceType.PPTX
  ) {
    const share = new DocShare({
      sourceType,
      sourceFragment,
      shareFragment,
      defaultTransformConfigOverride: prefillOverrideShare?.transform_config,
    });

    return {
      share,
      previewContent: <DocPreview share={share} />,
      rulesContent: <DocRules share={share} />,
      sensitiveAnalysisContent: <Unstructured share={share} />,
      topRightControls: <DocPreviewControls share={share} />,
    };
  }
  if (sourceType === SourceType.XLSX) {
    const share = new XlsxShare({
      sourceFragment,
      shareFragment,
      defaultTransformConfigOverride: prefillOverrideShare?.transform_config,
    });
    return {
      share,
      // previewContent: <XlsxPreview share={share} />,
      previewContent: <XlsxPreview share={share} />,
      rulesContent: <XlsxRules share={share} />,
      sensitiveAnalysisContent: <Spreadsheet share={share} />,
    };
  }
  if (
    sourceType === SourceType.CSV ||
    sourceType === SourceType.JSON ||
    sourceType === SourceType.JSONL ||
    sourceType === SourceType.SQL
  ) {
    const share = new StructuredShare({
      sourceFragment,
      sourceType,
      shareFragment,
      defaultTransformConfigOverride: prefillOverrideShare?.transform_config,
    });

    return {
      share,
      previewContent:
        sourceType === SourceType.CSV ? (
          <CsvPreview share={share} />
        ) : (
          <JsonPreview share={share} />
        ),
      rulesContent: <LazyLagoonRules share={share} />,
      sensitiveAnalysisContent: <Structured share={share} />,
    };
  }
  // shouldn't be possible
  throw new Error('Trying to get content for unsupported data type');
};

export default function SharePageContent({
  children,
  prefillOverrideShare,
  shareFragment,
  sourceFragment,
}: {
  sourceFragment: SourceFragment;
  shareFragment?: ShareFragment;
  children?: React.ReactNode;
  prefillOverrideShare?: ShareFragment; // if this is set, we prefill the override share
}) {
  // const { member } = useStytchMember();
  const [shouldShowImportModal, setShouldShowImportModal] =
    useState<boolean>(false);
  const [shouldShowShareModal, setShouldShowShareModal] =
    useState<boolean>(false);

  const content = useMemo(() => {
    // if (!member) return;
    return getContentForShare({
      sourceFragment,
      shareFragment,
      prefillOverrideShare,
    });
  }, [shareFragment, prefillOverrideShare, sourceFragment]);

  if (!content) return <></>;
  const {
    share,
    previewContent,
    rulesContent,
    sensitiveAnalysisContent,
    topRightControls,
  } = content;

  return (
    <div className="PreviewTransformerSettings flex flex-grow flex-shrink min-h-[1px] gap-x-2">
      <OriginPanel
        className="flex-grow"
        topBar={
          <>
            <div className="flex justify-between">
              <h3 className="text-xl">
                Preview: {sourceFragment.name} ({sourceFragment.type})
              </h3>
              {topRightControls}
            </div>
            <hr className="w-full my-2" />
          </>
        }
      >
        {previewContent}
      </OriginPanel>
      <OriginPanel
        className="flex-shrink-0"
        topBar={
          <>
            <h1 className="text-xl">
              {shareFragment ? 'Edit Share' : 'Add New Share'}
            </h1>
            <hr className="w-full my-2" />
          </>
        }
        bottomBar={
          <div className="flex justify-between gap-2 pt-4">
            <OriginButton
              transparent
              onClick={() => setShouldShowImportModal(true)}
            >
              Import Settings
            </OriginButton>
            <OriginButton
              className="btn btn-primary"
              onClick={() => setShouldShowShareModal(true)}
            >
              Share
            </OriginButton>
          </div>
        }
      >
        <div className="flex my-2">{sensitiveAnalysisContent}</div>
        <hr className="w-full my-2" />
        <div className="TransformerSettings">
          <h2>Transform Settings</h2>
          {rulesContent}
        </div>
        {children}
        <ImportSettingsModal
          source={sourceFragment}
          open={shouldShowImportModal}
          setOpen={setShouldShowImportModal}
        />
        <ShareModal
          share={share}
          modal={shouldShowShareModal}
          setModal={setShouldShowShareModal}
        />
      </OriginPanel>
    </div>
  );
}
