import request1 from "../../utils/request";
import { PermissionDataType } from "./data";

//api for get all permission list
export async function getPermissionListApi(params?: any) {
  const list = await request1(`permission?limit=1000`, {
    method: "GET",
    params: {
      ...params?.params,
      page: params?.params?.current,
      limit: params?.params?.pageSize,
      search: params?.params?.keyword,
    },
  });
  return list;
}

// api for add/create permission
export async function createPermissionApi(body: PermissionDataType) {
  const url = `title=${body.title}&resource=${body.resource}&action=${body.action}&possession=${body.possession}&attributes=${body.attributes}&permissionStatus=${body.permissionStatus}`;
  return request1(`permission?${url}`, {
    method: "POST",
    data: {},
  });
}

// api for update/edit permission
export async function updatePermissionApi(body: PermissionDataType,id:any) {
  const url = `title=${body.title}&resource=${body.resource}&action=${body.action}&possession=${body.possession}&attributes=${body.attributes}&permissionStatus=${body.permissionStatus}`;
  return request1(`permission/${id}`, {
    method: "PUT",
    data: body,
  });
}

// api for get by id permission
export async function getPermissionByIdApi(id: any) {
  const list = await request1(`permission/${id}`, {
    method: "GET",
  });
  return list;
}
