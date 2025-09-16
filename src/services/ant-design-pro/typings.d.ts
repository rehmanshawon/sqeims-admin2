// @ts-ignore
/* eslint-disable */

declare namespace API {
  type CurrentUser = {
    firstName: string;
    lastName: string;
    email: string;
    phone: number;
    username: string;
    access: string;
    isEmailVerified: boolean;
    isPhoneVerified: boolean;
    employee: Array;
    permissions: permissions[];
    roleIds: any;
    departments: any[];
    roles: any[];
  };

  type Department = {
    id: number;
    name: string;
  };

  type permissions = {
    action: string;
    possession: string;
    resource: string;
  };

  type LoginResult = {
    status?: string;
    type?: string;
    currentAuthority?: string;
  };

  type PageParams = {
    current?: number;
    pageSize?: number;
  };

  // type RuleListItem = {
  //   key?: number;
  //   disabled?: boolean;
  //   href?: string;
  //   avatar?: string;
  //   name?: string;
  //   owner?: string;
  //   personal_email?: string;
  //   desc?: string;
  //   callNo?: number;
  //   status?: number;
  //   updatedAt?: string;
  //   createdAt?: string;
  //   progress?: number;
  // };

  type RuleListItem = {
    id: string | number;
    roles: any[];
    departments: Department[];
    firstName: string;
    lastName: string;
    email: string;
    phone: number;
    username: string;
    isEmailVerified: boolean;
    isPhoneVerified: boolean;
    status: string | boolean;
  };

  type AddUserItem = {
    first_name?: string;
    last_name?: string;
    personal_email?: string;
    password?: string;
    confirm_password?: string;
    phone_number?: string;
    user_name?: string;
  };

  type ClientItem = {
    id?: number;
    clientId?: string;
    clientName?: string;
    clientStatus?: string;
    status?: string;
  };

  type RuleList = {
    data?: RuleListItem[];
    /** 列表的内容总数 */
    total?: number;
    success?: boolean;
  };

  type FakeCaptcha = {
    code?: number;
    status?: string;
  };

  type LoginParams = {
    username?: string;
    password?: string;
    // autoLogin?: boolean;
    // type?: string;
  };

  type ErrorResponse = {
    /** 业务约定的错误码 */
    errorCode: string;
    /** 业务上的错误信息 */
    errorMessage?: string;
    /** 业务上的请求是否成功 */
    success?: boolean;
  };

  type NoticeIconList = {
    data?: NoticeIconItem[];
    /** 列表的内容总数 */
    total?: number;
    success?: boolean;
  };

  type NoticeIconItemType = "notification" | "message" | "event";

  type NoticeIconItem = {
    id?: string;
    extra?: string;
    key?: string;
    read?: boolean;
    avatar?: string;
    title?: string;
    status?: string;
    datetime?: string;
    description?: string;
    type?: NoticeIconItemType;
  };
}
