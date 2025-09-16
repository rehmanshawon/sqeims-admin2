import request1 from "@/utils/request";

// e-inoice list API
export async function getInvoiceList(params?: any, invoiceType?: any) {
  console.log(params, "params");
  let searchKey = params?.params?.keyword;
  if (params?.params?.keyword) {
    const keywords = params?.params?.keyword.split(" ");
    searchKey = keywords[0].trim() || keywords[keywords.length - 1].trim();
  }

  let URL = `invoice`;
  if (params?.invoiceType != "all") {
    URL = `invoice?filter.invoiceType.invoiceTypeExample=${params?.invoiceType}`;
  }
  const data = await request1(URL, {
    method: "GET",
    ...params.params,
    params: {
      ...params?.params,
      page: params?.params?.current,
      limit: params?.params?.pageSize,
      search: searchKey,
    },
  });
  return { data: data };
}

export async function getInvoiceExcel(params: any) {
  let searchKey = params?.params?.keyword;
  if (params?.params?.keyword) {
    const keywords = params?.params?.keyword.split(" ");
    searchKey = keywords[0].trim() || keywords[keywords.length - 1].trim();
  }
  let URL = `invoice/excel`;
  if (params?.invoiceType && params?.invoiceType != "all") {
    URL = `invoice/excel?filter.invoiceType.invoiceTypeExample=${params?.invoiceType}`;
  }
  return await request1(URL, {
    method: "GET",
    responseType: "blob",
    headers: {
      ContentType:
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    },
    ...params.params,
    params: {
      ...params?.params,
      search: searchKey,
    },
  });
}

export async function getTotalReceivedInvoiceCount(params?: any) {
  const data = await request1(`invoice/all/total-received`, {
    method: "GET",
    params: {
      ...params,
    },
  });
  return data;
}

export async function getTotalValidatedInvoiceCount(params?: any) {
  const data = await request1(`invoice/all/total-validated`, {
    method: "GET",
    params: {
      ...params,
    },
  });
  return data;
}

export async function getInvoiceDetailWithError(uuid: string, year: string) {
  const requestUrl = `invoice/details/${encodeURIComponent(
    uuid
  )}?year=${encodeURIComponent(year)}`;
  console.log("Request URL:", requestUrl);

  try {
    const invoice = await request1(requestUrl, {
      method: "GET",
    });
    console.log("Response Invoice Data:", invoice);
    return invoice;
  } catch (error) {
    console.error("Error fetching invoice details:", error);
    throw error;
  }
}

export async function getAuditLogsDetails(uuid: string, year: string) {
  const requestUrl = `invoice/details/auditLogs/${encodeURIComponent(
    uuid
  )}?year=${encodeURIComponent(year)}`;
  console.log("Request URL:", requestUrl);

  try {
    const timelineDetails = await request1(requestUrl, {
      method: "GET",
    });
    console.log("Response Invoice Data:", timelineDetails);
    return timelineDetails;
  } catch (error) {
    console.error("Error fetching invoice details:", error);
    throw error;
  }
}

export async function getInvoiceTimeLine(uuid: string, year: string) {
  const requestUrl = `invoice/details/timeline/${encodeURIComponent(
    uuid
  )}?year=${encodeURIComponent(year)}`;
  console.log("Request URL:", requestUrl);

  try {
    const auditLogsDetails = await request1(requestUrl, {
      method: "GET",
    });
    console.log("Response Invoice Data:", auditLogsDetails);
    return auditLogsDetails;
  } catch (error) {
    console.error("Error fetching invoice details:", error);
    throw error;
  }
}

export async function getInvoiceErrors(uuid: string, year: string) {
  const requestUrl = `invoice/details/errors/${encodeURIComponent(
    uuid
  )}?year=${encodeURIComponent(year)}`;
  console.log("Request URL:", requestUrl);

  try {
    const auditLogsDetails = await request1(requestUrl, {
      method: "GET",
    });
    console.log("Response Invoice Data:", auditLogsDetails);
    return auditLogsDetails;
  } catch (error) {
    console.error("Error fetching invoice details:", error);
    throw error;
  }
}
