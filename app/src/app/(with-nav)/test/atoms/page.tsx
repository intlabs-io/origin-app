'use client';

import { useState } from 'react';

import { OriginButton, SmallXButton } from '@/components/atoms/OriginButton';
import { OriginCheckbox } from '@/components/atoms/OriginCheckbox';
import {
  IOriginComboboxItem,
  OriginCombobox,
} from '@/components/atoms/OriginCombobox';
import { OriginInput } from '@/components/atoms/OriginInput';
import { OriginInputErrorPopover } from '@/components/atoms/OriginInputErrorPopover';
import OriginModal from '@/components/atoms/OriginModal';
import OriginPanel from '@/components/atoms/OriginPanel';
import {
  OriginSelect,
  OriginSelectItem,
} from '@/components/atoms/OriginSelect';
import Spinner from '@/components/atoms/Spinner';
import TextArea from '@/components/atoms/TextArea';
import BoxSkeleton from '@/components/atoms/skeleton/BoxSkeleton';
import DocumentSkeleton from '@/components/atoms/skeleton/DocumentSkeleton';
import PreviewStructuredSkeleton from '@/components/atoms/skeleton/PreviewStructuredSkeleton';
import PreviewUnstructuredSkeleton from '@/components/atoms/skeleton/PreviewUnstructuredSkeleton';
import PreviewXlsxSkeleton from '@/components/atoms/skeleton/PreviewXlsxSkeleton';
import RowSkeleton from '@/components/atoms/skeleton/RowSkeleton';
import StatCardSkeleton from '@/components/atoms/skeleton/StatCardSkeleton';

export default function Home() {
  // State for interactive components
  const [checkboxChecked, setCheckboxChecked] = useState(false);
  const [comboboxQuery, setComboboxQuery] = useState('');
  const [comboboxSelectedItem, setComboboxSelectedItem] = useState<
    IOriginComboboxItem<string> | undefined
  >(undefined);
  const [inputValue, setInputValue] = useState('');
  const [selectSelectedItem, setSelectSelectedItem] = useState<
    OriginSelectItem<string> | undefined
  >(undefined);
  const [textAreaValue, setTextAreaValue] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [showError, setShowError] = useState(false);

  const comboboxItems = [
    { id: 'option1', name: 'Option 1', value: 'option1' },
    { id: 'option2', name: 'Option 2', value: 'option2' },
    { id: 'option3', name: 'Option 3', value: 'option3' },
  ];

  const selectItems = [
    { id: 'apple', content: 'Apple', value: 'apple' },
    { id: 'banana', content: 'Banana', value: 'banana' },
    { id: 'orange', content: 'Orange', value: 'orange' },
  ];

  return (
    <div className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-8">Atom Components Demo</h1>

      {/* Button Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Buttons</h2>
        <div className="space-y-4">
          <div className="flex gap-4 flex-wrap">
            <OriginButton buttonStyle="primary">Primary Button</OriginButton>
            <OriginButton buttonStyle="secondary">
              Secondary Button
            </OriginButton>
            <OriginButton buttonStyle="danger">Danger Button</OriginButton>
            <OriginButton buttonStyle="success">Success Button</OriginButton>
          </div>
          <div className="flex gap-4 flex-wrap">
            <OriginButton buttonStyle="primary" transparent>
              Transparent Primary
            </OriginButton>
            <OriginButton buttonStyle="secondary" transparent>
              Transparent Secondary
            </OriginButton>
            <OriginButton buttonStyle="danger" transparent>
              Transparent Danger
            </OriginButton>
            <OriginButton buttonStyle="success" transparent>
              Transparent Success
            </OriginButton>
          </div>
          <div className="flex gap-4 flex-wrap">
            <OriginButton buttonStyle="primary" disabled>
              Disabled Primary
            </OriginButton>
            <OriginButton buttonStyle="secondary" disabled>
              Disabled Secondary
            </OriginButton>
            <OriginButton buttonStyle="circle">⚙</OriginButton>
            <SmallXButton title="Close button" />
          </div>
          <div className="flex gap-4">
            <OriginButton href="#" buttonStyle="primary">
              Link Button
            </OriginButton>
            <OriginButton type="submit" buttonStyle="success">
              Submit Button
            </OriginButton>
          </div>
        </div>
      </section>

      {/* Input Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Inputs</h2>
        <div className="space-y-4 max-w-md">
          <OriginInput
            label="Text Input"
            placeholder="Enter some text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <OriginInput
            label="Email Input"
            type="email"
            placeholder="Enter your email"
          />
          <OriginInput
            label="Password Input"
            type="password"
            placeholder="Enter password"
          />
          <OriginInput
            label="Input with Error"
            placeholder="This has an error"
            error={showError ? 'This field is required' : undefined}
          />
          <OriginInput
            label="Disabled Input"
            placeholder="This is disabled"
            disabled
          />
          <button
            onClick={() => setShowError(!showError)}
            className="text-sm text-blue-600 hover:underline"
          >
            Toggle error state
          </button>
        </div>
      </section>

      {/* TextArea Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">TextArea</h2>
        <div className="max-w-md">
          <TextArea
            label="Description"
            placeholder="Enter a detailed description..."
            value={textAreaValue}
            onChange={(e) => setTextAreaValue(e.target.value)}
            rows={4}
          />
        </div>
      </section>

      {/* Checkbox Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Checkbox</h2>
        <div className="space-y-4">
          <OriginCheckbox
            label="Accept terms and conditions"
            checked={checkboxChecked}
            onChange={setCheckboxChecked}
          />
          <OriginCheckbox
            label="Checkbox with error"
            checked={false}
            onChange={() => {}}
            error={showError ? 'You must accept this' : undefined}
          />
        </div>
      </section>

      {/* Combobox Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Combobox</h2>
        <div className="max-w-md">
          <OriginCombobox
            items={comboboxItems}
            query={comboboxQuery}
            setQuery={setComboboxQuery}
            selectedItem={comboboxSelectedItem}
            setSelectedItem={setComboboxSelectedItem}
          />
        </div>
      </section>

      {/* Select Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Select</h2>
        <div className="max-w-md">
          <OriginSelect
            label="Choose a fruit"
            items={selectItems}
            selectedItem={selectSelectedItem}
            setSelectedItem={setSelectSelectedItem}
            placeholder="Select a fruit..."
          />
        </div>
      </section>

      {/* Modal Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Modal</h2>
        <OriginButton onClick={() => setModalOpen(true)}>
          Open Modal
        </OriginButton>
        <OriginModal
          open={modalOpen}
          setOpen={setModalOpen}
          titleContent="Example Modal"
          descriptionContent="This is a description of the modal content."
          bottomBarContent={
            <>
              <OriginButton
                buttonStyle="secondary"
                onClick={() => setModalOpen(false)}
              >
                Cancel
              </OriginButton>
              <OriginButton
                buttonStyle="primary"
                onClick={() => setModalOpen(false)}
              >
                Confirm
              </OriginButton>
            </>
          }
        >
          <p>This is the modal content. You can put any content here!</p>
        </OriginModal>
      </section>

      {/* Panel Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Panel</h2>
        <div className="max-w-lg">
          <OriginPanel
            topBar={<h3 className="font-semibold">Panel Header</h3>}
            bottomBar={
              <div className="flex justify-end gap-2">
                <OriginButton buttonStyle="secondary">Cancel</OriginButton>
                <OriginButton buttonStyle="primary">Save</OriginButton>
              </div>
            }
          >
            <p className="py-4">
              This is the panel content area. Panels are useful for grouping
              related content with optional header and footer sections.
            </p>
          </OriginPanel>
        </div>
      </section>

      {/* Spinner Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Spinner</h2>
        <div className="flex gap-4 items-center">
          <Spinner />
          <Spinner className="w-8 h-8" />
          <Spinner className="w-12 h-12" />
        </div>
      </section>

      {/* Error Popover Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Input Error Popover</h2>
        <div className="relative inline-block">
          <span className="text-sm text-neutral-600">
            Hover to see error popover →
          </span>
          <OriginInputErrorPopover error="This is an example error message" />
        </div>
      </section>

      {/* Skeleton Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Skeleton Components</h2>
        <div className="space-y-8">
          <div>
            <h3 className="text-lg font-medium mb-2">Box Skeleton</h3>
            <div className="w-64">
              <BoxSkeleton />
            </div>
          </div>

          <div>
            <h3 className="text-lg font-medium mb-2">Row Skeleton</h3>
            <RowSkeleton />
          </div>

          <div>
            <h3 className="text-lg font-medium mb-2">Stat Card Skeleton</h3>
            <div className="w-64">
              <StatCardSkeleton />
            </div>
          </div>

          <div>
            <h3 className="text-lg font-medium mb-2">Document Skeleton</h3>
            <DocumentSkeleton />
          </div>

          <div>
            <h3 className="text-lg font-medium mb-2">
              Preview Structured Skeleton
            </h3>
            <PreviewStructuredSkeleton />
          </div>

          <div>
            <h3 className="text-lg font-medium mb-2">
              Preview Unstructured Skeleton
            </h3>
            <PreviewUnstructuredSkeleton />
          </div>

          <div>
            <h3 className="text-lg font-medium mb-2">Preview XLSX Skeleton</h3>
            <PreviewXlsxSkeleton />
          </div>
        </div>
      </section>
    </div>
  );
}
