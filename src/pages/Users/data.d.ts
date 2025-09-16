export type Member = {
  avatar: string;
  name: string;
  id: string;
};

export type UserCreateDto = {
  firstName: string;
  lastName: string;
  email: string;
  phone: number;
  status: string;
  roles: any[];
  departments: any[];
};

export type BasicListItemDataType = {
  id: string;
  owner: string;
  title: string;
  personal_email: string;
  phone: number;
  avatar: string;
  cover: string;
  status: "normal" | "exception" | "active" | "success";
  percent: number;
  logo: string;
  href: string;
  body?: any;
  updatedAt: number;
  createdAt: number;
  subDescription: string;
  description: string;
  activeUser: number;
  newUser: number;
  star: number;
  like: number;
  message: number;
  content: string;
  members: Member[];
};
