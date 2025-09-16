// @ts-ignore
/* eslint-disable */
import { getBaseUrl } from "@/utils/helper";
import request1 from "@/utils/request";
import { request } from "@umijs/max";
import secureLocalStorage from "react-secure-storage";
// import  request  from '../../utils/request';

/** 获取当前的用户 GET /api/currentUser */

const authToken = secureLocalStorage.getItem("accessToken");

export async function currentUser(options?: { [key: string]: any }) {
  return request<{
    data: API.CurrentUser;
  }>(`${getBaseUrl()}/auth/me`, {
    method: "GET",
    headers: {
      Authorization: "Bearer" + " " + secureLocalStorage.getItem("accessToken"),
    },
    ...(options || {}),
  });
}

// export async function currentUser(options?: { [key: string]: any }) {
//   return request<{
//     data: API.CurrentUser;
//   }>('/api/currentUser', {
//     method: 'GET',
//     ...(options || {}),
//   });
// }

/** 退出登录接口 POST /api/login/outLogin */
export async function outLogin(options?: { [key: string]: any }) {
  return request<Record<string, any>>("/api/login/outLogin", {
    method: "POST",
    ...(options || {}),
  });
}

/** 登录接口 POST /api/login/account */
export async function login(body: API.LoginParams) {
  return request1(`auth/login`, {
    method: "POST",
    data: body,
    requestType: "json",
  });
}


/** 登录接口 Delete /api/remove-token/account */
export async function removeUserToken(body: string) {
  return request1(`auth/remove-token`, {
    method: "DELETE",
    data: body,
    requestType: "json",
  });
}

export async function userInfo() {
  return request(`${getBaseUrl()}/auth/user-info`, {
    method: "GET",
    headers: {
      Authorization: "Bearer" + " " + secureLocalStorage.getItem("accessToken"),
    },
  });
}

/** check token */
export async function checkToken() {
  return request(`${getBaseUrl()}/auth/isloggedIn`, {
    method: "GET",
    headers: {
      Authorization: "Bearer" + " " + secureLocalStorage.getItem("accessToken"),
    },
  });
}

// export async function login(body: API.LoginParams, options?: { [key: string]: any }) {
//   return request<API.LoginResult>('/api/login/account', {
//     method: 'POST',
//     headers: {
//       'Content-Type': 'application/json',
//     },
//     data: body,
//     ...(options || {}),
//   });
// }

/** 此处后端没有提供注释 GET /api/notices */
export async function getNotices(options?: { [key: string]: any }) {
  return request<API.NoticeIconList>("/api/notices", {
    method: "GET",
    ...(options || {}),
  });
}

// export async function rule(
//   params: {
//     // query
//     /** 当前的页码 */
//     current?: number;
//     /** 页面的容量 */
//     pageSize?: number;
//   },
//   options?: { [key: string]: any }
// ) {
//   return request<API.RuleList>("/api/rule", {
//     method: "GET",
//     params: {
//       ...params,
//     },
//     ...(options || {}),
//   });
// }

export async function rule() {
  // params: {
  //   current?: number;
  //   pageSize?: number;
  // },
  // options?: { [key: string]: any }
  const list = await request1(`user`, {
    //'/api/rule' or `auth/login`
    method: "GET",
    // params: {
    //   page: params.current,
    //   limit: params.pageSize
    // },
    // headers: {
    //   Authorization: `Bearer ${authToken}`,
    // },
    // responseType: "json",
  });
  return list;
}

export async function mytimesheet(
  params: {
    current?: number;
    pageSize?: number;
  },
  options?: { [key: string]: any }
) {
  return request("/api/mytimesheet", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}
export async function timesheet(
  params: {
    current?: number;
    pageSize?: number;
  },
  options?: { [key: string]: any }
) {
  return request("/api/timesheet", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

export async function updateRule(options?: { [key: string]: any }) {
  return request<API.RuleListItem>("/api/rule", {
    method: "PUT",
    ...(options || {}),
  });
}

export async function addRule(data: { [key: string]: any }) {
  //adduser
  return request<API.RuleListItem>(`${getBaseUrl()}/user`, {
    data,
    method: "POST",
    headers: {
      Authorization: "Bearer" + " " + authToken,
    },
  });
}

export async function client() {
  const list = await request1(
    `client?page=1&limit=500&sortBy=clientName:ASC`,
    {
      method: "GET",
    }
  );
  return list;
}

export async function removeRule(options?: { [key: string]: any }) {
  return request<Record<string, any>>("/api/rule", {
    method: "DELETE",
    ...(options || {}),
  });
}
