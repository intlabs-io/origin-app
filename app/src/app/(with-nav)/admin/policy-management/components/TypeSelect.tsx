'use client';

import { OriginSelect } from '@/components/atoms/OriginSelect';

import { PolicyType } from '../types';

export default function TypeSelect({
  type,
  didSelect,
}: {
  type: PolicyType | undefined;
  didSelect: (e: PolicyType) => void;
}) {
  const items = [
    {
      content: 'Legislation',
      value: PolicyType.LEGISLATION,
      id: PolicyType.LEGISLATION,
    },
    {
      content: 'Company Policy',
      value: PolicyType.COMPANY_POLICY,
      id: PolicyType.COMPANY_POLICY,
    },
  ];

  return (
    <OriginSelect
      name="type"
      className="select select-primary"
      selectedItem={items.find((item) => item.value === type) || undefined}
      setSelectedItem={(item) => item && didSelect(item.value as PolicyType)}
      items={items}
    />
  );
}
