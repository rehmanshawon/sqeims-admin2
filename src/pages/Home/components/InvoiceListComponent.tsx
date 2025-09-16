import { isAllowed } from "@/access";
import { getDepartmentListApi } from "@/pages/AdminPanel/Departments/services";
import { IPermission } from "@/pages/MyProfile/data";
import { convertToDate, durationDate } from "@/utils/day-js";
import { dateFormat } from "@/utils/validators";
import type { ActionType, ProColumns } from "@ant-design/pro-components";
import { ProTable } from "@ant-design/pro-components";
import { useModel } from "@umijs/max";
import {
  Button,
  ConfigProvider,
  message,
  Tag,
  Tooltip,
  Typography,
} from "antd";
import enUS from "antd/lib/locale/en_US";
import dayjs from "dayjs";

import { getInvoiceTemplateData } from "@/pages/Invoice/service";
import { Progress } from "antd"; // Import the Progress component
import { FC, useEffect, useRef, useState } from "react";
import {
  countBySubmissionPeriod,
  getRateLimit,
} from "../../SQEIMSSettings/BasicSettings/services";
import { getInvoiceExcel, getInvoiceList } from "../service";
import InvoiceModal from "./invoice/shared/InvoiceModal";
interface ModelProps {
  loading?: boolean;
  setLoadingData: (values: any) => Promise<void>;
}

const InvoiceList: FC<ModelProps> = (props) => {
  const { loading, setLoadingData } = props;

  const getUrl = new URL(window.location.href);
  let newparams = new URLSearchParams(getUrl.search);

  const actionRef = useRef<ActionType>();
  const [invoiceData, setInvoiceData] = useState<any>();

  const [currentPage, setCurrentPage] = useState<any>(1);
  const [pageLimit, setPageLimit] = useState<any>(8);
  const [invoiceType, setInvoiceType] = useState<string>("all");
  const [invoiceKey, setInvoiceKey] = useState<string>("1");
  const [toolbarKey, setToolbarKey] = useState<string>("1");
  const done = false;
  const [defaultInvoiceType, setDefaultInvoiceType] = useState<any>(null);
  const [defaultStartDate, setDefaultStartDate] = useState<any>(null);
  const [defaultEndDate, setDefaultEndDate] = useState<any>(null);
  const [defaultInvoiceStartDate, setdefaultInvoiceStartDate] =
    useState<any>(null);
  const [defaultInvoiceEndDate, setdefaultInvoiceEndDate] = useState<any>(null);
  const [defaultIssueStartDate, setDefaultIssueStartDate] = useState<any>(null);
  const [defaultIssueEndDate, setDefaultIssueEndDate] = useState<any>(null);
  const [defaultStatus, setDefaultStatus] = useState<any>(null);
  const [defaultDepartment, setDefaultDepartment] = useState<any>("");
  const [searchInvoice, setSearchInvoice] = useState<any>(null);
  const [invoiceHTML, setInvoiceHTML] = useState<any>(null);
  const [invoiceHtmlShow, setInvoiceHtmlShow] = useState<any>(false);
  const [element, setElement] = useState<any>(null);
  const [allParams, setAllParams] = useState<any>(null);
  const [canReadDepartment, setCanReadDepartment] = useState<boolean>(false);
  const [canReadExportInvoice, setCanReadExportInvoice] =
    useState<boolean>(false);
  const { initialState } = useModel("@@initialState");
  const { currentUser } = initialState || {};
  const [year, setYear] = useState<any>(dayjs().year());
  const [dataAvailableForExport, setDataAvailableForExport] = useState(false);
  const [eInvoiceUUId, setEInvoiceUUID] = useState<string | null>(null);
  const [isSupperAdmin, setIsSupperAdmin] = useState<boolean>(false);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [isSystemAdmin, setIsSystemAdmin] = useState<boolean>(false);

  // State to track transaction usage
  const [totalTransactions, setTotalTransactions] = useState<number>(1000); // Example: total subscribed transactions
  const [processedTransactions, setProcessedTransactions] = useState<number>(0);

  // Fetch transaction data (replace with your API)
  const fetchTransactionUsage = async () => {
    try {
      const usage = await getRateLimit();
      console.log(usage);
      const submissionPeriod = usage?.submissionPeriod;
      const maxAllowedTransaction = usage?.maxAllowedTransaction;
      setTotalTransactions(maxAllowedTransaction);
      const dateRange = {
        startDate: submissionPeriod?.from,
        endDate: submissionPeriod?.to,
      };
      const response = await countBySubmissionPeriod(dateRange);
      setProcessedTransactions(response);
    } catch (error) {
      console.error("Error fetching transaction usage:", error);
    }
    // // Simulate a delay
    // await new Promise((resolve) => setTimeout(resolve, 1000));
    // // Update with mock data
    // setTotalTransactions(1000); // Mock total transactions
    // setProcessedTransactions(
    //   (prev) => (prev < 1000 ? prev + 20 : prev) // Increment mock processed transactions
    // );
  };

  useEffect(() => {
    fetchTransactionUsage();

    // Real-time updates (polling or WebSocket)
    const interval = setInterval(fetchTransactionUsage, 5000); // Poll every 5 seconds
    return () => clearInterval(interval);
  }, []);

  // Calculate usage percentage and color
  const usagePercentage = Math.min(
    (processedTransactions / totalTransactions) * 100,
    100
  );
  const progressColor =
    usagePercentage > 75 ? "red" : usagePercentage > 50 ? "yellow" : "green";

  const changePagiCount = (status: string) => {
    newparams.set("invoiceType", status.toString());
    newparams.set("page", "1");
    newparams.set("limit", "10");
    window.history.replaceState(
      {},
      "",
      `${window.location.pathname}?${newparams}`
    );
  };

  let locale = {
    emptyText: "Sorry... There is no invoice matching your search criteria.",
  };

  useEffect(() => {
    const canAccess = isAllowed(
      [{ action: "read", possession: "any", resource: "department" }],
      currentUser?.permissions as unknown as IPermission[]
    );
    setCanReadDepartment(canAccess);
  }, [currentUser?.email]);
  useEffect(() => {
    const canAccess = isAllowed(
      [{ action: "read", possession: "any", resource: "export_invoice" }],
      currentUser?.permissions as unknown as IPermission[]
    );
    setCanReadExportInvoice(canAccess);
  }, [currentUser?.email]);
  useEffect(() => {
    const systemAdmin = isAllowed(
      [{ action: "read", possession: "any", resource: "sq-system-admin" }],
      currentUser?.permissions as unknown as IPermission[]
    );
    setIsSystemAdmin(systemAdmin);
    const superAdmin = isAllowed(
      [{ action: "read", possession: "any", resource: "user-super-admin" }],
      currentUser?.permissions as unknown as IPermission[]
    );
    setIsSupperAdmin(superAdmin);
    const admin = isAllowed(
      [{ action: "read", possession: "any", resource: "user-admin" }],
      currentUser?.permissions as unknown as IPermission[]
    );
    setIsAdmin(admin);
  }, [currentUser?.permissions]);
  useEffect(() => {
    setLinkURL();
  }, []);

  const setLinkURL = () => {
    const invoiceTypeMappings: { [key: string]: string } = {
      all: "1",
      Invoice: "2",
      "Credit Note": "3",
      "Debit Note": "4",
      "Refund Note": "5",
      "Self-billed Invoice": "6",
      "Self-billed Credit Note": "7",
      "Self-billed Debit Note": "8",
      "Self-billed Refund Note": "9",
    };
    for (let p of newparams) {
      switch (p[0]) {
        case "filter.invoiceType.invoiceTypeCode":
          setInvoiceType(p[1]);
          setInvoiceKey(invoiceTypeMappings[p[1]] || "1");
          break;
        case "filter.status":
          setDefaultStatus(p[1]);
          break;
        case "page":
          setCurrentPage(p[1] ? parseInt(p[1]) : 1);
          break;
        case "limit":
          setPageLimit(p[1] ? parseInt(p[1]) : 8);
          break;
        case "keyword":
          setSearchInvoice(p[1]);
          break;
        default:
          window.history.replaceState({}, "", `${window.location.pathname}?`);
      }
    }
  };

  const getHtmlTemplate = async (uuid: any) => {
    const invoiceHtml = await getInvoiceTemplateData(uuid);
    setInvoiceHTML(invoiceHtml);
    setInvoiceHtmlShow(true);
  };

  const waitTime = (time: number) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(true);
        actionRef.current?.reload();
      }, time);
    });
  };

  const setURLRequest = (params: any, key: any, defaultValue: any) => {
    if (params[key]) {
      newparams.set(key?.toString(), params?.[key]?.toString());
    } else if (defaultValue) {
      newparams.set(key?.toString(), defaultValue.toString());
      params = {
        ...params,
        [key]: defaultValue,
      };
    } else if (
      (params[key] == undefined && !defaultValue) ||
      defaultValue == ""
    ) {
      newparams.delete(key.toString());
    }

    window.history.replaceState(
      {},
      "",
      `${window.location.pathname}?${newparams}`
    );
    setAllParams(params);
    return params;
  };

  const onChange = (key: any) => {
    if (key == 1) {
      setInvoiceType("all");
      changePagiCount("all");
      setDefaultInvoiceType("");
      setInvoiceKey("1");
      actionRef.current?.reload();
    } else if (key == 2) {
      setInvoiceType("Invoice");
      changePagiCount("Invoice");
      setDefaultInvoiceType("01");
      setInvoiceKey("2");
      waitTime(100);
    } else if (key == 3) {
      setInvoiceType("Credit Note");
      changePagiCount("Credit Note");
      setDefaultInvoiceType("02");
      setInvoiceKey("3");
      waitTime(100);
    } else if (key == 4) {
      setInvoiceType("Debit Note");
      changePagiCount("Debit Note");
      setDefaultInvoiceType("03");
      setInvoiceKey("4");
      waitTime(100);
    } else if (key == 5) {
      setInvoiceType("Refund Note");
      changePagiCount("Refund Note");
      setDefaultInvoiceType("04");
      setInvoiceKey("5");
      waitTime(100);
    } else if (key == 6) {
      setInvoiceType("Self-billed Invoice");
      changePagiCount("Self-billed Invoice");
      setDefaultInvoiceType("11");
      setInvoiceKey("6");
      waitTime(100);
    } else if (key == 7) {
      setInvoiceType("Self-billed Credit Note");
      changePagiCount("Self-billed Credit Note");
      setDefaultInvoiceType("12");
      setInvoiceKey("7");
      waitTime(100);
    } else if (key == 8) {
      setInvoiceType("Self-billed Debit Note");
      changePagiCount("Self-billed Debit Note");
      setDefaultInvoiceType("13");
      setInvoiceKey("8");
      waitTime(100);
    } else if (key == 9) {
      setInvoiceType("Self-billed Refund Note");
      changePagiCount("Self-billed Refund Note");
      setDefaultInvoiceType("14");
      setInvoiceKey("9");
      waitTime(100);
    } else {
      setInvoiceType("all");
      changePagiCount("all");
      setInvoiceKey("1");
      setDefaultInvoiceType("");
      waitTime(100);
    }
  };

  const disabledDate = (current: any) => {
    return current && current >= dayjs().add(1, "day").startOf("day");
  };

  const columns: ProColumns<any>[] = [
    {
      title: "E-Invoice No.",
      width: 200,
      hideInSearch: true,
      render: (dom, entity) => {
        const eInvoiceDate = entity.eInvoiceDate
          ? dayjs(entity.eInvoiceDate, "DD/MM/YYYY h:mm:ss a")
          : null;
        const year = eInvoiceDate ? eInvoiceDate.year() : "";

        // Encode the invoice number
        const encodedInvoiceUuid = encodeURIComponent(entity.uuid);

        return (
          <a
            href={`/invoice/view/${encodedInvoiceUuid}?year=${year}`}
            style={{ textTransform: "capitalize", cursor: "pointer" }}
            className="boldOnHover invoiceTableData"
          >
            {entity?.eInvoiceNo}
          </a>
        );
      },
    },
    {
      title: "Invoice date",
      dataIndex: "dateRange",
      valueType: "dateRange",
      hideInTable: true,
      fieldProps: {
        format: dateFormat(),
        disabledDate: disabledDate,
        placeholder: ["Start Date", "End Date"],
        value: [defaultStartDate, defaultEndDate],
        onChange: (i: any) => {
          if (i && i.length > 0) {
            const dateDuration = durationDate(i[0], i[1]);
            if (!dateDuration || dateDuration <= 365) {
              setDefaultStartDate(i[0]);
              setDefaultEndDate(i[1]);
            } else {
              setDefaultStartDate(null);
              setDefaultEndDate(null);
              message.error("Please select a timeframe within 12 months.");
            }
          } else if (i == null) {
            setDefaultStartDate(null);
            setDefaultEndDate(null);
          }
          actionRef.current?.reload();
        },
        picker: "date",
      },

      search: {
        transform: (value: (string | undefined)[]) => {
          return {
            "filter.eInvoiceDate": `$btw:${convertToDate(
              value[1]
            )},${convertToDate(value[1])}`,
          };
        },
      },
    },
    {
      title: "Received date",
      dataIndex: "dateRange",
      valueType: "dateRange",
      hideInTable: true,
      fieldProps: {
        format: dateFormat(),
        disabledDate: disabledDate,
        placeholder: ["Start Date", "End Date"],
        value: [defaultIssueStartDate, defaultIssueEndDate],
        onChange: (i: any) => {
          if (i && i.length > 0) {
            const dateDuration = durationDate(i[0], i[1]);
            if (!dateDuration || dateDuration <= 365) {
              setDefaultIssueStartDate(i[0]);
              setDefaultIssueEndDate(i[1]);
            } else {
              setDefaultIssueStartDate(null);
              setDefaultIssueEndDate(null);
              message.error("Please select a timeframe within 12 months.");
            }
          } else if (i == null) {
            setDefaultIssueStartDate(null);
            setDefaultIssueEndDate(null);
          }
          actionRef.current?.reload();
        },
        picker: "date",
      },

      search: {
        transform: (value: (string | undefined)[]) => {
          return {
            "filter.invoiceDate": `$btw:${convertToDate(
              value[1]
            )},${convertToDate(value[1])}`,
          };
        },
      },
    },
    {
      title: "Issuance date",
      dataIndex: "dateRange",
      valueType: "dateRange",
      hideInTable: true,
      fieldProps: {
        format: dateFormat(),
        disabledDate: disabledDate,
        placeholder: ["Start Date", "End Date"],
        value: [defaultInvoiceStartDate, defaultInvoiceEndDate],
        onChange: (i: any) => {
          if (i && i.length > 0) {
            const dateDuration = durationDate(i[0], i[1]);
            if (!dateDuration || dateDuration <= 365) {
              setdefaultInvoiceStartDate(i[0]);
              setdefaultInvoiceEndDate(i[1]);
            } else {
              setdefaultInvoiceStartDate(null);
              setdefaultInvoiceEndDate(null);
              message.error("Please select a timeframe within 12 months.");
            }
          } else if (i == null) {
            setdefaultInvoiceStartDate(null);
            setdefaultInvoiceEndDate(null);
          }
          actionRef.current?.reload();
        },
        picker: "date",
      },

      search: {
        transform: (value: (string | undefined)[]) => {
          return {
            "filter.invoiceDate": `$btw:${convertToDate(
              value[1]
            )},${convertToDate(value[1])}`,
          };
        },
      },
    },
    {
      title: "Invoice Date",
      width: 180,
      hideInSearch: true,
      sorter: (a, b) => a.eInvoiceDate - b.eInvoiceDate,
      render: (dom, entity) => {
        return (
          <Typography className="invoiceTableData">
            {entity?.eInvoiceDate}
            {/* {convertToDateAndTimewithSlash(entity?.eInvoiceDate)} */}
          </Typography>
        );
      },
    },
    {
      title: "Issuance Date",
      width: 180,
      hideInSearch: true,
      sorter: (a, b) => a.invoiceDate - b.invoiceDate,
      render: (dom, entity) => {
        return (
          <Typography className="invoiceTableData">
            {entity?.invoiceDate != ""
              ? entity?.invoiceDate //convertToDateAndTimewithSlash(entity?.invoiceDate)
              : ""}
          </Typography>
        );
      },
    },

    {
      title: "Type",
      width: 120,
      hideInSearch: true,
      render: (_, entity: any) => {
        return (
          <Typography
            style={{ textAlign: "left", textTransform: "capitalize" }}
          >
            {entity?.invoiceType?.invoiceTypeExample || " "}
            {entity?.isSelfInvoice == 1 && (
              <Tag
                color={"processing"}
                style={{ textTransform: "capitalize", marginLeft: "8px" }}
              >
                Self-billed
              </Tag>
            )}
            {entity?.isConsolidated && (
              <Tag
                color={"magenta"}
                style={{ textTransform: "capitalize", marginLeft: "8px" }}
              >
                Consolidated
              </Tag>
            )}
          </Typography>
        );
      },
    },

    {
      title: "Status",
      width: 120,
      align: "left",
      render: (_, entity: any) => {
        let statusBTNColor = "processing";
        let label = entity?.validationStatus;

        if (entity?.validationStatus == "received") {
          statusBTNColor = "#77E4C7";
          label = "Received";
        } else if (entity?.validationStatus == "failed") {
          statusBTNColor = "#F90";
          label = "Failed";
        } else if (entity?.validationStatus == "passed") {
          statusBTNColor = "#4FA5FF";
          label = "Passed";
        } else if (entity?.validationStatus == "requested") {
          statusBTNColor = "#4FA5FF";
          label = "Passed";
        } else if (entity?.validationStatus == "submitted") {
          statusBTNColor = "#FFC93D";
          label = "Submitted";
        } else if (entity?.validationStatus == "validated") {
          statusBTNColor = "#77E4C7";
          label = "Validated";
        } else if (entity?.validationStatus == "invalid") {
          statusBTNColor = "#F6514D";
          label = "Invalid";
        } else if (entity?.validationStatus == "cancelled") {
          statusBTNColor = "#504C4C";
          label = "Cancelled";
        } else if (entity?.validationStatus == "rejected") {
          statusBTNColor = "#888888";
          label = "Rejected";
        } else if (entity?.validationStatus == "accepted") {
          statusBTNColor = "#744299";
          label = "Accepted";
        } else {
          statusBTNColor = "";
          label = "";
        }
        return (
          <div className="invoiceTableData" style={{ textAlign: "left" }}>
            <Tag
              color={statusBTNColor}
              style={{
                height: "16px",
                width: "16px",
                backgroundColor: `${statusBTNColor}`,
                borderRadius: "50%",
                display: "inline-block",
                float: "left",
              }}
            />
            <b style={{ marginTop: "-4px", float: "left" }}>{label}</b>
          </div>
        );
      },
      request: async () => {
        return [
          { label: "Failed", value: "failed" },
          { label: "Passed", value: "passed" },
          { label: "Rejected", value: "rejected" },
          { label: "Submitted", value: "submitted" },
          { label: "Invalid", value: "invalid" },
          { label: "Validated", value: "validated" },
          { label: "Cancelled", value: "cancelled" },
          { label: "Accepted", value: "accepted" },
        ];
      },
      valueType: "select",
      fieldProps: {
        placeholder: "Select Status",
        value: defaultStatus,
        onChange: (i: any) => {
          setDefaultStatus(i);
          actionRef?.current?.reload();
        },
      },
    },
    {
      title: "Entity",
      width: 180,
      dataIndex: "filter.department.id",
      hideInForm: false,
      hideInTable: !canReadDepartment,
      hideInSearch: !canReadDepartment,
      valueType: "select",
      request: async () => {
        if (!canReadDepartment) {
          return [];
        }
        return await getDepartmentListApi().then(
          (res: {
            data: {
              id: any;
              name: string;
            }[];
          }) => {
            const allDepartments: any =
              !isSupperAdmin && !isSystemAdmin
                ? currentUser?.departments
                : res.data;
            let departments = allDepartments.map(
              (items: { id: any; name: string }) => ({
                label: items?.name,
                value: items?.id,
                key: items?.id,
              })
            );
            return [
              {
                label: "All",
                value: "",
                key: "",
              },
              ...departments,
            ];
          }
        );
      },
      fieldProps: {
        placeholder: "Select entity",
        value: defaultDepartment,
        onChange: (i: any) => {
          setDefaultDepartment(i);
          actionRef?.current?.reload();
        },
      },
      render: (_, record) => <>{record?.department?.name}</>,
    },
    {
      title: "View",
      className: "invoiceTableData",
      dataIndex: "option",
      valueType: "option",
      align: "center",
      width: 85,
      render: (entity, record: any) => {
        return [
          // <Tooltip placement="topRight" title="View Invoice details">
          //   <Button
          //     data-testid="details"
          //     type="link"
          //     icon={<EyeOutlined style={{ fontSize: "18px" }} />}
          //     onClick={() => {
          //       history.push(`/invoice/view/${record.eInvoiceNo}?year=${year}`);
          //     }}
          //   />
          // </Tooltip>,
          (record?.validationStatus == "validated" ||
            record?.validationStatus == "accepted") && (
            <Tooltip placement="bottom" title="View PDF Invoice">
              <div style={{ justifyContent: "flex-end" }}>
                <Button
                  onClick={() => {
                    getHtmlTemplate(record?.invoiceUuid);
                    setEInvoiceUUID(record?.invoiceUuid);
                  }}
                  style={{
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <img src="/icons/pdf.svg" alt="*" />
                </Button>
              </div>
            </Tooltip>
          ),
        ];
      },
    },
  ];

  return (
    <ConfigProvider locale={enUS}>
      <InvoiceModal
        loading={loading}
        show={invoiceHtmlShow}
        invoiceHTML={invoiceHTML}
        invoice={eInvoiceUUId}
        onFinish={async () => {
          setInvoiceHtmlShow(false);
        }}
        onCancel={() => {
          close();
          setInvoiceHtmlShow(false);
        }}
      />

      <ProTable
        className="invoice-list"
        locale={locale}
        actionRef={actionRef}
        columns={columns}
        tableClassName="sqTableHeader"
        scroll={{ x: true }}
        rowKey="id"
        search={{
          className: "sqInvoiceListFilter",
          layout: "vertical",
          resetText: "Reset",
          optionRender: (searchConfig) => {
            return [
              <Button
                htmlType="button"
                size="middle"
                className="sqBtnReset"
                onClick={() => {
                  setDefaultStatus(null);
                  setDefaultStartDate(null);
                  setDefaultEndDate(null);
                  setdefaultInvoiceStartDate(null);
                  setdefaultInvoiceEndDate(null);
                  setDefaultIssueStartDate(null);
                  setDefaultIssueEndDate(null);
                  setDefaultDepartment("");
                  setCurrentPage(1);
                  setPageLimit(8);
                  setDefaultInvoiceType("");

                  setToolbarKey("1");
                  searchConfig?.form?.resetFields();
                  searchConfig?.form?.submit();
                  actionRef.current?.reloadAndRest?.();
                }}
                key="reset"
              >
                Reset
              </Button>,
              <>
                {canReadExportInvoice && (
                  <Button
                    htmlType="button"
                    type="primary"
                    size="middle"
                    style={{
                      height: "40px",
                      width: "110px",
                      fontWeight: "bold",
                      color: dataAvailableForExport ? undefined : "#8d8d8d",
                    }}
                    onClick={async () => {
                      try {
                        const params: any = allParams;
                        if (
                          !defaultStartDate &&
                          params["filter.eInvoiceDate"]
                        ) {
                          params["filter.eInvoiceDate"] = undefined;
                        }
                        const response = await getInvoiceExcel({
                          params,
                          invoiceType,
                        });
                        try {
                          const error = JSON.parse(await response.text());
                          message.error(
                            error?.message || "Internal server error"
                          );
                        } catch {
                          const blob = new Blob([response], {
                            type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                          });
                          const url = URL.createObjectURL(blob);
                          window.open(url, "_blank");
                        }
                      } catch (error) {
                        console.log(error);
                      }
                    }}
                    disabled={!dataAvailableForExport}
                    key="submit"
                  >
                    <img
                      src={
                        !dataAvailableForExport
                          ? "/icons/xlsx2.svg"
                          : "/icons/xlsx.svg"
                      }
                      alt=""
                      style={{ marginRight: "4px" }}
                    />{" "}
                    Export
                  </Button>
                )}
              </>,
            ];
          },
        }}
        cardProps={false}
        options={{
          setting: false,
          reloadIcon: false,
          density: false,
          fullScreen: false,
          search: {
            placeholder: "Search by e-invoice No.",
            width: 443,
            value: searchInvoice,
            onChange(e: any) {
              setSearchInvoice(e.target.value);
              actionRef.current?.reload();
            },
            allowClear: true,
          },
          reload: false,
        }}
        request={async (params) => {
          params.current && newparams.set("page", params.current?.toString());
          params.pageSize &&
            newparams.set("limit", params.pageSize?.toString());
          params = setURLRequest(params, "keyword", searchInvoice);
          params = setURLRequest(
            params,
            "filter.eInvoiceStatus",
            defaultStatus
          );
          params = setURLRequest(
            params,
            "filter.department.id",
            defaultDepartment
          );
          if (defaultIssueStartDate !== null && defaultIssueEndDate !== null) {
            params = setURLRequest(
              params,
              "filter.issueDate",
              `$btw:${defaultIssueStartDate?.format(
                "YYYY-MM-DD"
              )},${defaultIssueEndDate?.format("YYYY-MM-DD")}`
            );
          } else {
            const currentDate = dayjs();
            // Calculate the first day of the previous month
            const firstDayOfPreviousMonth = currentDate
              .set("month", 0)
              .set("date", 1);
            console.log(firstDayOfPreviousMonth);
            // if(params['keyword']===undefined || params['keyword'] == ''){
            //   params = setURLRequest(
            //     params,
            //     "filter.issueDate",
            //     `$btw:${firstDayOfPreviousMonth.format(
            //       "YYYY-DD-MM"
            //     )},${currentDate.format("YYYY-MM-DD")}`
            //   );
            // }
          }
          if (defaultStartDate !== null && defaultEndDate !== null) {
            params = setURLRequest(
              params,
              "filter.eInvoiceDate",
              `$btw:${defaultStartDate?.format(
                "YYYY-MM-DD"
              )},${defaultEndDate?.format("YYYY-MM-DD")}`
            );
          }
          if (defaultInvoiceStartDate && defaultInvoiceEndDate) {
            params = setURLRequest(
              params,
              "filter.invoiceDate",
              `$btw:${defaultInvoiceStartDate?.format(
                "YYYY-MM-DD"
              )},${defaultInvoiceEndDate?.format("YYYY-MM-DD")}`
            );
          }
          //filter
          params = setURLRequest(
            params,
            "filter.invoiceType.invoiceTypeCode",
            defaultInvoiceType
          );
          window.history.replaceState(
            {},
            "",
            `${window.location.pathname}?${newparams}`
          );

          return await getInvoiceList({ params, invoiceType }).then(
            (res: any) => {
              setInvoiceData(res.data);
              setLoadingData(false);
              setDataAvailableForExport((res?.data?.meta?.totalItems ?? 0) > 0);
              return res.data;
            }
          );
        }}
        toolbar={{
          className: "sqTableToolbar",
          menu: {
            type: "tab",
            activeKey: toolbarKey,

            items: [
              {
                label: "All",
                key: "1",
              },
              {
                label: "Invoice",
                key: "2",
              },
              {
                key: "3",
                label: <span>Credit Note</span>,
              },
              {
                key: "4",
                label: <span>Debit Note</span>,
              },
              {
                key: "5",
                label: <span>Refund Note</span>,
              },
              {
                key: "6",
                label: <span>Self-billed Invoice</span>,
              },
              {
                key: "7",
                label: <span>Self-billed Credit Note</span>,
              },
              {
                key: "8",
                label: <span>Self-billed Debit Note</span>,
              },
              {
                key: "9",
                label: <span>Self-billed Refund Note</span>,
              },
            ],

            onChange: (activeKey: any) => {
              setToolbarKey(activeKey);
              onChange(activeKey);
            },
          },
        }}
        pagination={{
          total: invoiceData?.meta?.totalItems,
          showSizeChanger: true,
          pageSize: pageLimit,
          pageSizeOptions: [8, 16, 32],
          current: currentPage,
          defaultCurrent: 1,
          onChange(page, pageSize) {
            setCurrentPage(page);
            setPageLimit(pageSize);
          },
          onShowSizeChange(current: number, size: number) {
            setCurrentPage(current);
            setPageLimit(size);
          },
          showTotal: (total, range) => (
            <div style={{ display: "flex", alignItems: "center" }}>
              {/* Progress Bar */}
              <div style={{ marginRight: "416px", width: "200px" }}>
                <Progress
                  percent={Math.round(usagePercentage)}
                  status="active"
                  strokeColor={progressColor}
                  format={(percent) =>
                    `${processedTransactions} of ${totalTransactions} transactions processed`
                  }
                />
              </div>
              <div>
                {`Showing ${range[0]}-${range[1]} of ${total} total items`}
              </div>
            </div>
          ),
        }}
      />
    </ConfigProvider>
  );
};

export default InvoiceList;
