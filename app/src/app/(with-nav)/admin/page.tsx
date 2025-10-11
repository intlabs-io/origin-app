import Link from 'next/link';

import OriginPanel from '@/components/atoms/OriginPanel';
import { getRoute } from '@/lib/utils/routes';

export default function AdminPage() {
  return (
    <div className="p-8">
      <div>
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <p className="text-neutral-600">Welcome to the admin panel</p>
      </div>

      <div className="grid grid-cols-1 mt-6 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <OriginPanel
          topBar={<h2 className="text-lg font-semibold mb-2">Quick Actions</h2>}
        >
          <ul className="space-y-2">
            <li>
              <Link
                href={getRoute('admin-members')}
                className="text-blue-600 hover:underline"
              >
                Manage Members
              </Link>
            </li>
            <li>
              <Link
                href={getRoute('admin-settings')}
                className="text-blue-600 hover:underline"
              >
                System Settings
              </Link>
            </li>
            <li>
              <Link
                href={getRoute('admin-sso')}
                className="text-blue-600 hover:underline"
              >
                SSO Configuration
              </Link>
            </li>
            <li>
              <Link
                href={getRoute('admin-scim')}
                className="text-blue-600 hover:underline"
              >
                SCIM Configuration
              </Link>
            </li>
            <li>
              <Link
                href={getRoute('admin-policy-management')}
                className="text-blue-600 hover:underline"
              >
                Policy Management
              </Link>
            </li>
            <li>
              <Link
                href={getRoute('admin-groups')}
                className="text-blue-600 hover:underline"
              >
                Manage Groups
              </Link>
            </li>
            <li>
              <Link
                href={getRoute('admin-locations')}
                className="text-blue-600 hover:underline"
              >
                Manage Locations
              </Link>
            </li>
          </ul>
        </OriginPanel>

        <OriginPanel
          topBar={<h2 className="text-lg font-semibold mb-2">System Status</h2>}
        >
          <div className="space-y-2">
            <div className="flex justify-between">
              <span>Authentication:</span>
              <span className="text-green-600">Active</span>
            </div>
            <div className="flex justify-between">
              <span>Database:</span>
              <span className="text-green-600">Connected</span>
            </div>
            <div className="flex justify-between">
              <span>API:</span>
              <span className="text-green-600">Online</span>
            </div>
          </div>
        </OriginPanel>

        <OriginPanel
          topBar={
            <h2 className="text-lg font-semibold mb-2">Recent Activity</h2>
          }
        >
          <p className="text-neutral-500 text-sm">
            No recent activity to display
          </p>
        </OriginPanel>
      </div>
    </div>
  );
}
