'use client';

import { ArrowUp } from 'lucide-react';
import { useRouter } from 'next/navigation';
import React, { useCallback } from 'react';
import { toast } from 'react-toastify';

import LocationInput from '@/components/atoms/LocationInput';
import { OriginButton, SmallXButton } from '@/components/atoms/OriginButton';
import { OriginInput } from '@/components/atoms/OriginInput';
import OriginPanel from '@/components/atoms/OriginPanel';

import { updatePolicy } from '../actions';
import { Document, Policy, PolicyStatus, PolicyType } from '../types';
import TypeSelect from './TypeSelect';

export default function DocumentEditor({
  editData,
  error,
}: {
  editData?: Policy | null;
  error?: string;
}) {
  const router = useRouter();
  const [type, setType] = React.useState<PolicyType | undefined>(
    editData?.type,
  );
  const [name, setName] = React.useState(editData?.name || '');
  const [source, setSource] = React.useState(editData?.source || '');
  const [locationId, setLocationId] = React.useState('');
  const [location] = React.useState(editData?.location?.name || '');
  const [documents, setDocuments] = React.useState<Document[] | undefined>(
    editData?.documents || undefined,
  );

  const areRequiredFieldsFilled = type && name && source;

  const handleRemoveDocument = (index: number) => {
    const newDocuments = documents?.filter((_, i) => i !== index);
    setDocuments(newDocuments);
  };

  const handleCompleteReviewPolicy = useCallback(async () => {
    if (editData?.id) {
      const result = await updatePolicy(
        {
          ...editData,
          id: editData?.id,
          name,
          status: PolicyStatus.Reviewed,
          type,
          source,
          documents,
        },
        locationId,
      );
      if (result?.status === 'SUCCESS') {
        toast.success(result.message);
        router.back();
      } else {
        toast.error(result?.message);
      }
    } else toast.error('Missing edit ID');
  }, [documents, editData, locationId, name, source, type]);

  if (error)
    return <p>Error while processing Policy, please delete and try again</p>;

  return (
    <OriginPanel>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleCompleteReviewPolicy();
        }}
      >
        {/* Header Section */}
        <div className="mb-6">
          <div className="flex justify-between">
            <h1 className="text-xl font-semibold text-neutral-900 mb-4">
              Policy Review
            </h1>
            <SmallXButton
              onClick={() => router.back()}
              title="Back to Policy Management"
            />
          </div>

          {documents ? (
            <>
              {/* Form Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-neutral-800 mb-2">
                    Type <span className="text-danger">*</span>
                  </label>
                  <TypeSelect
                    type={type}
                    didSelect={(type: PolicyType) => setType(type)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-800 mb-2">
                    Location
                  </label>
                  <LocationInput
                    value={location}
                    setLocationId={setLocationId}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-800 mb-2">
                    Name <span className="text-danger">*</span>
                  </label>
                  <OriginInput
                    value={name}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setName(e.target.value)
                    }
                    placeholder="Policy name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-800 mb-2">
                    Source <span className="text-danger">*</span>
                  </label>
                  <OriginInput
                    value={source}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setSource(e.target.value)
                    }
                    placeholder="Policy source"
                  />
                </div>
                <div>
                  <OriginButton
                    disabled={!areRequiredFieldsFilled}
                    buttonStyle="primary"
                    type="submit"
                  >
                    Complete Review
                  </OriginButton>
                </div>
              </div>

              {/* Performance Note */}
              <div className="bg-neutral-200 border border-neutral-300 rounded-md p-4 mb-6">
                <p className="text-sm text-neutral-700">
                  For best performance with Sensitive Analysis, please remove
                  any information unnecessary to identifying sensitive fields:
                </p>
              </div>
            </>
          ) : (
            <p className="text-neutral-600">
              Ingesting policy website for information to be summarized by the
              AI
            </p>
          )}
        </div>

        {/* Documents Section */}
        <div className="mb-20">
          {!documents?.length || documents.length === 0 ? (
            <p className="text-neutral-500 text-center py-8">
              No documents found...
            </p>
          ) : (
            <div className="space-y-4">
              {documents.map((doc: Document, index: number) => (
                <div
                  key={index}
                  className="bg-neutral-200 border border-neutral-300 rounded-md p-4 hover:bg-neutral-100 transition-colors"
                >
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-semibold text-neutral-900 text-lg">
                      {doc.title}
                    </h3>
                    <SmallXButton
                      onClick={() => handleRemoveDocument(index)}
                      className="text-neutral-500 hover:text-danger-tint transition-colors p-1"
                      title="Remove document"
                    />
                  </div>
                  <p className="text-neutral-700 leading-relaxed">
                    {doc.snippet}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Back to Top Button */}
        <div className="flex justify-center mt-8 mb-4">
          <OriginButton
            buttonStyle="primary"
            type="button"
            onClick={() => {
              // Find the main scroll container (the main element with overflow-auto)
              const mainElement = document.querySelector('main');
              if (mainElement) {
                mainElement.scrollTo({ top: 0, behavior: 'smooth' });
              } else {
                // Fallback to window scroll if main element is not found
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="flex items-center gap-2 text-md"
          >
            <ArrowUp className="w-6 h-6" />
            Back to Top
          </OriginButton>
        </div>
      </form>
    </OriginPanel>
  );
}
