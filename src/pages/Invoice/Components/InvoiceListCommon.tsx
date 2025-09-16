import { convertToDate } from "@/utils/day-js";
import { decimalSeparatorInThousand } from "@/utils/separator";
import {
  CheckCircleOutlined,
  EyeOutlined,
  LinkOutlined,
  SyncOutlined,
} from "@ant-design/icons";
import type { ActionType, ProColumns } from "@ant-design/pro-components";
import { ModalForm, ProTable } from "@ant-design/pro-components";
import { FormattedMessage, useAccess } from "@umijs/max";
import { Button, ConfigProvider, Tag, Tooltip, Typography } from "antd";
import enUS from "antd/lib/locale/en_US";
import { FC, useEffect, useRef, useState } from "react";
import { InvoiceType } from "../data";
import { mockData } from "../mockData";
import { getInvoiceList, getInvoiceTemplate } from "../service";
import InvoiceViewComponent from "./ViewCompoments/InvoiceViewComponent";
import ViewInvoiceShowCode from "./ViewInvoiceCode";

import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import CanAccess from "@/components/CanAccess";
import secureLocalStorage from "react-secure-storage";
// import AssetsViewComponent from "./ViewCompoments/AssetsViewComponent";

interface ModelProps {
  record?: any;
  isEdited?: boolean;
  updateUsers: (values: any) => Promise<boolean | void>;
  allocate?: boolean;
  status?: string;
  loading?: boolean;
  setLoadingData: (values: any) => Promise<boolean | void>;
}

const InvoiceListCommon: FC<ModelProps> = (props) => {
  const { status, loading, setLoadingData } = props;
  const querystring = window.location.href.split("?");
  const localTimeZone = new Date().getTimezoneOffset();
  const userAllInfo = secureLocalStorage.getItem("userInfo") as string;
  const userInfo = userAllInfo && JSON.parse(userAllInfo);
  let userId = btoa(userInfo?.id);

  const getUrl = new URL(window.location.href);
  let newparams = new URLSearchParams(getUrl.search);

  const actionRef = useRef<ActionType>();
  const [invoiceData, setInvoiceData] = useState<any>();
  const [selectedDetailsRow, setSelectedDetailsRow] =
    useState<InvoiceType | null>(null);
  const [showUpdateEmployee, setShowUpdateEmployee] = useState<boolean>(false);
  const [showUpdateDetails, setShowDetailsDetails] = useState<boolean>(false);
  const [done, setDone] = useState<boolean>(false);
  const [buttonShow, setButtonShow] = useState<boolean>(false);
  const [invoiceStatus, setInvoiceStatus] = useState(status);
  const [showJSONObject, setShowJSONObject] = useState<boolean>(false);

  //filter
  const [defaultAssetsId, setDefaultAssetId] = useState<any>(null);
  const [defaultAssetsTitle, setDefaultAssetsTitle] = useState<any>(null);
  const [defaultAssetTypeTitle, setDefaultAssetTypeTitle] = useState<any>(null);
  const [defaultAssetsStatus, setDefaultAssetsStatus] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState<any>(1);
  const [pageLimit, setPageLimit] = useState<any>(10);
  const [searchAssets, setSearchAsset] = useState<any>("");
  const [expandedRowKeys, setExpandedRowKeys] = useState<ReadonlyArray<string>>(
    []
  );
  const [invoiceHtml, setInvoiceHtml] = useState<any>(null);
  const [invoiceHtmlShow, setInvoiceHtmlShow] = useState<any>(false);

  const [element, setElement] = useState(null);

  const access = useAccess();
  useEffect(() => {
    setLinkURL();
  }, [buttonShow]);

  const setLinkURL = () => {
    for (let p of newparams) {
      switch (p[0]) {
        case "page":
          setCurrentPage(p[1] ? parseInt(p[1]) : 1);
          break;
        case "limit":
          setPageLimit(p[1] ? parseInt(p[1]) : 10);
          break;
        case "keyword":
          setSearchAsset(p[1]);
          break;
        // case "invoiceStatus":
        //   setInvoiceStatus(p[1]);
        //   break;
        default:
          window.history.replaceState({}, "", `${window.location.pathname}?`);
        // code block
      }
    }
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
    // params.current && newparams.set("page", params.current?.toString());
    // params.pageSize && newparams.set("limit", params.pageSize?.toString());

    window.history.replaceState(
      {},
      "",
      `${window.location.pathname}?${newparams}`
    );
    return params;
  };

  useEffect(() => {
    if (invoiceStatus !== "all") {
      setDefaultAssetId(null);
      setDefaultAssetsTitle(null);
      setDefaultAssetTypeTitle(null);
      setDefaultAssetsStatus(null);
    }
  }, [invoiceStatus]);

  const handleDone = () => {
    setDone(false);
    setShowJSONObject(false);
    setShowUpdateEmployee(false);
    setShowDetailsDetails(false);
    setSelectedDetailsRow(null);
    setLoadingData(false);
    waitTime(1000);
  };

  const handleSubmit = async (values: Record<string, any>) => {
    setDone(true);
  };

  const onExpand = (flag: boolean, record: any) => {
    setExpandedRowKeys((prev) => {
      if (flag) {
        return [...prev, record?.id];
      }

      if (!flag) {
        return prev.filter((id) => id !== record?.id);
      }

      return [];
    });
  };

  const getHtmlTemplate = async (invoiceId:any)=>{
    const invoiceHtml = await getInvoiceTemplate(invoiceId);
    setInvoiceHtml(invoiceHtml);
    setInvoiceHtmlShow(true)
  }

  const downloadInvoiceAsPDF = ()=>{
    if (!element) return;
    const invoiceDom = element;

    // Capture the HTML content as an image
    html2canvas(invoiceDom)
    .then((canvas) => {
      const imgData = canvas.toDataURL('image/png');

      // Create a new jspdf instance
      const pdf = new jsPDF();

      // Add the image to the PDF document
      pdf.addImage(imgData, 'JPEG', 0, 0,210,130);

      // Save the PDF file
      pdf.save('invoice.pdf');
    })
    .catch((error) => {
      console.error('Error generating PDF:', error);
    });
  }

  const columns: ProColumns<any>[] = [
    {
      title: "No.",
      width: 70,
      align: "right",
      search: false,

      render: (dom, entity: any, index) => {
        return (pageLimit*(currentPage-1))+(index+1);
      },
    },
    {
      title: "Date",
      align: "center",
      hideInSearch: true,
      width: 150,
      render: (dom, entity) => {
        return (
          <Typography style={{ textTransform: "capitalize" }}>
            {convertToDate(entity.invoiceDate)}
          </Typography>
        );
      },
    },
    
    {
      title: "E-Invoice No.",
      width: 160,
      align: "center",
      render: (dom, entity) => {
        return (
          <Typography style={{ textTransform: "capitalize" }}>
            {entity?.eInvoiceNo}
          </Typography>
        );
      },
    },
    {
      title: "IrbmUIN No.",
      width: 300,
      align: "center",
      render: (dom, entity) => {
        return (
          <Typography
            style={{
              textTransform: "capitalize",
              alignSelf: "flex-start",
              alignItems: "flex-start",
              textAlign: "left",
            }}
          >
            {entity?.IrbmUIN || "-"}
          </Typography>
        );
      },
    },

    {
      title: "Invoice Type",
      width: 100,
      align: "center",
      render: (entity: any) => {
        return (
          <Typography
            style={{ textAlign: "left", textTransform: "capitalize" }}
          >
            {entity?.invoiceType?.invoiceTypeExample || "-"}
          </Typography>
        );
      },
    },
    {
      title: "Classifications",
      width: 300,
      align: "center",
      render: (entity: any) => {
        return (
          entity?.classification && (
            <Typography
              style={{ textAlign: "left", textTransform: "capitalize" }}
            >
              {entity?.classification && (
                  <>{entity.classification.classificationCode} - {entity.classification.classificationDescription}</>
              )}
            </Typography>
          )
        );
      },
    },
    {
      title: "Invoice Action",
      width: 100,
      align: "center",
      render: (entity: any) => {
        return (
          <Typography
            style={{ textAlign: "left", textTransform: "capitalize" }}
          >
            {entity?.action || "-"}
          </Typography>
        );
      },
    },
    // {
    //   title: "Error Code",
    //   width: 300,
    //   align: "center",
    //   render: (dom, entity: any) => {
    //     return (
    //       <Typography style={{ textTransform: "capitalize" }}>
    //         {entity?.status != "validated" ? entity?.errorCode : "-"}
    //       </Typography>
    //     );
    //   },
    // },
    {
      title: "Sales Tax Category",
      width: 60,
      align: "center",
      render: (dom, entity) => {
        return (
          <Typography style={{ textTransform: "capitalize" }}>
            {(entity?.taxType && entity?.taxType?.taxTypeDescription) || "-"}
          </Typography>
        );
      },
    },
    {
      title: "Total Amount (Excluding Tax)",
      width: 200,
      align: "right",
      render: (dom, entity: any) => {
        return (
          <Typography style={{ textTransform: "capitalize" }}>
            {(entity?.totalExcludingTax &&
              decimalSeparatorInThousand(entity?.totalExcludingTax, 2)) ||
              "0.00"}
          </Typography>
        );
      },
    },
    {
      title: "Sales Tax",
      width: 100,
      align: "right",
      render: (dom, entity: any) => {
        return (
          <Typography style={{ textTransform: "capitalize" }}>
            {(entity?.totalIncludingTax &&
              entity?.totalExcludingTax &&
              decimalSeparatorInThousand(
                entity?.totalIncludingTax - entity?.totalExcludingTax,
                2
              )) ||
              "0.00"}
          </Typography>
        );
      },
    },
    {
      title: "Total Amount (Including Tax)",
      width: 200,
      align: "right",
      render: (dom, entity: any) => {
        return (
          <Typography style={{ textTransform: "capitalize" }}>
            {(entity?.totalIncludingTax &&
              decimalSeparatorInThousand(entity?.totalIncludingTax, 2)) ||
              "0.00"}
          </Typography>
        );
      },
    },
    {
      title: "Status",
      width: 100,
      align: "center",
      render: (_, entity: any) => {
        let statusBTNColor = "processing";
        let statusIcon = <SyncOutlined />;
        if (entity?.eInvoiceStatus == "validated") {
          statusBTNColor = "success";
          statusIcon = <CheckCircleOutlined />;
        } else if (entity?.eInvoiceStatus == "failed") {
          statusBTNColor = "error";
          statusIcon = <CheckCircleOutlined />;
        } else if (entity?.eInvoiceStatus == "cancelled") {
          statusBTNColor = "warning";
          statusIcon = <CheckCircleOutlined />;
        } else if (entity?.eInvoiceStatus == "processing") {
          statusBTNColor = "processing";
          statusIcon = <SyncOutlined />;
        }
        return (
          <Tag
            // icon={statusIcon}
            color={statusBTNColor}
            style={{ textTransform: "capitalize" }}
          >
            {entity?.eInvoiceStatus}
          </Tag>
        );
      },
    },
    {
      title: (
        <FormattedMessage
          id="pages.searchTable.titleOption"
          defaultMessage="Operating"
        />
      ),
      dataIndex: "option",
      valueType: "option",
      align: "center",
      render: (entity, record: any) => {
        return [
          <CanAccess permissions={[{action:'read', possession:'any', resource:'invoice'}]}>
            <Tooltip placement="topRight" title="View Invoice details">
              <Button
                data-testid="details"
                type="link"
                icon={<EyeOutlined style={{ fontSize: "18px" }} />}
                onClick={() => {
                  setShowDetailsDetails(true);
                  setSelectedDetailsRow(record);
                  setLoadingData(false);
                }}
              />
            </Tooltip>
          </CanAccess>,
          record?.eInvoiceStatus == "validated" && (
            <Tooltip placement="bottom" title="View PDF Invoice">
              <a
                //href={API_BASE_URL + "/invoice/send-invoice-template/" + record?.uuid}
                onClick={()=>getHtmlTemplate(record?.uuid)}
                // target="_blank"
                style={{
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <LinkOutlined
                  style={{
                    fontSize: "20px",
                    alignItems: "center",
                  }}
                />
              </a>
            </Tooltip>
          ),
        ];
      },
    },
  ];

  return (
    <ConfigProvider locale={enUS}>
      
      <ModalForm
      visible={invoiceHtmlShow}
      title="View Invoice Details"
      width={1200}
      onFinish={async () => {
        //onDone();
        setInvoiceHtmlShow(false);
      }}
      submitter={{
        render: (props, defaultDoms) => {
          return [
            // ...defaultDoms,
            
            <Button
            data-testid="details"
            type="primary"
            onClick={() => {
              downloadInvoiceAsPDF();
            }}
          >Download as PDF</Button>,
          <Button
              key="ok"
              onClick={() => {
                props.submit();
              }}
            >
              Close
            </Button>,
          ];
        },
      }}
      modalProps={{
        onCancel: () => {
          close();
          setInvoiceHtmlShow(false);
        },
        confirmLoading: loading,
        destroyOnClose: true,
        bodyStyle: done ? { padding: "72px 0" } : {},
      }}
    >
      <div id="invoiceContainer" ref={(el) => setElement(el)} style={{backgroundColor:'#fff'}} dangerouslySetInnerHTML={{ __html: invoiceHtml }}></div>
    </ModalForm>

      <ProTable
        actionRef={actionRef}
        scroll={{ x: true }}
        rowKey="id"
        search={false}
        loading={loading}
        options={{
          setting: false,
          reloadIcon: false,
          density: false,
          fullScreen: false,
          search: false,
          reload: false,
        }}
        request={async (params) => {
          return await getInvoiceList(params, status).then((res: any) => {
            setInvoiceData(res);
            setLoadingData(false);
            let data = res;
            data = data?.data.map((i: any) => {
              if (i?.childInvoices.length > 0) {
                return {
                  ...i,
                  children: i?.childInvoices.map((child: any) => {
                    return {
                      ...child,
                      party: i?.party,
                    };
                  }),
                };
              } else {
                return i;
              }
            });
            return { data: data };
          });
        }}
        columns={columns}
        expandable={{
          expandRowByClick: true,
          fixed: true,
          showExpandColumn: true,
        }}
        pagination={{
          total: invoiceData?.meta?.totalItems,
          defaultPageSize: pageLimit,
          showSizeChanger: true,
          pageSize: pageLimit,
          current: currentPage,
          defaultCurrent: 1,
          onChange(page, pageSize) {
            setCurrentPage(page);
            setPageLimit(pageSize);
          },
          showTotal: (total, range) => (
            <div>{`Showing  ${range[0]}-${range[1]} of ${total} total items`}</div>
          ),
        }}
      />
      {showJSONObject && (
        <ViewInvoiceShowCode
          loading={false}
          record={mockData}
          show={showJSONObject}
          close={() => setShowJSONObject(false)}
          done={done}
          onDone={handleDone}
        />
      )}
      {selectedDetailsRow && showUpdateDetails && (
        <InvoiceViewComponent
          record={selectedDetailsRow}
          show={showUpdateDetails}
          close={() => setShowDetailsDetails(false)}
          done={done}
          type={"AssetInventory"}
          onDone={handleDone}
          onSubmit={handleSubmit}
        />
      )}
    </ConfigProvider>
  );
};

export default InvoiceListCommon;
