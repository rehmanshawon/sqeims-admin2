import request1 from "../../utils/request";

//api for get all permission list
export async function getPartyList(params?: any) {
  const list = await request1(`party`, {
    method: "GET",
  });
  return { data: list };
}

// api for add/create permission
export async function createPartyApi(body: any) {
  return request1(`party`, {
    method: "POST",
    data: body,
    headers: {
      ContentType: "multipart/form-data",
    },
  });
}

// api for update/create permission
export async function updatePartyApi(id: any, body: any) {
  console.log('=====updatePartyApi====',body);
  
  return request1(`party/${id}`, {
    method: "PUT",
    data: body,
    headers: {
      ContentType: "multipart/form-data",
    },
  });
}

// api for get by id permission
export async function getPartyDetailByIdApi(id: any) {
  const list = await request1(`party/${id}`, {
    method: "GET",
  });
  return list;
}
