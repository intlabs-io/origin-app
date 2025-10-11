// Route key type
export type NavigableRouteKey =
  | 'home'
  | 'admin'
  | 'source-list'
  | 'source-details'
  | 'source-edit'
  | 'source-new'
  | 'share-edit'
  | 'share-new'
  | 'logout'
  | 'admin-members'
  | 'admin-settings'
  | 'admin-sso'
  | 'admin-scim'
  | 'admin-groups'
  | 'admin-locations'
  | 'admin-policy-management'
  | 'admin-policy-management-add'
  | 'admin-policy-management-edit'
  | 'admin-policy-management-delete';

// Map of route keys to their expected query params (or undefined)
type RouteParamMap = {
  home: undefined;
  admin: undefined;
  logout: undefined;
  'source-list': { snapshotShareId?: string };
  'source-details': { sourceId: string };
  'source-edit': { sourceId: string };
  'source-new': { storageType?: string };
  'share-edit': { sourceId: string; shareId: string; prefillShareId?: string };
  'share-new': { sourceId: string; prefillShareId?: string };
  'admin-members': undefined;
  'admin-settings': undefined;
  'admin-sso': undefined;
  'admin-scim': undefined;
  'admin-groups': undefined;
  'admin-locations': undefined;
  'admin-policy-management': undefined;
  'admin-policy-management-add': undefined;
  'admin-policy-management-edit': { id: string };
  'admin-policy-management-delete': { id: string };
};
// Route generator with fully inferred queryParams based on routeKey
export function getRoute<K extends NavigableRouteKey>(
  routeKey: K,
  queryParams?: RouteParamMap[K],
): string {
  if (routeKey === 'home') return '/';
  if (routeKey === 'admin') return '/admin';
  if (routeKey === 'admin-members') return '/admin/members';
  if (routeKey === 'admin-settings') return '/admin/settings';
  if (routeKey === 'admin-sso') return '/admin/sso';
  if (routeKey === 'admin-scim') return '/admin/scim';
  if (routeKey === 'admin-groups') return '/admin/groups';
  if (routeKey === 'admin-locations') return '/admin/locations';
  if (routeKey === 'home') return '/';
  if (routeKey === 'logout') return '/logout';

  if (routeKey === 'admin') return '/admin';

  if (routeKey === 'admin-members') return '/admin/members';
  if (routeKey === 'admin-settings') return '/admin/settings';
  if (routeKey === 'admin-sso') return '/admin/sso';
  if (routeKey === 'admin-scim') return '/admin/scim';
  if (routeKey === 'admin-groups') return '/admin/groups';
  if (routeKey === 'admin-locations') return '/admin/locations';

  if (routeKey === 'admin-policy-management') return '/admin/policy-management';
  if (routeKey === 'admin-policy-management-add')
    return '/admin/policy-management/add';
  if (routeKey === 'admin-policy-management-edit') {
    const { id } = queryParams as RouteParamMap['admin-policy-management-edit'];
    return `/admin/policy-management/${id}/edit`;
  }
  if (routeKey === 'admin-policy-management-delete') {
    const { id } =
      queryParams as RouteParamMap['admin-policy-management-delete'];
    return `/admin/policy-management/${id}/delete`;
  }

  /*
   * Sources
   */
  if (routeKey === 'source-list') {
    const qp = queryParams as RouteParamMap['source-list'];
    const urlQs = getUrlQueryString(['snapshotShareId'], qp);
    return `/sources${urlQs}`;
  }
  if (routeKey === 'source-details') {
    const { sourceId } = queryParams as RouteParamMap['source-details'];
    return `/sources/${sourceId}`;
  }

  if (routeKey === 'source-edit') {
    const { sourceId } = queryParams as RouteParamMap['source-edit'];
    return `/sources/${sourceId}/edit`;
  }

  if (routeKey === 'source-new') {
    const qp = queryParams as RouteParamMap['source-new'];
    const urlQs = getUrlQueryString(['storageType'], qp);

    return `/sources/new${urlQs}`;
  }
  /*
   * Shares
   */

  if (routeKey === 'share-edit') {
    const qp = queryParams as RouteParamMap['share-edit'];
    const { sourceId, shareId } = qp;
    const urlQs = getUrlQueryString(['prefillShareId'], qp);
    return `/sources/${sourceId}/share/${shareId}${urlQs}`;
  }

  if (routeKey === 'share-new') {
    const qp = queryParams as RouteParamMap['share-new'];
    const sourceId = qp.sourceId;
    const urlQs = getUrlQueryString(['prefillShareId'], qp);
    return `/sources/${sourceId}/share${urlQs}`;
  }

  // Fallback for unknown/invalid routes
  return '/';
}

// Utility function to construct query strings from a list of allowed keys
const getUrlQueryString = (
  keys: string[],
  queryParams: Record<string, string> | undefined,
): string => {
  if (!queryParams) return '';
  const queryString = keys
    .map((key) => (queryParams[key] ? `${key}=${queryParams[key]}` : undefined))
    .filter(Boolean)
    .join('&');
  return queryString.length ? `?${queryString}` : '';
};
