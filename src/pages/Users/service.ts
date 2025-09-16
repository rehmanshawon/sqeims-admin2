import secureLocalStorage from "react-secure-storage";
import request1 from "../../utils/request";
import queryString from "query-string";

const authToken = secureLocalStorage.getItem("accessToken");

export async function getUserListApi(params: any) {
  const splitKeyWord = params?.params?.keyword.split(" ");
  // User List
  const list = await request1(`user?sortBy=firstName:ASC`, {
    method: "GET",
    params: {
      ...params.params,
      page: params.params.current,
      limit: params.params.pageSize,
      ["filter.status"]:
        params.params["filter.status"] == "inactive"
          ? 0
          : params.params["filter.status"] == "active"
          ? 1
          : null,
      search:
        splitKeyWord[0].trim() || splitKeyWord[splitKeyWord.length - 1].trim(),
    },
  });

  console.log('User list: ', list);
  return list;
}

//api for get user name by id
export async function getUserNameByIdApi(ids: any) {
  const param = queryString.stringify({ ids: ids });
  return request1(`user/get-fullnames?${param}`, {
    method: "GET",
  });
}

export async function createUserApi(data: { [key: string]: any }) {
  //adduser
  return request1(`user`, {
    data,
    method: "POST",
    headers: {
      Authorization: "Bearer" + " " + authToken,
    },
    // ...(options || {}),
  });
}

export async function updateUserApi(body: any, id: any) {
  return request1(`user/${id}`, {
    method: "PUT",
    data: body,
  });
}

// api for add/Edit employee
export async function getUserApiIdApi(id: any) {
  return request1(`user/${id}`, {
    method: "GET",
  });
}
