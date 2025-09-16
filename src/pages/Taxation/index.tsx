import { isAllowed } from "@/access";

import { getDepartmentListApi } from "@/pages/AdminPanel/Departments/services";

import { IPermission } from "@/pages/MyProfile/data";

import { convertToDate, durationDate } from "@/utils/day-js";

import { dateFormat } from "@/utils/validators";

import type { ActionType, ProColumns } from "@ant-design/pro-components";

import { PageContainer, ProTable } from "@ant-design/pro-components";

import { useModel } from "@umijs/max";

import {

    Button,

    Card,

    Col,

    ConfigProvider,

    message,

    Row,

    Tag,

    Typography,

} from "antd";

import enUS from "antd/lib/locale/en_US";

import dayjs from "dayjs";

import { useEffect, useRef, useState } from "react";

import { getInvoiceExcel, getInvoiceList } from "../Home/service";

import InvoiceModal from "../Home/components/invoice/shared/InvoiceModal";

import style from "./taxation.less";
import { DualAxes } from '@ant-design/plots';


const Taxation = () => {

    const [loading, setLoadingData] = useState(false);



    const getUrl = new URL(window.location.href);

    let newparams = new URLSearchParams(getUrl.search);



    const actionRef = useRef<ActionType>();

    const [invoiceData, setInvoiceData] = useState<any>();



    const [currentPage, setCurrentPage] = useState<any>(1);

    const [pageLimit, setPageLimit] = useState<any>(8);

    const [invoiceType, setInvoiceType] = useState<string>("all");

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

    const [allParams, setAllParams] = useState<any>(null);

    const [canReadDepartment, setCanReadDepartment] = useState<boolean>(false);

    const [canReadExportInvoice, setCanReadExportInvoice] =

        useState<boolean>(false);

    const { initialState } = useModel("@@initialState");

    const { currentUser } = initialState || {};

    const [dataAvailableForExport, setDataAvailableForExport] = useState(false);

    const [eInvoiceUUId, setEInvoiceUUID] = useState<string | null>(null);

    const [isSupperAdmin, setIsSupperAdmin] = useState<boolean>(false);

    const [isSystemAdmin, setIsSystemAdmin] = useState<boolean>(false);

    const [taxTypeStatus, setTaxTypeStatus] = useState<string[]>([]); // State for Tax Type
    const [invoiceTypeStatus, setInvoiceTypeStatus] = useState<string[]>([]); // State for Invoice Type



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

    }, [currentUser?.permissions]);

    useEffect(() => {

        setLinkURL();

    }, []);



    const setLinkURL = () => {

        for (let p of newparams) {

            switch (p[0]) {

                case "filter.invoiceType.invoiceTypeCode":

                    setInvoiceType(p[1]);
                    setEInvoiceUUID("1")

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






    const disabledDate = (current: any) => {

        return current && current >= dayjs().add(1, "day").startOf("day");

    };



    const columns: ProColumns<any>[] = [

        {

            title: "Validation Date",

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
            title: "Invoice Type",
            width: 120,
            hideInTable: true,
            align: "left",
            request: async () => {
                return [
                    { label: "Invoice", value: "invoice" },
                    { label: "Credit Note", value: "credit note" },
                    { label: "Debit Note", value: "debit note" },
                    { label: "Refund Note", value: "refund note" },
                ];
            },
            valueType: "select",
            fieldProps: {
                placeholder: "Select Invoice Type",
                mode: 'multiple',
                value: invoiceTypeStatus,
                onChange: (i: any) => {
                    setInvoiceTypeStatus(i);
                },
            },
        },

        {

            title: "Entity",

            width: 180,

            dataIndex: "filter.department.id",

            hideInForm: false,

            hideInTable: true,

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
                mode: 'multiple',
                value: defaultDepartment,

                onChange: (i: any) => {

                    setDefaultDepartment(i);

                },

            },

            render: (_, record) => <>{record?.department?.name}</>,

        },
        {
            title: "Tax Type",
            width: 120,
            hideInTable: true,
            align: "left",
            request: async () => {
                return [
                    { label: "Sales Tax", value: "sales tax" },
                    { label: "Service Tax", value: "service tax" },
                    { label: "Tourism Tax", value: "tourism tax" },
                    { label: "High-Value Goods Tax", value: "high-value goods tax" },
                    { label: "Sales Tax On Low Value Goods", value: "sales tax on low value goods" },
                ];
            },
            valueType: "select",
            fieldProps: {
                placeholder: "Select Tax Type",
                mode: 'multiple',
                value: taxTypeStatus,
                onChange: (i: any) => {
                    setTaxTypeStatus(i);
                },
            },
        }
    ];


    const columnsTwo: ProColumns<any>[] = [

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

                const encodedInvoiceNo = encodeURIComponent(entity.eInvoiceNo);



                return (

                    <a

                        href={`/invoice/view/${encodedInvoiceNo}?year=${year}`}

                        style={{ textTransform: "capitalize", cursor: "pointer" }}

                        className="boldOnHover invoiceTableData"

                    >

                        {entity?.eInvoiceNo}

                    </a>

                );

            },

        },
        {

            title: "Invoice Type",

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

            title: "Entity",

            width: 180,

            dataIndex: "filter.department.id",

            hideInForm: false,

            hideInTable: !canReadDepartment,

            hideInSearch: true,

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
            title: "Validation Date",

            width: 180,

            hideInSearch: true,

            sorter: (a, b) => a.eInvoiceDate - b.eInvoiceDate,

            render: (dom, entity) => {
                return (

                    <Typography className="invoiceTableData">

                        {entity?.eInvoiceDate}

                    </Typography>

                );

            },

        },

        {

            title: "Tax Type",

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

            title: "Tax Rate",

            width: 120,

            align: "left",

            hideInSearch: true,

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

            title: "Tax Amount",

            width: 120,

            align: "left",

            hideInSearch: true,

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

    ];

    const data = [
        {
            type: 'Sales Tax',
            "Total Value": 199999,
            "No. of Invoices": 129999,
        },
        {
            type: 'Service Tax',
            "Total Value": 129999,
            "No. of Invoices": 99000,
        },
        {
            type: 'Tourism Tax',
            "Total Value": 99000,
            "No. of Invoices": 23999,
        },
        {
            type: 'High-Value Goods Tax',
            "Total Value": 23999,
            "No. of Invoices": 39888,
        },
        {
            type: 'Sales Tax on Low Value Goods Tax',
            "Total Value": 39888,
            "No. of Invoices": 23999,
        },
    ];

    const config = {
        data: [data, data],
        xField: "type",
        yField: ["Total Value", "No. of Invoices"],
        geometryOptions: [
            {
                geometry: "column", // Bar chart
                color: "#77E4C7",
                label: {
                    position: 'top', // Position label at the top of the bar
                    offset: 5, // Increase offset for more space
                    layout: [
                        { type: 'adjust-overlap' },
                        { type: 'limit-in-plot' },
                    ],
                    // Add label for bar chart
                    content: (item) => {
                        const numberFormat = new Intl.NumberFormat('en-US');
                        return `RM${numberFormat.format(item["Total Value"])}`;
                    },
                    style: {
                        fontSize: 14,
                        fontWeight: 'bold',
                        fill: '#504C4C', // Dark text for visibility
                    },
                },
            },
            {
                geometry: "line", // Line chart
                color: "#744299",
                lineStyle: {
                    lineWidth: 2,
                },
                smooth: true, // Make the line smooth
            },
        ],
        tooltip: {
            showMarkers: false, // Disable markers in tooltip
            formatter: (datum) => {
                const numberFormat1 = new Intl.NumberFormat('en-US'); // Formatting with commas
                return {
                    name: "No. of Invoices" in datum ? "No. of Invoices" : "Total Value",
                    value: "No. of Invoices" in datum ? `${numberFormat1.format(datum["No. of Invoices"])}` : `${numberFormat1.format(datum["Total Value"])}`,
                };
            },
        },
        yAxis: {
            "Total Value": {
                label: {
                    formatter: (value) => {
                        const numberFormat = new Intl.NumberFormat('en-US'); // Formatting with commas
                        return `${numberFormat.format(value)}`; // Format Total Value with commas
                    },
                },
                max: Math.max(...data.map((d) => d["Total Value"])) * 1.2, // Add some buffer space
                nice: true, // Make the scale nice
            }
        },
        xAxis: {
            label: {
                autoHide: false, // Prevents hiding labels
                style: {
                    fontSize: 11,
                    fontWeight: 'bold',
                },
                offset: 20, // Adds extra space between the labels and the axis
                formatter: (text) => {
                    // Wrap text into multiple lines (e.g., max two words per line)
                    const words = text.split(" ");
                    let result = "";
                    words.forEach((word, index) => {
                        result += word;
                        if ((index + 1) % 4 === 0 && index !== words.length - 1) {
                            result += "\n"; // Add a newline after every two words
                        } else {
                            result += " ";
                        }
                    });
                    return result.trim(); // Remove trailing spaces
                },
                line: {
                    style: {
                        stroke: '#ccc', // Optional: customize the axis line
                    },
                },
            },
        },
        legend: false, // Disable the legend
    };


    return (
        <PageContainer header={{ title: "Tax Analytics Dashboard", className: "sqPageHeader", }} >
            <Card>
                <ConfigProvider locale={enUS}>

                    <InvoiceModal

                        loading={loading}

                        show={invoiceHtmlShow}

                        invoiceHTML={invoiceHTML}

                        invoice={eInvoiceUUId}

                        onFinish={async () => {

                            setInvoiceHtmlShow(false);
                            setInvoiceHTML(false);

                        }}

                        onCancel={() => {

                            close();

                            setInvoiceHtmlShow(false);

                        }}

                    />



                    <ProTable

                        className={`invoice-list`}
                        locale={locale}
                        actionRef={actionRef}
                        columns={columns}
                        dataSource={[]}
                        tableRender={() => <></>}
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

                                                Download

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

                                params = setURLRequest(

                                    params,

                                    "filter.issueDate",

                                    `$btw:${firstDayOfPreviousMonth.format(

                                        "YYYY-DD-MM"

                                    )},${currentDate.format("YYYY-MM-DD")}`

                                );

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

                        pagination={false}

                    />

                    {/* graph section */}

                    <Row gutter={16} className={style["tax-section-row"]}>
                        <Col span={6}>
                            <div className={style["tax-summary"]}>
                                <h2 className={style["tax-summary-title"]}>TAX SUMMARY</h2>
                                <p>1 Jan 2024 - 12 Nov 2024</p>
                                <div className={style["summary-item"]}>
                                    <span className={style["summary-label"]}>Total of Tax Amount</span>
                                    <span className={style["summary-value"]}>RM9,999,999,999.00</span>
                                </div>
                                <div className={style["summary-item"]}>
                                    <span className={style["summary-label"]}>Total No. of Invoices</span>
                                    <span className={style["summary-value"]}>8,888,888</span>
                                </div>
                            </div>
                        </Col>
                        <Col span={18} className={style['tax-type-summary-section']}>
                            <div className={style['tax-type-summary']}>
                                <h3 className={style['section-title']}>Tax Type Total Value and Number of Invoices per Tax Type</h3>
                                <div className={style['legend']}>
                                    <div className={style['legend-item']}>
                                        <span className={style['legend-dot'] + ' ' + style['green']}></span>
                                        <span className={style['legend-label']}>Tax Type Total Value</span>
                                    </div>
                                    <div className={style['legend-item']}>
                                        <span className={style['legend-dot'] + ' ' + style['purple']}></span>
                                        <span className={style['legend-label']}>Number of Invoices</span>
                                    </div>
                                </div>
                            </div>
                            <div className={style['tax-type-summary-graph']}>
                                <DualAxes  {...config} />
                            </div>
                        </Col>
                    </Row>

                    <ProTable

                        className="invoice-list"

                        locale={locale}

                        actionRef={actionRef}

                        columns={columnsTwo}

                        tableClassName="sqTableHeader"

                        scroll={{ x: true }}

                        rowKey="id"

                        search={{

                            className: "sqInvoiceListFilter",

                            layout: "vertical",

                            resetText: "Reset",

                            optionRender: false,

                        }}

                        cardProps={false}

                        options={{
                            setting: false,
                            reloadIcon: false,
                            density: false,
                            fullScreen: false,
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

                                params = setURLRequest(

                                    params,

                                    "filter.issueDate",

                                    `$btw:${firstDayOfPreviousMonth.format(

                                        "YYYY-DD-MM"

                                    )},${currentDate.format("YYYY-MM-DD")}`

                                );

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

                                <div>{`Showing  ${range[0]}-${range[1]} of ${total} total items`}</div>

                            ),

                        }}
                    />
                </ConfigProvider>
            </Card>
        </PageContainer>
    );

};



export default Taxation;

