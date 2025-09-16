export type PermissionDataType = {
  id: number | string;
  title: string;
  resource: string[];
  action: string[];
  possession: string[];
  attributes: string;
  permissionStatus: string;
};
