import { isAllowed } from "@/access";
import AuditLogsViewComponent from "@/pages/Home/components/invoice/AuditLogsVewComponent/AuditLogsViewComponent";
import {
  getAuditLogsDetails,
  getInvoiceDetailWithError,
  getInvoiceErrors,
} from "@/pages/Home/service";
import { IPermission } from "@/pages/MyProfile/data";
import { useLocation, useNavigate, useParams } from "@@/exports";
import {
  ModalForm,
  PageContainer,
  ProFormTextArea,
} from "@ant-design/pro-components";
import { history, useModel } from "@umijs/max";
import {
  Col,
  Collapse,
  ConfigProvider,
  Dropdown,
  MenuProps,
  message,
  Row,
  Space,
  Spin,
} from "antd";
import enUS from "antd/lib/locale/en_US";
import { useEffect, useState } from "react";
import { cancelInvoice, getInvoiceTemplateData } from "../../Invoice/service";
import ErrorLogsViewComponent from "../components/invoice/ErrorLogsViewComponent/ErrorLogsViewComponent";
import InvoiceDetailsComponent from "../components/invoice/InvoiceDetails";
import InvoiceErrorTab from "../components/invoice/InvoiceErrorsTab";
import InvoiceStatusComponent from "../components/invoice/InvoiceStatusView";
import InvoiceTable from "../components/invoice/InvoiceTable";
import InvoiceTimeLine from "../components/invoice/InvoiceTimeline/InvoiceTimeline";
import BillingAndPaymentView from "../components/invoice/otherDetails/BillingAndPaymentView";
import ShippingView from "../components/invoice/otherDetails/ShippingView";
import TaxExemptionView from "../components/invoice/otherDetails/TaxExemptionView";
import PartyView from "../components/invoice/partyView";
import InvoiceModal from "../components/invoice/shared/InvoiceModal";
import { InvoiceDetails } from "../data";

const { Panel } = Collapse;

const SingleInvoiceView: React.FC = () => {
  const location = useLocation();

  const [invoice, setInvoice] = useState<InvoiceDetails>();
  const [auditLogs, setAuditLogs] = useState<any>([]);
  const [isShowError, setIsShowError] = useState<boolean>(false);
  const [isAuditLogModal, setIsAuditLogModal] = useState<boolean>(false);
  const [isErrorLogModal, setIsErrorLogModal] = useState<boolean>(false);
  const [error, setError] = useState<any>({});
  const { eInvoiceNo: encodedInvoiceUuid } = useParams<{
    eInvoiceNo: string;
  }>();
  const { initialState } = useModel("@@initialState");
  const { currentUser } = initialState || {};
  const [invoiceHTML, setInvoiceHTML] = useState<any>(null);
  const [invoiceHtmlShow, setInvoiceHtmlShow] = useState<any>(false);
  const [cancelModalShow, setCancelModalShow] = useState<any>(false);
  const [spinning, setSpinning] = useState(false);
  const [errorResponse, setErrorResponse] = useState<any[]>([]);

  const [expandedSections, setExpandedSections] = useState([
    "errors",
    "eInvoice",
    "supplier",
    "buyer",
    "invoiceTable",
    "shippingDetails",
    "otherDetails",
  ]);

  const handlePanelChange = (keys: any) => {
    setExpandedSections(keys);
  };

  // const getHtmlTemplate = async (uuid: string) => {
  //   const invoiceHtml = await getInvoiceTemplate(uuid);
  //   setInvoiceHTML(invoiceHtml);
  //   setInvoiceHtmlShow(true);
  // };

  const handleCancel = async (reason: string) => {
    if (!invoice?.uuid || !invoice?.IrbmUIN) {
      message.warning(`Invoice do not have IrbmUIN can not be cancelled`);
      return;
    }
    const res = await cancelInvoice({ irbmUIN: invoice?.IrbmUIN, reason });
    if (res?.statusCode !== 200) {
      message.warning(
        `Invoice ${invoice?.uuid} uuid ${invoice?.uuid} couldn't be cancelled`
      );
    } else {
      message.info(
        `Invoice ${invoice?.uuid} uuid ${invoice?.uuid} got cancelled`
      );
      history.replace({
        pathname: "/einvoices",
      });
    }
  };


  const setInvoiceData = async () => {
    const queryParams = new URLSearchParams(location.search);
    console.log({ encodedInvoiceUuid });
    // Check if encodedInvoiceNo is undefined or not a valid string
    if (!encodedInvoiceUuid) {
      console.error("Invoice number is not defined or invalid.");
      return; // Exit function if no valid invoice number
    }
    const decodedInvoiceNo = decodeURIComponent(encodedInvoiceUuid);
    const year = queryParams.get("year") ?? "";

    const invoiceItem: InvoiceDetails = await getInvoiceDetailWithError(
      decodedInvoiceNo,
      year
    );
    setInvoice(invoiceItem);

    const latestError =
      invoiceItem?.errors?.length > 0 ? invoiceItem?.errors[0] : {};
    const errorMap: any = {};
    (latestError?.validationError || []).forEach(
      (errorObj: { property: any; errors: any }) => {
        const { property, errors } = errorObj;
        errorMap[property] = errors;
      }
    );
    setError(errorMap);
    setIsShowError(
      ["failed", "rejected", "invalid"].includes(
        invoiceItem?.eInvoiceStatus || "validated"
      )
    );
  };

  const setAuditLogsData = async () => {
    const queryParams = new URLSearchParams(location.search);
    console.log(invoice,'invoiceData')
    const decodedInvoiceUuid = decodeURIComponent(encodedInvoiceUuid);
    const auditLogsItem: any = await getAuditLogsDetails(
      decodedInvoiceUuid,
      queryParams.get("year") ?? ""
    );
    setAuditLogs(auditLogsItem);
    setSpinning(false);
  };

  const getErrorResponseData = async () => {
    const queryParams = new URLSearchParams(location.search);
    const decodedInvoiceUuid = decodeURIComponent(encodedInvoiceUuid);
    const year = queryParams.get("year") ?? "";
    const invoiceErrorResponse: any = await getInvoiceErrors(
      decodedInvoiceUuid,
      year
    );
    setErrorResponse(invoiceErrorResponse);
    setSpinning(false);
  };

  const getHtmlTemplate = async () => {
    const invoiceHtml = await getInvoiceTemplateData(invoice?.uuid);
    setInvoiceHTML(invoiceHtml);
    setInvoiceHtmlShow(true);
  };

  useEffect(() => {
    getErrorResponseData();
  }, [invoice]);

  const isSuperAdmin = isAllowed(
    [{ action: "read", possession: "any", resource: "user-super-admin" }],
    currentUser?.permissions as unknown as IPermission[]
  );

  const items: MenuProps["items"] = [];
  if (
    invoice?.eInvoiceStatus?.toLowerCase() === "validated" ||
    invoice?.eInvoiceStatus?.toLowerCase() === "accepted"
  ) {
    items.push({
      label: (
        <button
          type="button"
          tabIndex={0}
          onClick={() => getHtmlTemplate()}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              getHtmlTemplate();
            }
          }}
          style={{ background: "none", cursor: "pointer", border: "none" }}
        >
          View PDF
        </button>
      ),
      key: "0",
      icon: <img alt="PDF Icon" src="/icons/pdf.svg" />,
    });
  }
  if (errorResponse?.length !== 0) {
    items.push({
      label: (
        <a
          href="#"
          tabIndex={0}
          onClick={(e) => {
            e.preventDefault();
            getErrorResponseData();
            setIsErrorLogModal(true);
            setSpinning(true);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              setIsErrorLogModal(true);
            }
          }}
        >
          Error Logs
        </a>
      ),
      key: "2",
      icon: <img alt="Error Logs Icon" src="/icons/pdf.svg" />,
    });
  }

  if (isSuperAdmin) {
    items.push(
      {
        type: "divider",
      },
      {
        label: (
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              setAuditLogsData();
              setIsAuditLogModal(true);
              setSpinning(true);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                setIsAuditLogModal(true);
              }
            }}
          >
            Audit log
          </a>
        ),
        key: "1",
        icon: <img alt="Audit Log Icon" src="/icons/auditlog.png" />,
      }
    );
    if (invoice?.eInvoiceStatus === "validated") {
      items.push({
        label: (
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              setCancelModalShow(true);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                setCancelModalShow(true);
              }
            }}
          >
            Cancel Invoice
          </a>
        ),
        key: "3",
        icon: <img alt="Cancel Invoice" src="/icons/filledError.png" />,
      });
    }
  }

  useEffect(() => {
    setInvoiceData();
  }, [encodedInvoiceUuid, location.search]);

  const navigate = useNavigate();
  const handleBackClick = () => {
    navigate(-1);
  };

  return (
    <ConfigProvider locale={enUS}>
      <PageContainer
        style={{
          background: "#fff",
          margin: "20px",
          borderRadius: "10px",
          padding: "10px",
        }}
      >
        <Row gutter={[16, 16]}>
          <button
            onClick={handleBackClick}
            style={{
              cursor: "pointer",
              marginLeft: "-10px",
              marginTop: "-10px",
              background: "none",
              border: "none",
              padding: 0,
            }}
          >
            <img src="/icons/back.svg" alt="" />
          </button>

          <Col
            span={24}
            style={{
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center",
              fontSize: "24px",
              paddingBottom: "24px",
              marginTop: "-20px",
            }}
          >
            {items?.length !== 0 && (
              <Dropdown menu={{ items }} trigger={["click"]}>
                <button
                  style={{
                    background: "none",
                    border: "none",
                    padding: 0,
                    cursor: "pointer",
                  }}
                  onClick={(e) => e.preventDefault()}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                    }
                  }}
                >
                  <Space>
                    <img alt="Settings Icon" src="/icons/settings.png" />
                  </Space>
                </button>
              </Dropdown>
            )}
          </Col>
        </Row>
        <Row gutter={[16, 16]} style={{ justifyContent: "space-between" }}>
          <div style={{ flex: 1 }}>
            {invoice && (
              <InvoiceStatusComponent
                invoice={invoice}
                error={error}
                isShowError={isShowError}
              />
            )}
          </div>
          <div style={{ flex: 1 }}>
            {invoice && <InvoiceTimeLine invoice={invoice} />}
          </div>
        </Row>

        <Row gutter={[16, 16]}>
          <Collapse
            ghost
            bordered={false}
            accordion={false}
            onChange={handlePanelChange}
            activeKey={expandedSections}
            expandIconPosition="right"
            style={{ width: "100%", background: "#fff", marginTop: "20px" }}
          >
            {isShowError && (
              <Panel header={<strong>ERROR DETAILS</strong>} key="errors">
                <InvoiceErrorTab
                  invoice={invoice}
                  errorResponse={errorResponse}
                />
              </Panel>
            )}

            <Panel header={<strong>E-INVOICE DETAILS</strong>} key="eInvoice">
              <InvoiceDetailsComponent
                invoice={invoice}
                isShowError={isShowError}
                error={error}
              />
            </Panel>
            {/* <Panel header={<strong>MULESOFT DETAILS</strong>} key="eInvoice">
              <ConfigProvider locale={enUS}>
                <Row gutter={24}>
                  <Col span={8}>
                    <Descriptions
                      style={{ marginBottom: 32 }}
                      colon={false}
                      labelStyle={{
                        width: "150px",
                        color: "#504C4C",
                        fontSize: 12,
                        fontWeight: 600,
                      }}
                      contentStyle={{
                        color: "#504C4C",
                        fontSize: 14,
                        fontWeight: 400,
                      }}
                      size={"small"}
                      layout="vertical"
                    >
                      <Descriptions.Item
                        label={
                          <LabelWithErrorComponent
                            isShowError={isShowError}
                            error={error}
                            label="Sent To MuleSoft"
                            field="mulesoftStatus"
                          ></LabelWithErrorComponent>
                        }
                        contentStyle={{ paddingBottom: 16 }}
                        span={3}
                      >
                        {invoice?.mulesoftStatus ? "Yes" : "No" || " "}
                      </Descriptions.Item>
                    </Descriptions>
                  </Col>
                  <Col span={10}>
                    <Descriptions
                      style={{ marginBottom: 32 }}
                      colon={false}
                      labelStyle={{
                        width: "150px",
                        color: "#504C4C",
                        fontSize: 12,
                        fontWeight: 600,
                      }}
                      contentStyle={{
                        color: "#504C4C",
                        fontSize: 14,
                        fontWeight: 400,
                      }}
                      size={"small"}
                      layout="vertical"
                    >
                      <Descriptions.Item
                        label={
                          <LabelWithErrorComponent
                            isShowError={isShowError}
                            error={error}
                            label="No of Retry"
                            field="mulesoftRetry"
                          ></LabelWithErrorComponent>
                        }
                        style={{
                          textTransform: "capitalize",
                        }}
                        contentStyle={{ width: "70px", paddingBottom: 16 }}
                        span={3}
                      >
                        {invoice?.mulesoftRetry || " "}
                      </Descriptions.Item>
                    </Descriptions>
                  </Col>
                </Row>
              </ConfigProvider>
            </Panel> */}
            <Panel header={<strong>SUPPLIER'S DETAILS</strong>} key="supplier">
              <PartyView
                party={invoice?.supplier}
                issuerDigitalSignature={invoice?.issuerDigitalSignature || ""}
                type={"supplier"}
                isShowError={isShowError}
                error={error}
              />
            </Panel>
            <Panel header={<strong>BUYER'S DETAILS</strong>} key="buyer">
              <PartyView
                party={invoice?.buyer}
                type={"buyer"}
                isShowError={isShowError}
                error={error}
              />
            </Panel>
            {invoice?.shippingDetails && (
              <Panel
                header={<strong>SHIPPING DETAILS</strong>}
                key="shippingDetails"
              >
                <PartyView
                  party={invoice?.shippingDetails}
                  type={"shippingDetails"}
                  isShowError={isShowError}
                  error={error}
                />
              </Panel>
            )}

            <Panel header={<strong>INVOICE TABLE</strong>} key="invoiceTable">
              {invoice && (
                <InvoiceTable
                  invoice={invoice}
                  isShowError={isShowError}
                  error={error}
                />
              )}
            </Panel>

            <Panel header={<strong>OTHER DETAILS</strong>} key="otherDetails">
              <Row gutter={[16, 16]}>
                <Col span={8}>
                  <TaxExemptionView
                    taxExemptionDetails={invoice?.taxExemptionDetails}
                    error={error}
                    isShowError={isShowError}
                  />
                  <BillingAndPaymentView
                    billingInfo={invoice?.billingDetails}
                    error={error}
                    isShowError={isShowError}
                  />
                </Col>
                <Col span={16}>
                  <ShippingView
                    shipping={invoice?.shippingDetails}
                    isShowError={isShowError}
                    error={error}
                  />
                </Col>
              </Row>
            </Panel>
          </Collapse>
        </Row>
        {isAuditLogModal && auditLogs.length > 0 ? (
          <AuditLogsViewComponent
            invoice={invoice}
            auditLogs={auditLogs}
            show={isAuditLogModal}
            close={() => {
              setIsAuditLogModal(false);
              setSpinning(false);
            }}
          />
        ) : (
          <Spin size="large" spinning={spinning} fullscreen />
        )}

        {isErrorLogModal && errorResponse.length > 0 ? (
          <ErrorLogsViewComponent
            invoice={invoice}
            show={isErrorLogModal}
            errorResponse={errorResponse}
            close={() => {
              setIsErrorLogModal(false);
              setSpinning(false);
            }}
          />
        ) : (
          <Spin size="large" spinning={spinning} fullscreen />
        )}
        <InvoiceModal
          show={invoiceHtmlShow}
          invoice={invoice?.uuid}
          invoiceHTML={invoiceHTML}
          onFinish={async () => {
            setInvoiceHtmlShow(false);
          }}
          onCancel={() => {
            setInvoiceHtmlShow(false);
          }}
        />
        <ModalForm<{ reason: string }>
          title="Cancel Invoice"
          open={cancelModalShow}
          width={1200}
          onFinish={async (values) => {
            console.log(values);
            handleCancel(values.reason);
            return true;
          }}
          submitter={{
            resetButtonProps: {
              style: {
                display: "none",
              },
            },
            searchConfig: {
              resetText: "Cancel",
            },
          }}
          modalProps={{
            onCancel: () => {
              setCancelModalShow(false);
            },
            destroyOnClose: true,
          }}
        >
          <ProFormTextArea
            width={"lg"}
            label="Are you sure you want to proceed with submitting the cancellation request for this e-invoice to IRBM? If yes please enter reason."
            name="reason"
            rules={[
              {
                required: true,
                message: "Please enter reason",
              },
            ]}
            placeholder="Please enter reason"
          />
        </ModalForm>
      </PageContainer>
    </ConfigProvider>
  );
};

export default SingleInvoiceView;
