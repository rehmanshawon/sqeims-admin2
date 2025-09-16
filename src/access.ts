// /**
//  * @see https://umijs.org/zh-CN/plugins/plugin-access

import { IPermission } from "./pages/MyProfile/data";

//  * */
export const isAllowed = (requiredPermission: IPermission[], userPermission: IPermission[]) => {
  return userPermission &&
  requiredPermission &&
  Array.isArray(requiredPermission) &&
  Array.isArray(userPermission) &&
  userPermission.some((permission: any) =>
  requiredPermission.some(
      (routePermission: any) => `${routePermission.resource}-${routePermission.action}-${routePermission.possession}` == `${permission.resource}-${permission.action}-${permission.possession}`
    )
  );
}
export const isAllAllowed = (requiredPermission: IPermission[], userPermission: IPermission[]) => {
  return userPermission &&
  requiredPermission &&
  Array.isArray(requiredPermission) &&
  Array.isArray(userPermission) &&
  userPermission.every((permission: any) =>
  requiredPermission.every(
      (routePermission: any) => `${routePermission.resource}-${routePermission.action}-${routePermission.possession}` == `${permission.resource}-${permission.action}-${permission.possession}`
    )
  );
}
export default function access(
  initialState: { currentUser?: API.CurrentUser; permissions?: any } | undefined
) {
  const { currentUser, permissions } = initialState ?? {};
  return {
    canAdmin: currentUser && currentUser.access === "admin",
    canAccess: (route: { permission: any; path: any }) => {
      return isAllowed(route?.permission, currentUser?.permissions as unknown as IPermission[]);
    },
    canAllAccess: (route: { permission: any; path: any }) => {
      return isAllAllowed(route?.permission, currentUser?.permissions as unknown as IPermission[]);
    },
    canHaveAccess: (
      accessPermission: string[],
      canSatisfyAll: boolean = false
    ) => {
      const isAllowed =
        currentUser?.permissions &&
        accessPermission &&
        Array.isArray(accessPermission) &&
        Array.isArray(currentUser?.permissions) &&
        currentUser?.permissions.some((permission: any) =>
          accessPermission.some(
            (routePermission: any) => routePermission == permission
          )
        );

      const allAllowed =
        currentUser?.permissions &&
        accessPermission &&
        Array.isArray(accessPermission) &&
        Array.isArray(currentUser?.permissions) &&
        currentUser?.permissions.every((permission: any) =>
          accessPermission.every(
            (routePermission: any) => routePermission == permission
          )
        );

      return canSatisfyAll === true ? allAllowed : isAllowed;
    },

    canAccessByRole: (accessPermission: string) => {
      const isAllowed =
        currentUser?.permissions &&
        accessPermission &&
        Array.isArray(currentUser?.roleIds) &&
        currentUser?.roleIds.some(
          (permission: any) => permission === accessPermission
        );
      return isAllowed;
    },
  };
}
