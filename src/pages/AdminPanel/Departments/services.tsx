import request1 from "@/utils/request";

//api for get all department list
export async function getDepartmentList(params?: any) {
  let searchKey = params?.params?.keyword;
  if (params?.params?.keyword) {
    const keywords = params?.params?.keyword.split(" ");
    searchKey = keywords[0].trim() || keywords[keywords.length - 1].trim();
  }

  const list = await request1(`department`, {
    method: "GET",
    ...params.params,
    params: {
      ...params?.params,
      page: params?.params?.current,
      limit: params?.params?.pageSize,
      search: searchKey,
    },
  });
  console.log("Department list: ", list);
  return list;
}

// api for add/create department
export async function createDepartmentApi(body: any) {
  return request1(`department`, {
    method: "POST",
    data: body,
    headers: {
      ContentType: "multipart/form-data",
    },
  });
}

// api for update/create department
export async function updateDepartmentApi(id: any, body: any) {
  console.log("=====updateDepartmentApi====", body);

  return request1(`department/${id}`, {
    method: "PUT",
    data: body,
    headers: {
      ContentType: "multipart/form-data",
    },
  });
}
export async function getStorageProvider() {
  return await request1(`setting/get-env`, {
    method: "GET",
  });
}
// api for get by id permission
export async function getDepartmentDetailByIdApi(id: any) {
  const list = await request1(`department/${id}`, {
    method: "GET",
  });

  console.log("Department list", list);

  return list;
}

//api for get all role list
export async function getDepartmentListApi() {
  const list = await request1(`department?sortBy=name:ASC`, {
    method: "GET",
  });
  return list;
}

//api for get all role list
export async function getUserListApi() {
  const list = await request1(`user/supervisors?sortBy=title:ASC`, {
    method: "GET",
  });
  return list;
}

//api for get all state list
export async function getStateListApi(countryId: string) {
  console.log({ countryId });
  const stateList = await request1(`state/${countryId}?sortBy=title:ASC`, {
    method: "GET",
  });
  return stateList;
}
//api for get all Countries list
export async function getCountryListApi() {
  const stateList = await request1(`country?sortBy=title:ASC`, {
    method: "GET",
  });
  return stateList;
}
//api for get all Cities list
export async function getCityListApi(stateCode: any, countryCode: any) {
  const stateList = await request1(
    `city/${stateCode}/${countryCode}?sortBy=title:ASC`,
    {
      method: "GET",
    }
  );
  return stateList;
}
