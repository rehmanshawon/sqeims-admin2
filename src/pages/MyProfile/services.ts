import { request } from "@umijs/max";
import request1 from "../../utils/request";
import queryString from "query-string";

// api for add AWS Email Gate Waysetting
export async function changePassword(body: any) {
  return request1(`user/change-password`, {
    method: "PATCH",
    data: body,
  });
}

// api for Get AWS Email Gate Waysetting
export async function getSettings(emailSettingKeys: any) {
  const param = queryString.stringify({ keys: emailSettingKeys });
  return request1(`setting/get-bulk?${param}`, {
    method: "GET",
  });
}

// templete

const titles = [
  "Alipay",
  "Angular",
  "Ant Design",
  "Ant Design Pro",
  "Bootstrap",
  "React",
  "Vue",
  "Webpack",
];
const avatars = [
  "https://gw.alipayobjects.com/zos/rmsportal/WdGqmHpayyMjiEhcKoVE.png", // Alipay
  "https://gw.alipayobjects.com/zos/rmsportal/zOsKZmFRdUtvpqCImOVY.png", // Angular
  "https://gw.alipayobjects.com/zos/rmsportal/dURIMkkrRFpPgTuzkwnB.png", // Ant Design
  "https://gw.alipayobjects.com/zos/rmsportal/sfjbOqnsXXJgNCjCzDBL.png", // Ant Design Pro
  "https://gw.alipayobjects.com/zos/rmsportal/siCrBXXhmvTQGWPNLBow.png", // Bootstrap
  "https://gw.alipayobjects.com/zos/rmsportal/kZzEzemZyKLKFsojXItE.png", // React
  "https://gw.alipayobjects.com/zos/rmsportal/ComBAopevLwENQdKWiIn.png", // Vue
  "https://gw.alipayobjects.com/zos/rmsportal/nxkuOJlFJuAUhzlMTCEe.png", // Webpack
];

export async function getCurrentUser(id: any) {
  return await request1(`user/my-profile/${id}`, {
    method: "GET",
  });

  // return {
  //   data: {
  //     name: "Skill Quotient",
  //     avatar:
  //       "https://gw.alipayobjects.com/zos/antfincdn/XAosXuNZyF/BiazfanxmamNRoxxVxka.png",
  //     userid: "00000001",
  //     email: "Skill@gmail.com",
  //     signature: "Skill Quotient",
  //     title: "Software Engineer",
  //     group: "IT Department - Malaysia",
  //     tags: [
  //       {
  //         key: "0",
  //         label: "SuperUser",
  //       },
  //     ],

  //     notifyCount: 12,
  //     unreadCount: 11,
  //     country: "Malaysia",
  //     geographic: {
  //       province: {
  //         label: "KL Sentral, ",
  //         key: "55000",
  //       },
  //       city: {
  //         label: " Kuala Lumpur, Malaysia",
  //         key: "330100",
  //       },
  //     },
  //     address: "KLCC",
  //     phone: "0752-268888888",
  //   },
  // };
}

export async function getCurrentUserDetails(id: any) {
  return await request1(`user/profile/${id}`, {
    method: "GET",
  });
}