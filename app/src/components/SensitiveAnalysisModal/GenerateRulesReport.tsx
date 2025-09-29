import { CheckIcon, MinusIcon, PlusIcon } from 'lucide-react';
import React, { useState } from 'react';

import Config from './Config';
import { SensitiveEye } from './SensitiveEye';
import { GeneratedRule, UnstructuredConfig } from './types';

export default function GenerateRulesReport({
  generatedRules,
  selectedIndexes,
  setSelectedIndexes,
  unstructuredConfig,
  setUnstructuredConfig,
}: {
  generatedRules: GeneratedRule[];
  selectedIndexes: number[];
  setSelectedIndexes: (indexes: number[]) => void;
  unstructuredConfig?: UnstructuredConfig;
  setUnstructuredConfig?: (config: UnstructuredConfig) => void;
}) {
  const [disclosure, setDisclosure] = useState(true);
  return (
    <>
      {unstructuredConfig && setUnstructuredConfig && (
        <div className="mt-4">
          <Config
            unstructuredConfig={unstructuredConfig}
            setUnstructuredConfig={setUnstructuredConfig}
          />
          <hr className="my-4" />
        </div>
      )}
      {generatedRules.map(
        ({ entity, rankHex, reference, text }: GeneratedRule, index) => (
          <SelectCard
            key={index}
            index={index}
            selected={selectedIndexes.includes(index)}
            selectedIndexes={selectedIndexes}
            setSelectedIndexes={setSelectedIndexes}
          >
            <div className="flex justify-between">
              <div className="flex">
                <SensitiveEye value={entity} color={rankHex} />
                <p className="text-lg ml-2 font-medium">{entity}</p>
              </div>
            </div>
            {text && <p className="text-neutral-900">{`"${text}"`}</p>}
            <div className="flex justify-between mt-4">
              <p className="font-medium text-neutral-900 text-sm">
                Reference to why the entity is considered sensitive?
              </p>
              <div
                onClick={() => setDisclosure(!disclosure)}
                className="cursor-pointer text-neutral-600"
              >
                {disclosure ? (
                  <MinusIcon className="w-5 h-5" />
                ) : (
                  <PlusIcon className="w-5 h-5" />
                )}
              </div>
            </div>
            <hr className="my-2 border border-neutral-400" />
            {disclosure && (
              <p className="text-neutral-900 text-sm font-light">{reference}</p>
            )}
          </SelectCard>
        ),
      )}
    </>
  );
}

interface SelectCardProps {
  index: number;
  selected: boolean;
  children?: React.ReactNode;
  selectedIndexes: number[];
  setSelectedIndexes: (prev: number[]) => void;
}

function SelectCard({
  index,
  selected,
  children,
  selectedIndexes,
  setSelectedIndexes,
}: SelectCardProps) {
  return (
    <div className="w-full flex bg-neutral-100 rounded-lg hover:shadow-lg shadow-md mb-2">
      <div
        className="w-[10%] bg-neutral-200 p-4 flex justify-center items-center rounded-l-lg"
        onClick={() =>
          selected
            ? setSelectedIndexes(
                selectedIndexes?.filter(
                  (selectedIndex: number, _: number) => selectedIndex !== index,
                ),
              )
            : setSelectedIndexes([...selectedIndexes, index])
        }
      >
        <div
          className={`border border-primary rounded-md w-7 h-7 ${
            selected ? 'bg-success text-neutral-100' : 'bg-neutral-100'
          }`}
        >
          {selected && <CheckIcon />}
        </div>
      </div>
      <div className="w-[90%] bg-neutral-100 p-4 rounded-lg">{children}</div>
    </div>
  );
}
