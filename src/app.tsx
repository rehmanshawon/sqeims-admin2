import Footer from "@/components/Footer";
import RightContent from "@/components/RightContent";
import type { Settings as LayoutSettings } from "@ant-design/pro-components";
import type { RunTimeLayoutConfig } from "@umijs/max";
import { history } from "@umijs/max";
import { stringify } from "querystring";
import secureLocalStorage from "react-secure-storage";
import defaultSettings from "../config/defaultSettings";
import ClientName from "./components/ClientName";
import Exception from "./pages/403";
import { getClientName } from "./pages/SQEIMSSettings/BasicSettings/services";
import { errorConfig } from "./requestErrorConfig";

const loginPath = "/user/login";
const permissionLessPaths = [
  loginPath,
  "/user/forget-password",
  "/user/reset-password",
  "/user/saml/callback",
];

// /**
//  * @see  https://umijs.org/zh-CN/plugins/plugin-initial-state
//  * */
export async function getInitialState(): Promise<{
  settings?: Partial<LayoutSettings>;
  currentUser?: API.CurrentUser;
  permissions?: API.permissions;
  loading?: boolean;
  clientName?: string; // Include clientName in initial state
  fetchUserInfo?: () => Promise<API.CurrentUser | undefined>;
}> {
  const fetchUserInfo = async () => {
    try {
      const data = secureLocalStorage.getItem("userInfo") as string;
      const msg = data && JSON.parse(data);
      if (msg?.status && secureLocalStorage?.getItem("accessToken")) {
        // const response = await checkToken();
        // if (response?.statusCode == "200" || response?.message == "success") {
        return msg;
        // } else
        // history.push(loginPath);
      } else if (msg == null) {
        history.push(loginPath);
      }
    } catch (error) {
      history.push(loginPath);
    }
    return undefined;
  };
  // 如果不是登录页面，执行
  const { location } = history;
  if (!permissionLessPaths.find((p) => location.pathname.startsWith(p))) {
    const currentUser = await fetchUserInfo();

    // Fetch client name from database
    let clientName: string | undefined;
    try {
      const clientResponse = await getClientName();
      console.log(clientResponse);
      clientName = clientResponse; // Adjust access based on API response structure
    } catch (error) {
      console.error("Failed to load client name.", error);
    }
    // const permissions = currentUser?.permissions;
    return {
      fetchUserInfo,
      currentUser,
      clientName, // Include clientName in initial state
      // permissions,
      settings: defaultSettings,
    };
  }
  return {
    fetchUserInfo,
    settings: defaultSettings,
  };
}

// ProLayout 支持的api https://procomponents.ant.design/components/layout
export const layout: RunTimeLayoutConfig = ({
  initialState,
  setInitialState,
}) => {
  return {
    rightContentRender: () => <RightContent />,

    footerRender: () => <Footer />,
    // headerContentRender: () => <Logo />,
    onPageChange: () => {
      const { location } = history;

      const { search, pathname } = window.location;
      if (!initialState?.currentUser && location.pathname !== loginPath) {
        history.replace({
          pathname: loginPath,
          search: stringify({
            redirect: pathname + search,
          }),
        });
      }
    },

    menuHeaderRender: undefined,
    // 自定义 403 页面
    unAccessible: (
      <div>
        <Exception />
      </div>
    ),
    // 增加一个 loading 的状态
    childrenRender: (children: any) => {
      // if (initialState?.loading) return <PageLoading />;
      const org = initialState?.currentUser?.departments;
      console.log({ org });
      const clientNameFromDB =
        initialState?.clientName || "Skill Quotient Group";
      // const organizationName = org[0]?.name ? org?.name : "Skill Quotient Group";
      // return <><ClientName title={organizationName} />{children}
      return (
        <>
          <ClientName title={clientNameFromDB} />
          {children}
        </>
      );
    },
    ...initialState?.settings,
  };
};

/**
 * @name request 配置，可以配置错误处理
 * 它基于 axios 和 ahooks 的 useRequest 提供了一套统一的网络请求和错误处理方案。
 * @doc https://umijs.org/docs/max/request#配置
 */
export const request = {
  ...errorConfig,
};
