export type tabKeyType = "personal" | "employment" | "compensation";
export interface TagType {
  key: string;
  label: string;
  title: string;
}

export type CurrentUser = {
  name: string;
  avatar: string;
  userid: string;
  notice: NoticeType[];
  email: string;
  signature: string;
  title: string;
  group: string;
  tags: TagType[];
  notifyCount: number;
  unreadCount: number;
  country: string;
  geographic: GeographicType;
  address: string;
  phone: string;
};

export interface IPermission {
  resource: string;
  action: string;
  possession: string;
}
