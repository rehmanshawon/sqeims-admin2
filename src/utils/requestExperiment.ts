import { request } from "@umijs/max";
import secureLocalStorage from "react-secure-storage";
import { getBaseUrl } from "./helper";

const request12 = (
  link?: any,
  params?: any,
  isAuthorized = null,
  noPrefix = null,
  header?: any
) => {
  let headers: any = {
    "Content-Type": "application/json; charset=utf-8",
  };
  header && (headers = { ...headers, ...header });

  let token = null;
  if (secureLocalStorage?.getItem("accessToken")) {
    token = secureLocalStorage.getItem("accessToken") as string;
  }
  token && (headers = { ...headers, ...{ Authorization: `Bearer ${token}` } });

  const config = {
    method: (params && params?.method) || "GET",
    url: link,
    // baseURL: server,
    baseURL: getBaseUrl() || "",
    data: (params && params.data) || "",
    params: (params && params.params) || "",
    headers: headers,
  };

  return request(config)
    .then((res) => {
      return res?.data;
    })
    .catch((err) => {
      console.log(err);
    });
};
export default request12;
