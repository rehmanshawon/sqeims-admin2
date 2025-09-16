import { getUserNameByIdApi } from "@/pages/Users/service";

export const stringSplitBy = (
  str: string,
  separator: string,
  timesheetStatus?: string
) => {
  if (str !== null) {
    const splitData = str.split(separator);
    return splitData[splitData.length - 1];
  } else if (timesheetStatus) {
    return timesheetStatus;
  } else return "";
};

export const getNameByIds = async (ids: any[]) => {
  try {
    // getNameByIds(ids).then((res) => {
    //   console.log(res);
    // });
    const userFullName = await getUserNameByIdApi(ids);
    return userFullName;
  } catch (e) {
    return false;
  }
};

export const getBaseUrl = () => {
  return API_BASE_URL.endsWith('/') ? API_BASE_URL.slice(0, -1) : API_BASE_URL;
};
