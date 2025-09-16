export type RolesDataType = {
  id?: string | number;
  title?: string;
  permission?:string[];
  roleStatus?: string;
  status?: boolean;
  parentId?:number;
  parent?:RolesDataType;
};
