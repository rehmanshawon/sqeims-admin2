import request1 from "@/utils/request";

export async function getDashboardIRBMInvStatePIChartAPI(params?: any) {
  const data = await request1(`dashboard/perfIRBMinvoiceTotalSent/pi`, {
    method: "GET",
    ...params.param,
    params: {
      ...params?.param?.eInvoiceDateParam,
      ...params?.param?.receivedDateParam,
      ...params?.param?.issuanceDateParam,
      ...params?.param?.departmentParam,
    },
  });
  return data;
}

export async function getDashboardIRBMInvStateStackChartAPI(params?: any) {
  const data = await request1(`dashboard/perfIRBMinvoiceTotalSent/stack`, {
    method: "GET",
    ...params.param,
    params: {
      ...params?.param?.eInvoiceDateParam,
      ...params?.param?.receivedDateParam,
      ...params?.param?.issuanceDateParam,
      ...params?.param?.departmentParam,
    },
  });
  return data;
}
export async function getDashboardInvRecStatePIChartAPI(params?: any) {
  let URL = `dashboard/perfInvoiceTotalRecev/pi`;
  const data = await request1(URL, {
    method: "GET",
    ...params.param,
    params: {
      ...params?.param?.eInvoiceDateParam,
      ...params?.param?.receivedDateParam,
      ...params?.param?.issuanceDateParam,
      ...params?.param?.departmentParam,
    },
  });
  return data;
}

export async function getDashboardInvRecStateStackChartAPI(params?: any) {
  console.log(params, "any");
  const data = await request1(`dashboard/perfInvoiceTotalRecev/stack`, {
    method: "GET",
    ...params.param,
    params: {
      ...params?.param?.eInvoiceDateParam,
      ...params?.param?.receivedDateParam,
      ...params?.param?.issuanceDateParam,
      ...params?.param?.departmentParam,
    },
  });
  return data;
}
