'use client';

import React from 'react';

import { OriginButton } from '@/components/atoms/OriginButton';

import OriginModal from '../atoms/OriginModal';
import Header from './Header';

export default function Modal({
  isModalOpen,
  setIsModalOpen,
  children,
}: {
  children: React.ReactNode;
  isModalOpen: boolean;
  setIsModalOpen: (isOpen: boolean) => void;
}) {
  return (
    <>
      <OriginButton
        buttonStyle="dark-primary"
        onClick={() => setIsModalOpen(true)}
      >
        Launch Sensitive Analysis
      </OriginButton>

      <OriginModal
        open={isModalOpen}
        setOpen={setIsModalOpen}
        panelProps={{ className: 'h-[90vh] w-[60vw] p-6' }}
        titleContent={<Header />}
      >
        {children}
      </OriginModal>
    </>
  );
}
