import { OriginButton } from '@/components/atoms/OriginButton';
import OriginPanel from '@/components/atoms/OriginPanel';
import { getRoute } from '@/lib/utils/routes';

import ImportDocumentButton from './components/ImportDocumentButton';
import PolicyTable from './components/PolicyTable';

export const dynamic = 'force-dynamic';
export default function Policy() {
  return (
    <OriginPanel className="max-w-6xl">
      <div className="flex justify-between mb-4">
        <p className="text-lg font-bold">Policy Management</p>
        <div className="flex space-x-2">
          <OriginButton
            buttonStyle="secondary"
            href={getRoute('admin-policy-management-add')}
          >
            Import Website
          </OriginButton>
          <ImportDocumentButton />
        </div>
      </div>
      <div className="my-4 overflow-x-auto">
        <PolicyTable />
      </div>
    </OriginPanel>
  );
}
