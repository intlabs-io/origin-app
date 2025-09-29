import {
  Description,
  Dialog,
  DialogPanel,
  DialogTitle,
} from '@headlessui/react';
import { ReactNode } from 'react';

import { SmallXButton } from '@/components/atoms/OriginButton';
import OriginPanel, { OriginPanelProps } from '@/components/atoms/OriginPanel';

import BoxSkeleton from './skeleton/BoxSkeleton';

export default function OriginModal({
  open,
  setOpen,
  children,
  titleContent,
  descriptionContent,
  panelProps,
  bottomBarContent,
  loading,
}: {
  children?: ReactNode;
  open: boolean | undefined;
  setOpen: (value: boolean) => void;
  panelProps?: Omit<OriginPanelProps, 'topBar' | 'children' | 'bottomBar'>; // topBar is reserved to standardize X (close) button
  titleContent?: ReactNode; // use titleContent to add content to the topBar
  descriptionContent?: ReactNode;
  bottomBarContent?: ReactNode;
  loading?: boolean;
}) {
  return (
    <Dialog
      open={open}
      onClose={() => setOpen(false)}
      className="relative z-50"
    >
      <div
        className="fixed inset-0 bg-neutral-900/30 dark:bg-black/60"
        aria-hidden="true"
      />
      <div className="fixed inset-0 w-screen overflow-y-auto flex flex-col items-center justify-center">
        {/* Container to center the panel */}
        <DialogPanel>
          {loading ? (
            <OriginPanel className="max-h-[66vh] w-[500px] max-w-[95vw]">
              <BoxSkeleton />
            </OriginPanel>
          ) : (
            <OriginPanel
              className="max-h-[95vh] w-[500px]" // defaults, can be overriden via panelProps
              topBar={
                <div className="flex flex-col">
                  <div className="flex space-between">
                    <DialogTitle className="grow">{titleContent}</DialogTitle>
                    <SmallXButton onClick={() => setOpen(false)} />
                  </div>
                  {descriptionContent && (
                    <>
                      <Description className="mb-2 text-sm">
                        {descriptionContent}
                      </Description>
                      <hr className="my-2" />
                    </>
                  )}
                </div>
              }
              bottomBar={
                bottomBarContent && (
                  <div className="flex mt-2 pt-2 justify-between gap-4">
                    {bottomBarContent}
                  </div>
                )
              }
              {...panelProps}
            >
              {children}
            </OriginPanel>
          )}
        </DialogPanel>
      </div>
    </Dialog>
  );
}
