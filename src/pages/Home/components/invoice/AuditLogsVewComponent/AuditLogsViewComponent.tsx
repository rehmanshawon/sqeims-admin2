import { convertToDateAndTimeDDMMMYYYYHHMMSS } from "@/utils/day-js";
import { ModalForm } from "@ant-design/pro-components";
import {
  Button,
  Card,
  Col,
  Collapse,
  ConfigProvider,
  Row,
  StepProps,
  Steps,
  Tabs,
} from "antd";
import TabPane from "antd/es/tabs/TabPane";
import enUS from "antd/lib/locale/en_US";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { FC, useRef, useState } from "react";
import ReactJson from "react-json-view";
import CopyJsonButton from "./components/CopyJsonButton";
interface ModalProps {
  invoice: any;
  auditLogs: any;
  show: boolean;
  close: any;
}

const { Panel } = Collapse;

const AuditLogsViewComponent: FC<ModalProps> = (props) => {
  const { invoice, auditLogs, show, close, children } = props;
  let [isJson, setIsJson] = useState<boolean>(true);

  console.log("invoice", invoice);
  console.log("auditLogs", auditLogs);
  let steps: StepProps[] | any[] = [];

  let activeTabKey = "1";
  let loading = false;

  let length = auditLogs?.length;
  const downloadAbleElementRef = useRef(null);

  const capitalizeFirstLetter = (str: string) => {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  const getItems = (item: any, status: any) => {
    let items: StepProps[] = [];
    item.map((props: any) => {
      if (props?.validationError !== null) {
        if (props?.validationStatus === "failed") {
          items.push(

            {
              title: "e-Invoice Received",
              description: 'Received',
              subTitle: (
                <div>
                  {convertToDateAndTimeDDMMMYYYYHHMMSS(props?.actionTime)}
                </div>
              ),
              icon: <img alt="discription" src="/icons/filledFinished.png" />,
              status: "finish",
            },
            {
              title: "Verification in SMARTeIS",
              description: `${capitalizeFirstLetter(props?.validationStatus)}`,
              subTitle: (
                <div>
                  {convertToDateAndTimeDDMMMYYYYHHMMSS(props?.actionTime)}
                </div>
              ),
              icon: <img alt="discription" src="/icons/filledError.png" />,
              status: "error",
            },
          );
        }
      } else if (props?.validationStatus === "passed") {
        items.push(
          {
            title: "e-Invoice Received",
            description: 'Received',
            subTitle: (
              <div>
                {convertToDateAndTimeDDMMMYYYYHHMMSS(props?.actionTime)}
              </div>
            ),
            icon: <img alt="discription" src="/icons/filledFinished.png" />,
            status: "finish",
          },
          {
            title: "Verification in SMARTeIS",
            description: `${capitalizeFirstLetter(props?.validationStatus)}`,
            subTitle: (
              <div>
                {convertToDateAndTimeDDMMMYYYYHHMMSS(props?.actionTime)}
              </div>
            ),
            icon: <img alt="discription" src="/icons/filledFinished.png" />,
            status: "finish",
          },
    
        );
      } else if (props?.validationStatus === "requested") {
        items.push({
          title: "Placed a request to IRBM",
          description: `${capitalizeFirstLetter(props?.validationStatus)}`,
          subTitle: (
            <div>{convertToDateAndTimeDDMMMYYYYHHMMSS(props?.actionTime)}</div>
          ),
          icon: <img alt="discription" src="/icons/filledFinished.png" />,
          status: "finish",
        });
      } else if (props?.validationStatus === "rejected") {
        items.push({
          title: "Rejected by IRBM",
          description: `${capitalizeFirstLetter(props?.validationStatus)}`,
          subTitle: (
            <div>{convertToDateAndTimeDDMMMYYYYHHMMSS(props?.actionTime)}</div>
          ),
          icon: <img alt="discription" src="/icons/filledError.png" />,
          status: "error",
        });
      } else if (props?.validationStatus === "submitted") {
        items.push({
          title: "Submitted to IRBM",
          description: `${capitalizeFirstLetter(props?.validationStatus)}`,
          subTitle: (
            <div>{convertToDateAndTimeDDMMMYYYYHHMMSS(props?.actionTime)}</div>
          ),
          icon: <img alt="discription" src="/icons/filledFinished.png" />,
          status: "finish",
        });
      } else if (props?.validationStatus === "validated") {
        items.push({
          title: "Validation by IRBM",
          description: `${capitalizeFirstLetter(props?.validationStatus)}`,
          subTitle: (
            <div>{convertToDateAndTimeDDMMMYYYYHHMMSS(props?.actionTime)}</div>
          ),
          icon: <img alt="discription" src="/icons/filledFinished.png" />,
          status: "finish",
        });
      } else if (props?.validationStatus === "invalid") {
        items.push({
          title: "Invalid by IRBM",
          description: `${capitalizeFirstLetter(props?.validationStatus)}`,
          subTitle: (
            <div>{convertToDateAndTimeDDMMMYYYYHHMMSS(props?.actionTime)}</div>
          ),
          icon: <img alt="discription" src="/icons/filledError.png" />,
          status: "error",
        });
      } else if (props?.validationStatus === "cancelled") {
        if (status === "Cancelled") {
          items.push({
            title: "Acceptance",
            description: "Cancelled",
            subTitle: (
              <div>
                {convertToDateAndTimeDDMMMYYYYHHMMSS(props?.actionTime)}
              </div>
            ),
            icon: <img alt="discription" src="/icons/filledError.png" />,
            status: "finish",
          });
        } else {
          items.push({
            title: "Acceptance",
            description: "Accepted",
            subTitle: (
              <div>
                {convertToDateAndTimeDDMMMYYYYHHMMSS(props?.actionTime)}
              </div>
            ),
            icon: <img alt="discription" src="/icons/filledFinished.png" />,
            status: "finish",
          });
        }
      } else if (props?.validationStatus === "accepted") {
        items.push({
          title: "Accepted by SMARTeIS",
          description: `${capitalizeFirstLetter(props?.validationStatus)}`,
          subTitle: (
            <div>{convertToDateAndTimeDDMMMYYYYHHMMSS(props?.actionTime)}</div>
          ),
          icon: <img alt="discription" src="/icons/filledFinished.png" />,
          status: "finish",
        });
      }
    });

console.log("item''''''''1111111111''''''''''''''''''''''''>",item);
console.log("items''''''''''''''''''''''''''''''''>",items);

    return items;
  };

  const getJsonItems = (item: any, status: any, attemptSerial: number) => {
    let items: StepProps[] | any[] = [];
    const attempSteps: { [key: string]: StepProps } = {};
    // const reversedPayload = [...item].reverse();
    item.map((logItem: any, i: number) => {
      const actionTime = convertToDateAndTimeDDMMMYYYYHHMMSS(
        logItem?.actionTime
      );
      const description = () => {
        return (
          <div>
            <Collapse
              defaultActiveKey={[]}
              bordered={false}
              expandIconPosition="right"
            >
              <Panel header="root:{...}" key={`someValidationStatus_0`}>
                <div style={{ position: "relative" }}>
                  <CopyJsonButton reqResPayload={logItem.reqResPayload} />
                </div>
                <div>
                  <ReactJson src={logItem?.reqResPayload} />
                </div>
              </Panel>
            </Collapse>
          </div>
        );
      };
      let title;

      const validStatuses = [
        "received",
        "failed",
        "passed",
        "requested",
        "submitted",
        "rejected",
        "invalid",
        "validated",
        "accepted",
        "cancelled",
      ];

      if (!validStatuses.includes(logItem?.validationStatus)) {
        // Handle the case where validationStatus is not valid
        console.error("Invalid validation status:", logItem?.validationStatus);
      } else {
        // console.log('Validation Status', logItem?.validationStatus)
        switch (logItem?.validationStatus) {
          case "received":
            title = `Step ${
              i + 1
            }: Supplier placed a request to SMARTeIS on ${actionTime}`;
            attempSteps[i + 1] = {
              title,
              description: description("received"),
              data: logItem?.reqResPayload,
            };
            break;
            case "passed":
              title = `Step ${
                i + 1
              }: SmarteIS response back to the supplier with passed response on ${actionTime}`;
              attempSteps[i + 1] = {
                title,
                description: description("passed"),
                data: logItem?.reqResPayload,
              };
              break;

          case "failed":
            title = `Step ${
              i + 1
            }: SmarteIS response back to the supplier with failed error(s) on ${actionTime}`;
            attempSteps[i + 1] = {
              title,
              description: description("failed"),
              data: logItem?.reqResPayload,
            };
            break;

         

          case "requested":
            title = `Step ${
              i + 1
            }: SMARTeIS place a request to IRBM on ${actionTime}`;
            attempSteps[i + 1] = {
              title,
              description: description("requested"),
              data: logItem?.reqResPayload,
            };
            break;

          case "submitted":
            title = `Step ${
              i + 1
            }: SmarteIS receive response from IRBM as submitted on ${actionTime}`;
            attempSteps[i + 1] = {
              title,
              description: description("submitted"),
              data: logItem?.reqResPayload,
            };
            break;

          case "rejected":
            title = `Step ${
              i + 1
            }: SmarteIS receive response from IRBM as rejected on ${actionTime}`;
            attempSteps[i + 1] = {
              title,
              description: description("rejected"),
              data: logItem?.reqResPayload,
            };
            break;

          case "invalid":
            title = `Step ${
              i + 1
            }: SmarteIS receive response from IRBM as invalid on ${actionTime}`;
            attempSteps[i + 1] = {
              title,
              description: description("invalid"),
              data: logItem?.reqResPayload,
            };
            break;

          case "validated":
            title = `Step ${
              i + 1
            }: SmarteIS receive response from IRBM as validated on ${actionTime}`;
            attempSteps[i + 1] = {
              title,
              description: description("validated"),
              data: logItem?.reqResPayload,
            };
            break;

          case "accepted":
            title = `Step ${i + 1}: finally SMARTeIS Accepted on ${actionTime}`;
            attempSteps[i + 1] = {
              title,
              description: description("validated"),
              data: logItem?.reqResPayload,
            };
            break;

          case "cancelled":
            title = `Step ${
              i + 1
            }: SmarteIS response back to supplier as cancel or failed on ${actionTime}`;
            attempSteps[i + 1] = {
              title,
              description: description("cancelled"),
              data: logItem?.reqResPayload,
            };
            break;

          default:
            break;
        }
      }
    });

    for (const key in attempSteps) items.push(attempSteps[key]);
    steps.push({ items, attempt: length - attemptSerial });
    console.log("steps",steps);
    console.log("items",items);
    
    return items;
  };

  const downloadInvoiceAsTxt = (): void => {
    const textData: any = steps.map((step) => {
      const formattedAttempt =
        step.attempt < 10
          ? `ATTEMPT - ${step.attempt}.${0}`
          : `ATTEMPT - ${step.attempt}`;
      const formatsymbol =
        "======================================================================================";
      let data = `\n${formatsymbol}\n${formattedAttempt}\n${formatsymbol}`;

      step.items.map((item: any) => {
        data += `\n\n ${item.title} \n \n ${JSON.stringify(
          item.data,
          null,
          2
        )}`;
      });
      return data;
    });

    const blob = new Blob([`\n${invoice.eInvoiceNo} \n ${textData}`], {
      type: "text/plain",
    });
    const link = document.createElement("a");
    link.href = window.URL.createObjectURL(blob);
    link.download = `${invoice.eInvoiceNo}_audit_log_report.txt`;
    link.click();

    window.URL.revokeObjectURL(link.href);
  };

  const downloadInvoiceAsPDF = () => {
    if (!downloadAbleElementRef) return;
    const invoiceDom = downloadAbleElementRef.current;
    if (invoiceDom === null) return;

    html2canvas(invoiceDom)
      .then((canvas) => {
        const imgData = canvas.toDataURL("image/png");

        const imgWidth = 210;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;

        const paddingTop = 10;
        const paddingLeft = 10;

        const pdf = new jsPDF();

        pdf.addImage(
          imgData,
          "JPEG",
          paddingLeft,
          paddingTop,
          imgWidth - 2 * paddingLeft,
          imgHeight - 2 * paddingTop
        );

        pdf.save(invoice.eInvoiceNo + "_audit_log_report.pdf");
      })
      .catch((error) => {
        console.error("Error generating PDF:", error);
      });
  };

  const getModalContent = () => {
    return (
      <ConfigProvider locale={enUS}>
        <Card bordered={false}>
          <div ref={downloadAbleElementRef} style={{ padding: "8px" }}>
            <Row gutter={24}>
              <Col span={18}>
                <img alt="logo" src="/smarteis-logo.png" />
              </Col>
              <Col span={6} style={{ textAlign: "right" }}>
                <div style={{ fontWeight: "bold" }}>{invoice?.eInvoiceNo}</div>
                <div>
                  {/* {convertToDateAndTimeDDMMMYYYYHHMMSS(invoice?.eInvoiceDate)} */}
                  {invoice?.eInvoiceDate} {invoice?.eInvoiceTime}
                </div>
              </Col>
            </Row>

            <Row gutter={24}>
              <Col span={18} className="sqAuditLogTitle">
                <div> AUDIT LOG</div>
              </Col>
            </Row>
            <Row gutter={24}>
              <Col span={18} className="sqAuditLogSubTitle">
                e-Invoice action tracker
              </Col>
            </Row>
            <Tabs defaultActiveKey="1" onTabClick={handleOnTabClickStatus}>
              <TabPane
                tab={
                  <span
                    className={`tabPaneText ${
                      activeTabKey === "1" ? "selectedTab" : ""
                    }`}
                  >
                    HTML
                  </span>
                }
                key="1"
              >
                <Card
                  bordered={false}
                  style={{ boxShadow: "none" }}
                  bodyStyle={{ paddingLeft: 0, paddingRight: 0 }}
                >
                  <Row gutter={24}>
                    <Col span={24}>
                      {auditLogs.map((item: any, index: any) => {
                        console.log(item, "++++++++++++++");
                        return (
                          <>
                            <div className="sqAuditLogAttempt">
                              Attempt {length - index}.0
                            </div>
                            <Steps
                              current={1}
                              className="sqAuditLogShow"
                              direction="vertical"
                              items={getItems(item, invoice?.eInvoiceStatus)}
                            />
                          </>
                        );
                      })}
                    </Col>
                  </Row>
                </Card>
              </TabPane>

              <TabPane
                tab={
                  <span
                    className={`tabPaneText ${
                      activeTabKey === "1" ? "selectedTab" : ""
                    }`}
                  >
                    JSON
                  </span>
                }
                key="2"
              >
                {" "}
                <Card
                  bordered={false}
                  style={{ boxShadow: "none" }}
                  bodyStyle={{ paddingLeft: 0, paddingRight: 0 }}
                >
                  <Row gutter={24}>
                    <Col span={24}>
                    {console.log(console.log(auditLogs, "-----------"))}
                      {auditLogs.map((item: any, index: number) => {
                        const itemLength = item.length; // Get the length of the current item

                        return (
                          <>
                            <div
                              className="sqAuditLogAttemptJson"
                              style={{
                                color:
                                  item[itemLength - 1]?.validationStatus ===
                                    "invalid" ||
                                  item[itemLength - 1]?.validationStatus ===
                                    "failed" ||
                                  item[itemLength - 1]?.validationStatus ===
                                    "cancelled" ||
                                  item[itemLength - 1]?.validationStatus ===
                                    "rejected"
                                    ? "#FF0909"
                                    : "#42DB1B",
                              }}
                            >
                              Attempt {length - index}.0 -{" "}
                              {capitalizeFirstLetter(
                                item[itemLength - 1]?.validationStatus
                              )}
                            </div>
                            <div className="sqAuditLogJson">
                              {getJsonItems(
                                item,
                                invoice?.eInvoiceStatus,
                                index
                              ).map((item: any, innerIndex: number) => {
                                return (
                                  <div key={index + innerIndex}>
                                    <p className="sqAuditLogJsonTitle">
                                      {item.title}
                                    </p>
                                    {item.description}
                                  </div>
                                );
                              })}
                            </div>
                          </>
                        );
                      })}
                    </Col>
                  </Row>
                </Card>
              </TabPane>
            </Tabs>
          </div>

          <div
            style={{
              float: "right",
              borderRadius: 8,
              border: "2px #2C7E68 solid",
              justifyContent: "center",
              alignItems: "center",
              position: "relative",
            }}
          >
            <Button
              data-testid="details"
              onClick={() => {
                isJson ? downloadInvoiceAsPDF() : downloadInvoiceAsTxt();
              }}
              style={{
                color: "#2C7E68",
                fontSize: 16,
                padding: "8px",
                border: 0,
              }}
            >
              <svg
                width="112"
                height="25"
                viewBox="0 0 112 25"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M17.9303 9.50491V17.7813C17.9303 18.3223 17.7153 18.8412 17.3328 19.2237C16.9502 19.6063 16.4314 19.8212 15.8904 19.8212H6.37094C5.82993 19.8212 5.31107 19.6063 4.92852 19.2237C4.54597 18.8412 4.33105 18.3223 4.33105 17.7813V4.18209C4.33105 3.64108 4.54597 3.12223 4.92852 2.73968C5.31107 2.35713 5.82993 2.14221 6.37094 2.14221H10.5676C10.9281 2.14227 11.2739 2.2855 11.5289 2.54041L17.5321 8.54361C17.787 8.79859 17.9302 9.14436 17.9303 9.50491Z"
                  fill="white"
                  stroke="#2C7E68"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M11.1304 2.48206V7.58176C11.1304 7.94243 11.2736 8.28833 11.5287 8.54337C11.7837 8.7984 12.1296 8.94168 12.4903 8.94168H17.59"
                  stroke="#2C7E68"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M8.50913 11.9607C8.9111 11.9607 9.20441 12.0473 9.38905 12.2206C9.5737 12.3925 9.66603 12.6297 9.66603 12.9322C9.66603 13.0686 9.64543 13.1993 9.60424 13.3243C9.56305 13.4478 9.49558 13.5579 9.40184 13.6545C9.30951 13.7511 9.18594 13.8278 9.03112 13.8846C8.8763 13.94 8.68526 13.9677 8.458 13.9677H8.17463V15.0756H7.51416V11.9607H8.50913ZM8.47504 12.5019H8.17463V13.4265H8.39195C8.51552 13.4265 8.62276 13.4102 8.71367 13.3775C8.80457 13.3448 8.87488 13.2937 8.92459 13.2241C8.9743 13.1545 8.99916 13.065 8.99916 12.9557C8.99916 12.8023 8.95655 12.6886 8.87133 12.6148C8.7861 12.5395 8.65401 12.5019 8.47504 12.5019Z"
                  fill="#FF302B"
                />
                <path
                  d="M12.8384 13.4883C12.8384 13.8391 12.771 14.1324 12.636 14.3682C12.5025 14.6026 12.3086 14.7794 12.0544 14.8987C11.8001 15.0166 11.494 15.0756 11.1361 15.0756H10.2541V11.9607H11.232C11.5587 11.9607 11.842 12.0189 12.0821 12.1354C12.3221 12.2504 12.5082 12.4216 12.6403 12.6489C12.7724 12.8747 12.8384 13.1545 12.8384 13.4883ZM12.1524 13.5053C12.1524 13.2752 12.1183 13.0863 12.0501 12.9386C11.9834 12.7895 11.8839 12.6794 11.7518 12.6084C11.6212 12.5374 11.4592 12.5019 11.2661 12.5019H10.9145V14.5301H11.1979C11.5203 14.5301 11.7597 14.4442 11.9159 14.2724C12.0736 14.1005 12.1524 13.8448 12.1524 13.5053Z"
                  fill="#FF302B"
                />
                <path
                  d="M14.1338 15.0756H13.484V11.9607H15.2694V12.5019H14.1338V13.3051H15.1906V13.8441H14.1338V15.0756Z"
                  fill="#FF302B"
                />
                <ellipse
                  cx="16.6515"
                  cy="18.6088"
                  rx="3.53332"
                  ry="3.53332"
                  fill="#2C7E68"
                />
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M18.6521 18.1993L16.6515 21.1613L14.6509 18.1993H15.7853V16.0567H17.5179V18.1993H18.6521Z"
                  fill="white"
                />
                <path
                  d="M43.1719 12.3219C43.1719 13.6084 42.9245 14.6839 42.4297 15.5485C41.9401 16.4078 41.2292 17.0563 40.2969 17.4938C39.3646 17.9261 38.2422 18.1422 36.9297 18.1422H33.6953V6.72034H37.2812C38.4792 6.72034 39.5182 6.93388 40.3984 7.36096C41.2786 7.78284 41.9609 8.41044 42.4453 9.24377C42.9297 10.0719 43.1719 11.0979 43.1719 12.3219ZM40.6562 12.3844C40.6562 11.5406 40.5312 10.8479 40.2812 10.3063C40.0365 9.7594 39.6719 9.35575 39.1875 9.09534C38.7083 8.83492 38.1146 8.70471 37.4062 8.70471H36.1172V16.1422H37.1562C38.3385 16.1422 39.2161 15.8271 39.7891 15.1969C40.3672 14.5667 40.6562 13.6292 40.6562 12.3844ZM53.2891 13.7594C53.2891 14.4886 53.1901 15.1344 52.9922 15.6969C52.7995 16.2594 52.5156 16.736 52.1406 17.1266C51.7708 17.512 51.3229 17.8037 50.7969 18.0016C50.276 18.1995 49.6875 18.2985 49.0312 18.2985C48.4167 18.2985 47.8516 18.1995 47.3359 18.0016C46.8255 17.8037 46.3802 17.512 46 17.1266C45.625 16.736 45.3333 16.2594 45.125 15.6969C44.9219 15.1344 44.8203 14.4886 44.8203 13.7594C44.8203 12.7906 44.9922 11.9703 45.3359 11.2985C45.6797 10.6266 46.1693 10.1162 46.8047 9.76721C47.4401 9.41825 48.1979 9.24377 49.0781 9.24377C49.8958 9.24377 50.6198 9.41825 51.25 9.76721C51.8854 10.1162 52.3828 10.6266 52.7422 11.2985C53.1068 11.9703 53.2891 12.7906 53.2891 13.7594ZM47.25 13.7594C47.25 14.3323 47.3125 14.8141 47.4375 15.2047C47.5625 15.5953 47.7578 15.8896 48.0234 16.0875C48.2891 16.2854 48.6354 16.3844 49.0625 16.3844C49.4844 16.3844 49.8255 16.2854 50.0859 16.0875C50.3516 15.8896 50.5443 15.5953 50.6641 15.2047C50.7891 14.8141 50.8516 14.3323 50.8516 13.7594C50.8516 13.1813 50.7891 12.7021 50.6641 12.3219C50.5443 11.9365 50.3516 11.6474 50.0859 11.4547C49.8203 11.262 49.474 11.1656 49.0469 11.1656C48.4167 11.1656 47.9583 11.3818 47.6719 11.8141C47.3906 12.2464 47.25 12.8948 47.25 13.7594ZM62.4375 18.1422L61.7656 15.0875C61.7292 14.9052 61.6693 14.637 61.5859 14.2828C61.5026 13.9235 61.4115 13.5406 61.3125 13.1344C61.2188 12.7229 61.1302 12.3427 61.0469 11.9938C60.9688 11.6448 60.9115 11.3896 60.875 11.2281H60.8047C60.7682 11.3896 60.7109 11.6448 60.6328 11.9938C60.5547 12.3427 60.4661 12.7229 60.3672 13.1344C60.2734 13.5459 60.1849 13.9339 60.1016 14.2985C60.0182 14.6578 59.9557 14.9313 59.9141 15.1188L59.2109 18.1422H56.6484L54.1641 9.40784H56.5391L57.5469 13.275C57.6146 13.5459 57.6797 13.8688 57.7422 14.2438C57.8047 14.6136 57.8594 14.9729 57.9062 15.3219C57.9583 15.6656 57.9974 15.9391 58.0234 16.1422H58.0859C58.0964 15.9912 58.1172 15.7906 58.1484 15.5406C58.1849 15.2906 58.224 15.0328 58.2656 14.7672C58.3125 14.4964 58.3542 14.2542 58.3906 14.0406C58.4323 13.8219 58.4635 13.6735 58.4844 13.5953L59.5625 9.40784H62.1875L63.2109 13.5953C63.2474 13.7464 63.2943 13.986 63.3516 14.3141C63.4141 14.6422 63.4688 14.9808 63.5156 15.3297C63.5625 15.6735 63.5885 15.9443 63.5938 16.1422H63.6562C63.6771 15.9651 63.7135 15.7021 63.7656 15.3531C63.8177 15.0042 63.8776 14.6396 63.9453 14.2594C64.0182 13.874 64.0911 13.5459 64.1641 13.275L65.2109 9.40784H67.5469L65.0312 18.1422H62.4375ZM73.9219 9.24377C74.8542 9.24377 75.6042 9.49898 76.1719 10.0094C76.7396 10.5146 77.0234 11.3271 77.0234 12.4469V18.1422H74.6406V13.0406C74.6406 12.4156 74.526 11.9443 74.2969 11.6266C74.0729 11.3089 73.7188 11.15 73.2344 11.15C72.5052 11.15 72.0078 11.3974 71.7422 11.8922C71.4766 12.387 71.3438 13.1005 71.3438 14.0328V18.1422H68.9609V9.40784H70.7812L71.1016 10.525H71.2344C71.4219 10.2229 71.6536 9.97815 71.9297 9.79065C72.2109 9.60315 72.5208 9.46513 72.8594 9.37659C73.2031 9.28805 73.5573 9.24377 73.9219 9.24377ZM81.8594 18.1422H79.4766V5.98596H81.8594V18.1422ZM92.3047 13.7594C92.3047 14.4886 92.2057 15.1344 92.0078 15.6969C91.8151 16.2594 91.5312 16.736 91.1562 17.1266C90.7865 17.512 90.3385 17.8037 89.8125 18.0016C89.2917 18.1995 88.7031 18.2985 88.0469 18.2985C87.4323 18.2985 86.8672 18.1995 86.3516 18.0016C85.8411 17.8037 85.3958 17.512 85.0156 17.1266C84.6406 16.736 84.349 16.2594 84.1406 15.6969C83.9375 15.1344 83.8359 14.4886 83.8359 13.7594C83.8359 12.7906 84.0078 11.9703 84.3516 11.2985C84.6953 10.6266 85.1849 10.1162 85.8203 9.76721C86.4557 9.41825 87.2135 9.24377 88.0938 9.24377C88.9115 9.24377 89.6354 9.41825 90.2656 9.76721C90.901 10.1162 91.3984 10.6266 91.7578 11.2985C92.1224 11.9703 92.3047 12.7906 92.3047 13.7594ZM86.2656 13.7594C86.2656 14.3323 86.3281 14.8141 86.4531 15.2047C86.5781 15.5953 86.7734 15.8896 87.0391 16.0875C87.3047 16.2854 87.651 16.3844 88.0781 16.3844C88.5 16.3844 88.8411 16.2854 89.1016 16.0875C89.3672 15.8896 89.5599 15.5953 89.6797 15.2047C89.8047 14.8141 89.8672 14.3323 89.8672 13.7594C89.8672 13.1813 89.8047 12.7021 89.6797 12.3219C89.5599 11.9365 89.3672 11.6474 89.1016 11.4547C88.8359 11.262 88.4896 11.1656 88.0625 11.1656C87.4323 11.1656 86.974 11.3818 86.6875 11.8141C86.4062 12.2464 86.2656 12.8948 86.2656 13.7594ZM97.8516 9.22815C99.0234 9.22815 99.9219 9.48336 100.547 9.99377C101.172 10.5042 101.484 11.2802 101.484 12.3219V18.1422H99.8203L99.3594 16.9547H99.2969C99.0469 17.2672 98.7917 17.5224 98.5312 17.7203C98.2708 17.9183 97.9714 18.0641 97.6328 18.1578C97.2943 18.2516 96.8828 18.2985 96.3984 18.2985C95.8828 18.2985 95.4193 18.1995 95.0078 18.0016C94.6016 17.8037 94.2812 17.5016 94.0469 17.0953C93.8125 16.6839 93.6953 16.163 93.6953 15.5328C93.6953 14.6058 94.0208 13.9235 94.6719 13.486C95.3229 13.0433 96.2995 12.7985 97.6016 12.7516L99.1172 12.7047V12.3219C99.1172 11.8636 98.9974 11.5276 98.7578 11.3141C98.5182 11.1005 98.1849 10.9938 97.7578 10.9938C97.3359 10.9938 96.9219 11.0537 96.5156 11.1735C96.1094 11.2933 95.7031 11.4443 95.2969 11.6266L94.5078 10.0172C94.9714 9.77242 95.4896 9.57971 96.0625 9.43909C96.6406 9.29846 97.237 9.22815 97.8516 9.22815ZM99.1172 14.0953L98.1953 14.1266C97.4245 14.1474 96.888 14.2854 96.5859 14.5406C96.2891 14.7959 96.1406 15.1318 96.1406 15.5485C96.1406 15.913 96.2474 16.1735 96.4609 16.3297C96.6745 16.4808 96.9531 16.5563 97.2969 16.5563C97.8073 16.5563 98.237 16.4052 98.5859 16.1031C98.9401 15.8011 99.1172 15.3714 99.1172 14.8141V14.0953ZM106.711 18.2985C105.737 18.2985 104.943 17.9183 104.328 17.1578C103.719 16.3922 103.414 15.2698 103.414 13.7906C103.414 12.2959 103.724 11.1656 104.344 10.4C104.964 9.62919 105.773 9.24377 106.773 9.24377C107.19 9.24377 107.557 9.30107 107.875 9.41565C108.193 9.53023 108.466 9.68388 108.695 9.87659C108.93 10.0693 109.128 10.2854 109.289 10.525H109.367C109.336 10.3584 109.297 10.1136 109.25 9.79065C109.208 9.46252 109.188 9.12659 109.188 8.78284V5.98596H111.578V18.1422H109.75L109.289 17.0094H109.188C109.036 17.249 108.846 17.4677 108.617 17.6656C108.393 17.8584 108.125 18.012 107.812 18.1266C107.5 18.2412 107.133 18.2985 106.711 18.2985ZM107.547 16.4C108.198 16.4 108.656 16.2073 108.922 15.8219C109.193 15.4313 109.336 14.8453 109.352 14.0641V13.8063C109.352 12.9573 109.221 12.3089 108.961 11.861C108.701 11.4078 108.216 11.1813 107.508 11.1813C106.982 11.1813 106.57 11.4078 106.273 11.861C105.977 12.3141 105.828 12.9677 105.828 13.8219C105.828 14.6761 105.977 15.3193 106.273 15.7516C106.576 16.1839 107 16.4 107.547 16.4Z"
                  fill="#2C7E68"
                />
              </svg>
            </Button>
          </div>
        </Card>
      </ConfigProvider>
    );
  };

  const handleOnTabClickStatus = () => {
    if (isJson) setIsJson(false);
    else setIsJson(true);
  };

  return (
    <ModalForm
      open={show}
      title={false}
      width={1200}
      initialValues={auditLogs}
      trigger={<>{children}</>}
      submitter={{
        resetButtonProps: {
          style: {
            display: "none",
          },
        },
        submitButtonProps: {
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
          close();
        },
        confirmLoading: loading,
        destroyOnClose: true,
      }}
    >
      {getModalContent()}
    </ModalForm>
  );
};

export default AuditLogsViewComponent;
