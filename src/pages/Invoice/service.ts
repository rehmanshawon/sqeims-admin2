import secureLocalStorage from "react-secure-storage";
import request1, { requestForBufferPdf } from "../../utils/request";

const authToken = secureLocalStorage.getItem("accessToken");

//create Asset Acquisition
export async function uploadExcelInvoiceFile(data: any) {
  return request1(`invoice/excel`, {
    data: data,
    method: "POST",
    headers: {
      ContentType: "multipart/form-data",
    },
  });
}

// Download invoice template

//get invoice template for download
export async function getInvoiceTemplateForDownload(invoiceId: any) {
  return requestForBufferPdf(`invoice/get-invoice-pdf/${invoiceId}`, {
    method: "GET",
    responseType: "blob",
    // headers: {
    //   ContentType: "application/pdf",
    // },
  });
}

//get invoice template
export async function getInvoiceTemplateData(invoiceId: any) {
  return request1(`invoice/get-invoice-template-data/${invoiceId}`, {
    method: "GET",
    headers: {
      ContentType: "multipart/form-data",
    },
  });
}

export async function cancelInvoice(data: any) {
  return request1(`invoice/cancel`, {
    data,
    method: "POST",
  });
}

//create Asset Acquisition
export async function createAssetAcquisition(data: any) {
  return request1(`asset`, {
    data: data,
    method: "POST",
    headers: {
      ContentType: "multipart/form-data",
    },
  });
}

//update Asset Acquisition
export async function updateAssetAcquisition(data: any, id: any) {
  return request1(`asset/${id}`, {
    data: data,
    method: "PUT",
    headers: {
      ContentType: "multipart/form-data",
    },
  });
}

//create Asset Allocation
export async function createAssetAllocation(data: any) {
  return request1(`asset/allocation`, {
    data: data,
    method: "POST",
    headers: {
      ContentType: "multipart/form-data",
    },
  });
}

//create Asset Allocation
export async function createBulkAssetAllocation(data: any) {
  return request1(`asset/bulk-allocation`, {
    data: data,
    method: "POST",
  });
}

//create Asset type
export async function createAssetType(data: { [key: string]: any }) {
  return request1(`assetType`, {
    data,
    method: "POST",
    headers: {
      Authorization: "Bearer" + " " + authToken,
    },
  });
}

// update asset type
export async function updateAssetType(data: any, id: any) {
  return await request1(`assetType/${id}`, {
    data,
    method: "PUT",
  });
}

// Asset List
export async function getAssetTypeList(params: any) {
  let keywords = params?.params?.keyword;
  // let splitKeyWord = keywords.split(" ");
  // console.log(splitKeyWord);
  return await request1(`assetType?sortBy=id:DESC`, {
    method: "GET",
    ...params.params,
    params: {
      ...params.params,
      page: params.params.current,
      limit: params.params.pageSize,
      search: params?.params?.keyword,
      // search:
      //   splitKeyWord[0] == " "
      //     ? splitKeyWord[0].trim() ||
      //       splitKeyWord[splitKeyWord.length - 1].trim()
      //     : keywords,
    },
  });
}

// Asset  List dropdown
export async function getAssetDropdownList(
  keyword?: any,
  status?: string,
  id?: string | number
) {
  let api = "";
  if (status === "allocated") {
    api = `asset?&filter.assetStatus=allocated&sortBy=id:DESC`;
  } else {
    api = `asset?&filter.assetStatus=acquired&filter.assetStatus=deallocated&sortBy=id:DESC`;
  }
  return await request1(api, {
    method: "GET",
    params: {
      search: keyword,
    },
  });
}

// Asset Type List dropdown
export async function getAssetTypeDropdownList(keyword: any) {
  return await request1(`assetType?sortBy=id:DESC`, {
    method: "GET",
    params: {
      search: keyword,
    },
    headers: {
      Authorization: "Bearer" + " " + authToken,
    },
  });
}

// Asset Tittle List dropdown
export async function getAssetTittleDropdownList(keyword: any) {
  return await request1(`asset?sortBy=id:DESC`, {
    method: "GET",
    params: {
      search: keyword,
    },
    headers: {
      Authorization: "Bearer" + " " + authToken,
    },
  });
}

//get asset by Id
export async function getAssetTypeIdApi(id: string | number | undefined) {
  const list = await request1(`assetType/${id}`, {
    method: "GET",
  });
  return list;
}

// e-inoice list API
export async function getInvoiceList(params?: any, invoiceStatus?: any) {
  // let searchKey = params?.params?.keyword;
  // if (params?.params?.keyword) {
  //   const keywords = params?.params?.keyword.split(" ");
  //   searchKey = keywords[0].trim() || keywords[keywords.length - 1].trim();
  // } else {
  //   searchKey = params?.params?.keyword;
  // }
  ///invoice?invoiceStatus=${invoiceStatus}
  let URL = `invoice/tree-invoices`;
  const data = await request1(URL, {
    method: "GET",
    // ...params.params,
    // params: {
    //   ...params?.params,
    //   page: params?.params?.current,
    //   limit: params?.params?.pageSize,
    //   search: searchKey,
    // },
  });
  return { data: data };
}

// get asset by Id

export async function getInvoiceDetailByIdApi(id: string | number | undefined) {
  const list = await request1(`invoice/${id}`, {
    method: "GET",
  });
  return list;
}
// get asset asset allocation form by Id

export async function getAssetAllocationFormByIdApi(
  id: string | number | undefined
) {
  console.log(id);
  const list = await request1(`asset/getAllocationForm/${id}`, {
    method: "GET",
  });
  return list;
}

//delete asset inventory deleteAssetInventoryByApi

export async function deleteAssetInventoryByApi(id: any) {
  return await request1(`asset/${id}`, {
    method: "DELETE",
    data: {},
  });
}

//get by ID getInventoryByIdApi
export async function getInventoryByIdApi(id: any, assetStatus: any) {
  let URL = `asset/${id}?&sortBy=createdAt:ASC`;
  if (assetStatus != "all") {
    URL = `asset/${id}?filter.assetStatus=${assetStatus}&sortBy=createdAt:ASC`;
  } else URL = `asset?&sortBy=createdAt:ASC`;
  return await request1(URL, {
    method: "GET",
  });
}

// remove in future
export async function getWorkOrder(params: any) {
  // User List
  return await request1(`workorder?sortBy=createdAt:ASC`, {
    method: "GET",
    ...params.params,
    params: {
      ...params.params,
      page: params.params.current,
      limit: params.params.pageSize,
      search: params.params.keyword,
    },
    headers: {
      Authorization: "Bearer" + " " + authToken,
    },
  });
}

// Asset Deallocation

//create Asset Deallocation
export async function createAssetDeallocationApi(data: any) {
  return request1(`asset/deallocation`, {
    data: data,
    method: "POST",
  });
}

//create Asset Bulk Deallocation
export async function AssetBulkDeallocation(data: any) {
  return request1(`asset/bulk-deallocation`, {
    data: data,
    method: "POST",
  });
}

//get Asset allocation by Employee
export async function getAssetAllocationByEmployeeIdApi(
  employeeId: string | number
) {
  return request1(
    `asset/allocationsByEmployee/${employeeId}?filter.asset.assetStatus=allocated&sortBy=createdAt:ASC`,
    {
      method: "GET",
    }
  );
}

// asset disposition

// create asset disposition

export async function createAssetDisposalApi(data: any) {
  return request1(`asset/disposal`, {
    data: data,
    method: "POST",
  });
}
