import { LogoutNavItem } from './LogoutNavItem';
import { UserOrgDropdown } from './UserOrgDropdown';

export function NavSidebarFooterItems() {
  return (
    <>
      <UserOrgDropdown />
      <LogoutNavItem />
    </>
  );
}
