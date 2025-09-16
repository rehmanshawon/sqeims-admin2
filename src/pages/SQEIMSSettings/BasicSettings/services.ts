import queryString from "query-string";
import request1 from "../../../utils/request";

// api for add AWS Email Gate Waysetting
export async function addSettings(body: any) {
  return request1(`setting/set-bulk`, {
    method: "POST",
    data: body,
  });
}

// api for Get AWS Email Gate Waysetting
export async function getSettings(emailSettingKeys: any) {
  const param = queryString.stringify({ keys: emailSettingKeys });
  return request1(`setting/get-bulk?${param}`, {
    //=> /setting/get-bulk?
    method: "GET",
  });
}

export async function getTaxationToggle() {
  const response = await request1(
    "setting/get/module.settings.taxation.toggle",
    {
      method: "GET",
    }
  );
  return response;
}

export async function postTaxationToggle(body: any) {
  //console.log(body, "body");
  const response = await request1(
    "setting/set/module.settings.taxation.toggle",
    {
      method: "POST",
      data: body,
    }
  );
  return response;
}

export async function getClientName() {
  const response = await request1(
    "setting/get/application.settings.client.name",
    {
      method: "GET",
    }
  );
  return response;
}

export async function postClientName(body: any) {
  console.log(body, "body");
  const response = await request1(
    "setting/set/application.settings.client.name",
    {
      method: "POST",
      data: body,
    }
  );
  return response;
}

export async function getRateLimit() {
  const response = await request1(
    "setting/get/application.settings.rate.limit",
    {
      method: "GET",
    }
  );
  return response;
}

export async function postRateLimit(body: any) {
  //console.log(body, "body");
  const response = await request1(
    "setting/set/application.settings.rate.limit",
    {
      method: "POST",
      data: body,
    }
  );
  return response;
}

export async function countBySubmissionPeriod(dateRange: {
  startDate: string;
  endDate: string;
}) {
  const query = queryString.stringify(dateRange);
  const response = await request1(
    `invoice/count-by-submission-period?${query}`,
    {
      method: "GET",
    }
  );
  return response;
}
