import { convertToLocalDateTime } from "@/utils/day-js";
import { Col, ConfigProvider, Descriptions, QRCode, Row, Tag } from "antd";
import enUS from "antd/lib/locale/en_US";
import LabelWithErrorComponent from "./LabelWithError";

interface Props {
  invoice: any;
  isShowError: boolean;
  error: any;
}

const InvoiceDetailsComponent: React.FC<Props> = (props) => {
  const { invoice, isShowError, error } = props;
  console.log("props invoic details", props);
  const invoiceTypesToDisplayAsInvoice = ["ZSER", "ZBV", "ZF2", "DR"];
  const CNToDisplay = ["ZG2", "ZRE", "ZRV"];
  const DNToDisplay = ["ZL2"];
  const SBInvoiceToDisplay = ["RE", "KR", "D5", "ZR", "D1", "D2"];
  const SBCNToDisplay = ["KG ", "D6"];

  const invoiceType = invoice?.invoiceType;

  let displayText;
  if (invoiceTypesToDisplayAsInvoice.includes(invoiceType)) {
    displayText = "Invoice";
  } else if (CNToDisplay.includes(invoiceType)) {
    displayText = "Credit Note";
  } else if (DNToDisplay.includes(invoiceType)) {
    displayText = "Debit Note";
  } else if (SBInvoiceToDisplay.includes(invoiceType)) {
    displayText = "Self-billed Invoice";
  } else if (SBCNToDisplay.includes(invoiceType)) {
    displayText = "Self-billed Credit Note";
  } else {
    displayText = invoiceType || " ";
  }
  // console.log("InvoiceDetailcomponent", props);

  const goToInvoiceDetails = (eInvoiceNo: string, eInvoiceDate: any) => {
    // Convert the string to a Date object
    const dateObject = new Date(eInvoiceDate ?? new Date());

    // Get the year using the getFullYear method
    const year = dateObject.getFullYear();

    // Encode the invoice number to handle special characters
    const encodedInvoiceNo = encodeURIComponent(eInvoiceNo);

    console.log("eInvoiceNo", encodedInvoiceNo);

    // Open the invoice details page in a new tab with the encoded invoice number and year
    window.open(`/invoice/view/${encodedInvoiceNo}?year=${year}`, "_blank");
  };
  const getOriginalInvoiceError = () => {
    if (invoice?.originalInvRefNo && invoice.invoiceType === "01") {
      return {
        originalIrbmUIN: [
          "The original invoice number is not applicable to this type.",
        ],
      };
    }
    return error;
  };

  return (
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
            contentStyle={{ color: "#504C4C", fontSize: 14, fontWeight: 400 }}
            size={"small"}
            layout="vertical"
          >
            <Descriptions.Item
              label={
                <LabelWithErrorComponent
                  isShowError={isShowError}
                  error={error}
                  label="Type"
                  field="invoiceType"
                ></LabelWithErrorComponent>
              }
              contentStyle={{ paddingBottom: 16 }}
              span={3}
            >
              {displayText}

              {invoice?.isConsolidated && (
                <Tag
                  color={"magenta"}
                  style={{ textTransform: "capitalize", marginLeft: "8px" }}
                >
                  Consolidated
                </Tag>
              )}
              {invoice?.isSelfInvoice && (
                <Tag
                  color={"processing"}
                  style={{ textTransform: "capitalize", marginLeft: "8px" }}
                >
                  Self-billed
                </Tag>
              )}
            </Descriptions.Item>

            <Descriptions.Item
              label={
                <LabelWithErrorComponent
                  isShowError={isShowError}
                  error={error}
                  label="Version"
                  field="invoiceVersion"
                ></LabelWithErrorComponent>
              }
              style={{
                textTransform: "capitalize",
              }}
              contentStyle={{ width: "70px", paddingBottom: 16 }}
              span={3}
            >
              {invoice?.invoiceVersion || " "}
            </Descriptions.Item>
          </Descriptions>
        </Col>
        <Col span={10}>
          <Descriptions
            style={{
              marginBottom: 32,
            }}
            colon={false}
            labelStyle={{
              width: "200px",
              color: "#504C4C",
              fontSize: 12,
              fontWeight: 600,
            }}
            size={"small"}
            layout="vertical"
            contentStyle={{ color: "#504C4C", fontSize: 14, fontWeight: 400 }}
          >
            <Descriptions.Item
              label={
                <LabelWithErrorComponent
                  isShowError={isShowError}
                  error={getOriginalInvoiceError()}
                  label="Original Invoice number"
                  field="originalIrbmUIN"
                ></LabelWithErrorComponent>
              }
              style={{ width: "150px" }}
              contentStyle={{
                paddingBottom: 16,
                display: "flex",
                flexWrap: "wrap",
              }}
              span={3}
            >
              {Array.isArray(invoice?.originalInvRefNo) ? (
                invoice?.originalInvRefNo.map((refNo: any) => (
                  <span
                    key={refNo}
                    style={{
                      cursor: "pointer",
                      paddingRight: 10,
                      display: "flex",
                    }}
                    onClick={() => {
                      goToInvoiceDetails(refNo, invoice?.originaleInvoiceDate);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        goToInvoiceDetails(
                          refNo,
                          invoice?.originaleInvoiceDate
                        );
                      }
                    }}
                  >
                    {refNo}
                    <svg
                      width="25"
                      height="25"
                      viewBox="0 0 25 25"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <g id="icon/link">
                        <path
                          id="Vector"
                          d="M5.77195 12.9434C5.77195 11.5754 6.88395 10.4634 8.25195 10.4634H11.452V8.94336H8.25195C6.04395 8.94336 4.25195 10.7354 4.25195 12.9434C4.25195 15.1514 6.04395 16.9434 8.25195 16.9434H11.452V15.4234H8.25195C6.88395 15.4234 5.77195 14.3114 5.77195 12.9434ZM9.05195 13.7434H15.452V12.1434H9.05195V13.7434ZM16.252 8.94336H13.052V10.4634H16.252C17.62 10.4634 18.732 11.5754 18.732 12.9434C18.732 14.3114 17.62 15.4234 16.252 15.4234H13.052V16.9434H16.252C18.46 16.9434 20.252 15.1514 20.252 12.9434C20.252 10.7354 18.46 8.94336 16.252 8.94336Z"
                          fill="#2D9CDB"
                        />
                      </g>
                    </svg>
                  </span>
                ))
              ) : (
                <div>
                  {invoice?.originalInvRefNo || ""}
                  {invoice?.originalInvRefNo && (
                    <a
                      href={`/invoice/view/${encodeURIComponent(
                        invoice?.originalInvRefNo
                      )}?year=${new Date(
                        invoice?.originaleInvoiceDate ?? new Date()
                      ).getFullYear()}`}
                      style={{
                        cursor: "pointer",
                        paddingLeft: 10,
                        display: "flex",
                      }}
                      target="_blank" 
                    >
                      <svg
                        width="25"
                        height="25"
                        viewBox="0 0 25 25"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <g id="icon/link">
                          <path
                            id="Vector"
                            d="M5.77195 12.9434C5.77195 11.5754 6.88395 10.4634 8.25195 10.4634H11.452V8.94336H8.25195C6.04395 8.94336 4.25195 10.7354 4.25195 12.9434C4.25195 15.1514 6.04395 16.9434 8.25195 16.9434H11.452V15.4234H8.25195C6.88395 15.4234 5.77195 14.3114 5.77195 12.9434ZM9.05195 13.7434H15.452V12.1434H9.05195V13.7434ZM16.252 8.94336H13.052V10.4634H16.252C17.62 10.4634 18.732 11.5754 18.732 12.9434C18.732 14.3114 17.62 15.4234 16.252 15.4234H13.052V16.9434H16.252C18.46 16.9434 20.252 15.1514 20.252 12.9434C20.252 10.7354 18.46 8.94336 16.252 8.94336Z"
                            fill="#2D9CDB"
                          />
                        </g>
                      </svg>
                    </a>
                  )}
                </div>
              )}
            </Descriptions.Item>

            {/* <Descriptions.Item
              label="Related e-Invoice"
              style={{
                width: "250px",
              }}
              span={3}
              contentStyle={{ display: "flow", paddingBottom: 16 }}
            >
              {invoice?.riginaleInvoiceNo == "NA" &&
                invoice?.childInvoiceList?.map((item: any) => (
                  <>
                    <div
                      style={{
                        cursor: "pointer",
                        display: "flex",
                      }}
                      key={item?.eInvoiceNo}
                      onClick={() => {
                        goToInvoiceDetails(
                          item?.eInvoiceNo,
                          item?.eInvoiceDate
                        );
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          goToInvoiceDetails(
                            item?.eInvoiceNo,
                            item?.eInvoiceDate
                          );
                        }
                      }}
                    >
                      <span>{item?.invoiceType}</span>
                      &nbsp;&nbsp;&nbsp;&nbsp; {item?.eInvoiceNo} &nbsp;&nbsp;
                      <span>
                        <svg
                          width="25"
                          height="25"
                          viewBox="0 0 25 25"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <g id="icon/link">
                            <path
                              id="Vector"
                              d="M5.77195 12.9434C5.77195 11.5754 6.88395 10.4634 8.25195 10.4634H11.452V8.94336H8.25195C6.04395 8.94336 4.25195 10.7354 4.25195 12.9434C4.25195 15.1514 6.04395 16.9434 8.25195 16.9434H11.452V15.4234H8.25195C6.88395 15.4234 5.77195 14.3114 5.77195 12.9434ZM9.05195 13.7434H15.452V12.1434H9.05195V13.7434ZM16.252 8.94336H13.052V10.4634H16.252C17.62 10.4634 18.732 11.5754 18.732 12.9434C18.732 14.3114 17.62 15.4234 16.252 15.4234H13.052V16.9434H16.252C18.46 16.9434 20.252 15.1514 20.252 12.9434C20.252 10.7354 18.46 8.94336 16.252 8.94336Z"
                              fill="#2D9CDB"
                            />
                          </g>
                        </svg>
                      </span>
                    </div>
                  </>
                ))}
            </Descriptions.Item> */}
          </Descriptions>
        </Col>
        <Col
          span={6}
          style={{
            alignContent: "flex-start",
            justifyContent: "flex-start",
            alignItems: "flex-start",
            alignSelf: "flex-start",
          }}
        >
          <Descriptions
            style={{
              alignContent: "flex-start",
              justifyContent: "flex-start",
              alignItems: "flex-start",
              alignSelf: "flex-start",
            }}
            labelStyle={{ color: "#504C4C", fontSize: 12, fontWeight: 600 }}
            contentStyle={{ color: "#504C4C", fontSize: 14, fontWeight: 400 }}
          >
            <Descriptions.Item
              style={{
                alignContent: "center",
                justifyContent: "center",
                alignItems: "flex-start",
                alignSelf: "flex-start",
                //display: "flex",
              }}
            >
              {invoice?.IrbmUIN &&
              invoice?.IrbmLongID &&
              (invoice?.eInvoiceStatus === "accepted" ||
                invoice?.eInvoiceStatus === "validated" ||
                invoice?.eInvoiceStatus === "cancelled") ? (
                <div>
                  <div style={{ display: "flex", justifyContent: "center" }}>
                    <QRCode
                      status={"active"}
                      value={
                        invoice.IrbmUIN && invoice.IrbmLongID
                          ? `${invoice?.qrCodeLink}`
                          : "-"
                      }
                      style={{
                        justifyContent: "center",
                      }}
                    />
                  </div>

                  <div
                    style={{
                      textAlign: "center",
                      paddingTop: 10,
                      fontWeight: "600",
                    }}
                  >
                    UUID : {`${invoice?.IrbmUIN}` || ""}
                    {/* UIN : {`${invoice?.IrbmUIN}`} */}
                  </div>
                  <div
                    style={{
                      textAlign: "center",
                      fontWeight: "600",
                    }}
                  >
                    {`${
                      invoice?.validatedDateTime
                        ? convertToLocalDateTime(invoice?.validatedDateTime)
                        : ""
                    }`}
                  </div>

                  <div style={{ textAlign: "center" }}>
                    <a
                      style={{ textAlign: "center" }}
                      target="_blank"
                      href={
                        invoice.IrbmUIN && invoice.IrbmLongID
                          ? `${invoice?.qrCodeLink}`
                          : "-"
                      }
                    >
                      Validation link
                    </a>
                  </div>
                </div>
              ) : (
                ""
              )}
            </Descriptions.Item>
          </Descriptions>
        </Col>
      </Row>
    </ConfigProvider>
  );
};

export default InvoiceDetailsComponent;
