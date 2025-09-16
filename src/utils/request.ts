// import { server } from "@config";
// import { getCookie } from "@utils";
import { history } from "@umijs/max";
import { message } from "antd";
import axios from "axios";
import secureLocalStorage from "react-secure-storage";
import { getBaseUrl } from "./helper";
const loginPath = "/user/login";

const codeMessage: any = {
  200: "The server successfully returned the requested data. ",
  201: " New or modified data is successful. ",
  202: " A request has entered the background queue (asynchronous task). ",
  204: " Delete data successfully. ",
  400: " The request was sent with an error, and the server did not perform operations to create or modify data. ",
  401: "The user does not have permission (invalid token or username, password is incorrect). ",
  403: " User is authorized, but access is forbidden. ",
  404: " The request was made for a record that does not exist and the server did not operate. ",
  406: " The format of the request is not available. ",
  410: "The requested resource was permanently deleted and will not be obtained again. ",
  422: " A validation error occurred while creating an object. ",
  500: "The server has an error, please check the server. ",
  502: " Gateway error. ",
  503: "The service is unavailable, the server is temporarily overloaded or maintained. ",
  504: "The gateway timed out. ",
  ECONNREFUSED: "Error: connect ECONNREFUSED",
};

export const loginRequest = (url?: any, params?: any) => {
  const axiosConfig = {
    method: (params && params.method) || "GET",
    url,
    baseURL: getBaseUrl(),
    data: (params && params.data) || "",
    params: (params && params.params) || "",
    headers: params.headers,
  };
  return axios(axiosConfig)
    .then((res) => {
      return res?.data ? res.data : res;
    })
    .catch((error) => {
      if (error.response?.data) {
        return error?.response?.data;
      } else {
        return {
          errCode: "EE900",
          errMsg: "Unknown Error",
        };
      }
    });
};

const request1 = (
  link?: string,
  params?: any,
  isAuthorized = null,
  noPrefix = null,
  header?: any
) => {
  let headers: any = {
    "Content-Type": params?.headers?.ContentType
      ? params?.headers?.ContentType
      : "application/json; charset=utf-8",
  };
  header && (headers = { ...headers, ...header });

  let token = null;
  let tokenValidTime = null;
  if (secureLocalStorage?.getItem("accessToken")) {
    token = secureLocalStorage.getItem("accessToken");
    tokenValidTime = secureLocalStorage.getItem("accessTokenValidTime");
  }

  token && (headers = { ...headers, ...{ Authorization: `Bearer ${token}` } });
  let requestQueryString = { ...params?.params };
  if (requestQueryString?.current) delete requestQueryString.current;
  const axiosConfig = {
    method: (params && params?.method) || "GET",
    responseType: params?.responseType,
    url: `${getBaseUrl()}/${link}`,
    baseURL: getBaseUrl(),
    data: (params && params.data) || "",
    params: requestQueryString,
    headers: headers,
  };
  return axios(axiosConfig)
    .then((res) => {
      return res?.data;
    })
    .catch((error) => {
      if (error.response?.data) {
        if (
          error.response.data.statusCode == "400" ||
          error.response.code == "ERR_BAD_REQUEST"
        )
          history.push("/user/login");

        if (
          error.response.data.statusCode == "401" ||
          error.response.code == "ERR_BAD_REQUEST"
        )
          history.push("/user/login");

        if (error.response.data.statusCode == "401")
          history.push("/user/login");
        else if (error.response.data.statusCode == "403") history.push("/403");
        else if (error.response.data.statusCode == "500") history.push("/500");
        else if (error.response.data.statusCode == "404") history.push("/404");
        //throw new Error(codeMessage[error?.response?.data?.statusCode]);
        return error?.response?.data; /*Thrown error by mahadee */
      } else if (error.request) {
        if (error?.code == "ERR_NETWORK" || error.code == "ERR_BAD_RESPONSE") {
          //api server not connected
          if (error?.message == "Network Error") {
            message.error(error?.message);
          } else {
            history.push("/500");
          }
        }
        if (!error.hasOwnProperty("errno") || !error.hasOwnProperty("code")) {
          return {
            errCode: "Unknown",
            errMsg: codeMessage["ECONNREFUSED"],
          };
        }
        return {
          errCode: error?.code,
          //@ts-ignore
          errMsg: codeMessage[error?.response?.data?.statusCode],
        };
      } else {
        if (typeof document !== "undefined") {
          return {
            errCode: "EE900",
            errMsg: "Unknown Error",
          };
        }
      }
      return false;
    });
};
export const requestForBufferPdf = (
  link?: string,
  params?: any,
  isAuthorized = null,
  noPrefix = null,
  header?: any
) => {
  let headers: any = {
    "Content-Type": params?.headers?.ContentType
      ? params?.headers?.ContentType
      : "application/json; charset=utf-8",
  };
  header && (headers = { ...headers, ...header });

  let token = null;
  let tokenValidTime = null;
  if (secureLocalStorage?.getItem("accessToken")) {
    token = secureLocalStorage.getItem("accessToken");
    tokenValidTime = secureLocalStorage.getItem("accessTokenValidTime");
  }

  token && (headers = { ...headers, ...{ Authorization: `Bearer ${token}` } });
  let requestQueryString = { ...params?.params };
  if (requestQueryString?.current) delete requestQueryString.current;
  const axiosConfig = {
    method: (params && params?.method) || "GET",
    responseType: params?.responseType,
    url: `${getBaseUrl()}/${link}`,
    baseURL: getBaseUrl(),
    data: (params && params.data) || "",
    params: requestQueryString,
    headers: headers,
  };
  return axios(axiosConfig)
    .then((res) => {
      return res;
    })
    .catch((error) => {
      if (error.response?.data) {
        if (
          error.response.data.statusCode == "400" ||
          error.response.code == "ERR_BAD_REQUEST"
        )
          history.push("/user/login");

        if (
          error.response.data.statusCode == "401" ||
          error.response.code == "ERR_BAD_REQUEST"
        )
          history.push("/user/login");

        if (error.response.data.statusCode == "401")
          history.push("/user/login");
        else if (error.response.data.statusCode == "403") history.push("/403");
        else if (error.response.data.statusCode == "500") history.push("/500");
        else if (error.response.data.statusCode == "404") history.push("/404");
        //throw new Error(codeMessage[error?.response?.data?.statusCode]);
        return error?.response?.data; /*Thrown error by mahadee */
      } else if (error.request) {
        if (error?.code == "ERR_NETWORK" || error.code == "ERR_BAD_RESPONSE") {
          //api server not connected
          if (error?.message == "Network Error") {
            message.error(error?.message);
          } else {
            history.push("/500");
          }
        }
        if (!error.hasOwnProperty("errno") || !error.hasOwnProperty("code")) {
          return {
            errCode: "Unknown",
            errMsg: codeMessage["ECONNREFUSED"],
          };
        }
        return {
          errCode: error?.code,
          //@ts-ignore
          errMsg: codeMessage[error?.response?.data?.statusCode],
        };
      } else {
        if (typeof document !== "undefined") {
          return {
            errCode: "EE900",
            errMsg: "Unknown Error",
          };
        }
      }
      return false;
    });
};

axios.interceptors.request.use(
  function (config) {
    // Do something before request is sent
    return config;
  },
  function (error) {
    // Do something with request error
    return Promise.reject(error);
  }
);

// Add a response interceptor
axios.interceptors.response.use(
  function (response) {
    // Do something with response data
    return response;
  },
  function (error) {
    // Do something with response error
    return Promise.reject(error);
  }
);

export default request1;
