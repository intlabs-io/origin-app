'use client';

import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react';
import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'react-toastify';

import { OriginButton } from '@/components/atoms/OriginButton';
import { getRoute } from '@/lib/utils/routes';

import { deletePolicy } from '../../actions';
import Policy from '../../page';

export default function Delete() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleClose = () => {
    router.push(getRoute('admin-policy-management'));
  };

  const handleDelete = async () => {
    try {
      setIsDeleting(true);
      const result = await deletePolicy(id);

      if (result.status === 'SUCCESS') {
        toast.success(result.message || 'Policy deleted successfully!');
        router.push(getRoute('admin-policy-management'));
      } else if (result.status === 'ERROR') {
        toast.error(
          result.message || 'Failed to delete policy. Please try again.',
        );
      }
    } catch (error) {
      console.error('Error deleting policy:', error);
      toast.error('An unexpected error occurred. Please try again.');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <Policy />
      <Dialog open={true} onClose={handleClose} className="relative z-50">
        <div className="fixed inset-0 bg-neutral-900/30" aria-hidden="true" />

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <DialogPanel className="w-full max-w-md transform overflow-hidden rounded-lg bg-background p-6 text-left align-middle shadow-xl">
              <DialogTitle
                as="h2"
                className="text-lg font-medium leading-6 text-neutral-900 mb-4"
              >
                Delete Policy
              </DialogTitle>

              <p className="text-center text-neutral-700 mb-4">
                Do you confirm you want to delete this policy?
              </p>

              <div className="flex space-x-2 justify-between">
                <OriginButton
                  buttonStyle="secondary"
                  onClick={handleClose}
                  disabled={isDeleting}
                >
                  Cancel
                </OriginButton>
                <OriginButton
                  buttonStyle="primary"
                  onClick={handleDelete}
                  disabled={isDeleting}
                  isLoading={isDeleting}
                >
                  {isDeleting ? 'Deleting...' : 'Delete'}
                </OriginButton>
              </div>
            </DialogPanel>
          </div>
        </div>
      </Dialog>
    </>
  );
}
