import request1 from "../../utils/request";
import { RolesDataType } from "./data";

//api for get all role list
export async function getRolesListApi() {
  const list = await request1(`role?sortBy=title:ASC`, {
    method: "GET",
  });
  return list;
}
// get timesheet data by id api
export async function getRolesListIdApi(id: string | number | undefined) {
  const list = await request1(`role/${id}`, {
    method: "GET",
  });
  return list;
}

// api for add/create role
export async function createRolesApi(body: RolesDataType) {
  return request1(`role`, {
    method: "POST",
    data: body,
  });
}

// api for add role
export async function addRolesApi(body: RolesDataType) {
  return request1(`role`, {
    method: "POST",
    data: body,
  });
}

// api for update role
export async function updateRolesApi(
  body: RolesDataType,
  id?: number | string
) {
  return request1(`role/${id}`, {
    method: "PUT",
    data: body,
  });
}
