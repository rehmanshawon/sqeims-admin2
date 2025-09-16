import { convertToDate, convertToLocalDateTime } from "@/utils/day-js";
import { decimalSeparatorInThousand } from "@/utils/separator";
import { ActionType } from "@ant-design/pro-components";
import { useAccess } from "@umijs/max";
import {
  Button,
  Col,
  ConfigProvider,
  Descriptions,
  QRCode,
  Row,
  Table,
  Tag,
  Typography,
} from "antd";
import type { ColumnsType } from "antd/es/table";
import enUS from "antd/lib/locale/en_US";
import { FC, useEffect, useRef, useState } from "react";

import html2canvas from "html2canvas";
import jsPDF from "jspdf";

const { Text } = Typography;

interface ModalProps {
  record: any;
}

interface DataType {
  key: string;
  item: any;
  orderQuanity: any;
  pricePerUnit: any;
  unit: any;
  deliveryQuantiy: any;
  sstCategory: any;
  totalExclusiveSST: any;
  sstAmount: any;
  totalInclusiveSST: any;
}

const BasicInvoiceViewComponent: FC<ModalProps> = (props) => {
  const { record } = props;
  const [buttonShow, setButtonShow] = useState<boolean>(true);
  const [invoiceTableData, setInvoiceTableData] = useState<any>([]);
  const actionRef = useRef<ActionType>();
  const access = useAccess();
  const [element, setElement] = useState(null);

  useEffect(() => {
  }, [buttonShow]);

  useEffect(() => {
    if (record?.invoiceDetail) {
      let arrayJson: {
        key: any;
        productTariffCode: any;
        productDescription: any;
        measurement: any;
        quantiy: any;
        unitPrice: any;
        discountRate: any;
        discountAmount: any;
        sstCategory: string;
        taxRate: string;
        taxAmount: string;
        classification: any;
        detailsOfTaxExemtion: string;
        invoiceCurrencyCode: string;
        totalExclusiveSST: number;
        sstAmount: number;
        totalInclusiveSST: number;
        total: any;
      }[] = [];
      record.invoiceDetail.map((i: any, index: any) => {
        let totalInclusiveSST =
          i?.subTotal && decimalSeparatorInThousand(i?.subTotal, 2);
        let taxamount =
          i?.taxAmount && decimalSeparatorInThousand(i?.taxAmount, 2);
        let totalExclusiveSST: any = 0.0;
        if (i?.subTotal && i?.taxAmount) {
          totalExclusiveSST =
            parseFloat(i?.subTotal) - parseFloat(i?.taxAmount);
        }

        arrayJson.push({
          key: index + 1,
          productTariffCode: i?.productTariffCode,
          productDescription: i?.productDescription,
          measurement: i?.measurement,
          quantiy: i?.quantity,
          unitPrice: decimalSeparatorInThousand(i?.unitPrice, 2),
          discountRate: i?.discountRate,
          discountAmount: decimalSeparatorInThousand(i?.discountAmount, 2),
          classification: record?.classification,
          sstCategory:
            (i?.taxType && i?.taxType?.taxTypeDescription?.toUpperCase()) ||
            " ",
          taxRate: i?.taxRate
            ? decimalSeparatorInThousand(i?.taxRate, 2) + "%"
            : "",
          taxAmount:
            (i?.taxAmount && decimalSeparatorInThousand(i?.taxAmount, 2)) ||
            0.0,
          detailsOfTaxExemtion: i?.detailsOfTaxExemtion || " ",
          invoiceCurrencyCode:
            (record?.invoiceCurrencyCode &&
              record?.invoiceCurrencyCode?.currencyCode) ||
            " ",
          totalExclusiveSST:
            (totalExclusiveSST && parseFloat(totalExclusiveSST).toFixed(2)) ||
            0.0,
          sstAmount:
            (i?.taxAmount && parseFloat(i?.taxAmount).toFixed(2)) || 0.0,
          totalInclusiveSST:
            (i?.subTotal && parseFloat(i?.subTotal).toFixed(2)) || 0.0,
          total:
            decimalSeparatorInThousand(i?.quantity * i?.unitPrice, 2) || 0.0,
        });
      });
      setInvoiceTableData(arrayJson);
    }
  }, [record]);

  const columns: ColumnsType<DataType> = [
    {
      title: "No.",
      align: "center",
      dataIndex: "key",
    },
    {
      title: "Product Description",
      align: "left",
      ellipsis: true,
      render: (entity: any) => {
        return (
          <Typography
            style={{ textAlign: "left", textTransform: "capitalize" }}
          >
            {/* <strong>Description :</strong> */}
            {entity?.productDescription}
            <br />
            <strong>Product Tariff Code :</strong> {entity?.productTariffCode}
            <br />
            <strong>Measurement (UOM) :</strong> {entity?.measurement}
            <br />
          </Typography>
        );
      },
    },

    {
      title: "Quanity",
      align: "center",
      dataIndex: "quantiy",
    },
    {
      title: "Unit Price",
      align: "right",
      dataIndex: "unitPrice",
    },
    {
      title: "Sub Total",
      align: "right",
      dataIndex: "total",
    },
    {
      title: "Discount Rate",
      align: "right",
      dataIndex: "discountRate",
    },
    {
      title: "Discount Amount",
      align: "right",
      dataIndex: "discountAmount",
    },
    {
      title: "Tax",
      align: "center",
      // dataIndex: "sstCategory",
      render: (entity: any) => {
        return (
          <Typography
            style={{
              // textAlign: "center",
              textTransform: "capitalize",
              wordWrap: "break-word",
              width: 50,
            }}
          >
            {`${entity?.sstCategory} (${entity?.taxRate})`}
          </Typography>
        );
      },
    },

    {
      title: "Total Amount (Exc. Tax)",
      align: "right",
      // ellipsis: true,
      dataIndex: "totalExclusiveSST",
      render: (entity: any) => {
        return (
          <Typography
            style={{
              textAlign: "right",
              textTransform: "capitalize",
              width: 90,
              wordBreak: "break-word",
            }}
          >
            {decimalSeparatorInThousand(entity, 2) || "-"}
          </Typography>
        );
      },
    },
    {
      title: "Tax Amount",
      align: "right",
      ellipsis: true,
      dataIndex: "sstAmount",
      render: (entity: any) => {
        return (
          <Typography
            style={{ textAlign: "right", textTransform: "capitalize" }}
          >
            {decimalSeparatorInThousand(entity, 2) || "-"}
          </Typography>
        );
      },
    },
    {
      title: "Total Amount (Inc. Tax)",
      align: "right",
      dataIndex: "totalInclusiveSST",
      // ellipsis: true,
      render: (entity: any) => {
        return (
          <Typography
            style={{
              textAlign: "right",
              textTransform: "capitalize",
              width: 90,
              wordBreak: "break-word",
            }}
          >
            {decimalSeparatorInThousand(entity, 2) || "-"}
          </Typography>
        );
      },
    },
  ];
  const getInvoiceCurrencyCode = (record: {
    invoiceCurrencyCode: { currencyCode: any };
  }) => {
    return record?.invoiceCurrencyCode?.currencyCode || " ";
  };
  const downloadInvoiceAsPDF = () => {
    // alert('downloading this invoice as pdf, please wait...')
    //'invoiceContainer'
    if (!element) return;
    const invoiceDom = element;

    // Capture the HTML content as an image
    html2canvas(invoiceDom)
      .then((canvas) => {
        const imgData = canvas.toDataURL("image/png");

        // Create a new jspdf instance
        const pdf = new jsPDF();

        // Add the image to the PDF document
        pdf.addImage(imgData, "JPEG", 0, 0, 210, 297);

        // Save the PDF file
        pdf.save("invoice.pdf");
      })
      .catch((error) => {
        console.error("Error generating PDF:", error);
      });

    // const doc = new jsPDF();
    // doc.html(element, {
    //   callback: function (doc) {
    //     doc.save();
    //   },
    //   x: 10,
    //   y: 10,
    //   width:210,
    //   height:297
    // });
  };

  return (
    <ConfigProvider locale={enUS}>
      <Button
        data-testid="details"
        type="primary"
        onClick={() => {
          downloadInvoiceAsPDF();
        }}
      >
        Download PDF
      </Button>
      <div
        id="invoiceContainer"
        ref={(el) => setElement(el)}
        style={{ padding: "20px" }}
      >
        <Row gutter={24}>
          <Col span={18}>
            <Descriptions
              style={{ marginBottom: 32 }}
              colon={false}
              labelStyle={{ width: "150px" }}
              size={"small"}
              // bordered
            >
              <Descriptions.Item
                label="E-Invoice No."
                style={{
                  fontWeight: "bold",
                  textTransform: "capitalize",
                  width: "100px",
                }}
                span={3}
              >
                :
                <Tag bordered={false} color="blue">
                  {record?.eInvoiceNo || " "}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item
                label="IrbmUIN No."
                style={{
                  // fontWeight: "bold",
                  textTransform: "capitalize",
                  width: "70px",
                }}
                span={3}
              >
                : {record?.IrbmUIN || " "}
              </Descriptions.Item>

              <Descriptions.Item
                label="Classifications"
                style={{
                  fontWeight: "bold",
                  textTransform: "capitalize",
                  width: "100px",
                }}
                span={3}
              >
                :{" "}
                {record?.classification ? (
                  <>
                    {record?.classification?.classificationCode} -{" "}
                    {record?.classification?.classificationDescription}
                  </>
                ) : (
                  ""
                )}
              </Descriptions.Item>
            </Descriptions>
          </Col>
          <Col span={6}>
            <Descriptions
              style={{ marginBottom: 32 }}
              colon={false}
              labelStyle={{ width: "150px" }}
              size={"small"}
              // bordered
            >
              <Descriptions.Item
                label="Invoice Type"
                style={{
                  // fontWeight: "bold",
                  textTransform: "capitalize",
                  width: "70px",
                }}
                span={3}
              >
                :{" "}
                {(record?.invoiceType &&
                  record?.invoiceType?.invoiceTypeExample) ||
                  " "}
              </Descriptions.Item>
              <Descriptions.Item
                label="Invoice Status"
                style={{
                  fontWeight: "bold",
                  textTransform: "capitalize",
                  width: "100px",
                }}
                span={3}
              >
                :
                <Tag
                  bordered={false}
                  color="blue"
                  style={{ fontSize: "18px", fontWeight: "bold" }}
                >
                  {record?.action || " "}
                </Tag>
              </Descriptions.Item>
            </Descriptions>
          </Col>
        </Row>
        <Row gutter={24}>
          <Col span={10}>
            <Descriptions
              style={{ marginBottom: 32 }}
              colon={false}
              labelStyle={{ width: "150px" }}
              size={"small"}
              // bordered
            >
              <Descriptions.Item
                label="Original E-Invoice No."
                style={{
                  // fontWeight: "bold",
                  textTransform: "capitalize",
                  width: "70px",
                }}
                span={3}
              >
                : {record?.originalInvRefNo || " "}
              </Descriptions.Item>
              <Descriptions.Item
                label="Invoice Version"
                style={{
                  textTransform: "capitalize",
                }}
                contentStyle={{ width: "70px" }}
                span={3}
              >
                : {record?.invoiceVersion || " "}
              </Descriptions.Item>

              <Descriptions.Item
                label="Date & Time Validation"
                style={{
                  textTransform: "capitalize",
                  width: "70px",
                }}
                span={3}
              >
                : {convertToLocalDateTime(record?.validatedDateTime) || " "}
              </Descriptions.Item>

              <Descriptions.Item
                label="Total Amount (Excluding Tax)"
                style={{
                  textTransform: "capitalize",
                  width: "70px",
                }}
                span={3}
              >
                :{" "}
                {(record?.totalExcludingTax &&
                  parseInt(record.totalExcludingTax).toFixed(2)) ||
                  " "}
              </Descriptions.Item>
              <Descriptions.Item
                label="Total Amount (Including Tax)"
                style={{
                  textTransform: "capitalize",
                  width: "70px",
                }}
              >
                :{" "}
                {(record?.totalIncludingTax &&
                  parseInt(record.totalIncludingTax).toFixed(2)) ||
                  " "}
              </Descriptions.Item>
            </Descriptions>
          </Col>
          <Col span={10}>
            <Descriptions
              style={{ marginBottom: 32 }}
              colon={false}
              labelStyle={{ width: "150px" }}
              size={"small"}
              // bordered
            >
              <Descriptions.Item
                label="Invoice Purpose"
                style={{
                  // fontWeight: "bold",
                  textTransform: "capitalize",
                  width: "70px",
                }}
                span={3}
              >
                : {record?.invoicePurpose || " "}
              </Descriptions.Item>

              <Descriptions.Item
                label="Invoice Date"
                style={{
                  // fontWeight: "bold",
                  textTransform: "capitalize",
                  width: "70px",
                }}
                span={3}
              >
                : {convertToLocalDateTime(record?.invoiceDate) || " "}
              </Descriptions.Item>

              <Descriptions.Item
                label="Invoice Currency Code"
                style={{
                  textTransform: "capitalize",
                  width: "70px",
                }}
                span={3}
              >
                :{" "}
                {getInvoiceCurrencyCode(record)}
              </Descriptions.Item>

              <Descriptions.Item
                label="Currency Exchange Rate"
                style={{
                  textTransform: "capitalize",
                  width: "70px",
                }}
                span={3}
              >
                :{" "}
                {(record?.exchangeRate &&
                  parseInt(record.exchangeRate).toFixed(2)) ||
                  " "}
              </Descriptions.Item>
              <Descriptions.Item
                label="Frequency of Billing"
                style={{
                  // fontWeight: "bold",
                  textTransform: "capitalize",
                  width: "70px",
                }}
                span={3}
              >
                :{" "}
                {record?.freqOfBilling?.freqOfBillTypeDescription
                  ? record?.freqOfBilling?.freqOfBillTypeDescription
                  : " "}
              </Descriptions.Item>
              <Descriptions.Item
                label="Billing Period"
                style={{
                  // fontWeight: "bold",
                  textTransform: "capitalize",
                  width: "70px",
                }}
                span={3}
              >
                {": "}
                {(record?.billingStartDate &&
                  record?.billingEndDate &&
                  convertToDate(record?.billingStartDate) +
                    " - " +
                    convertToDate(record?.billingEndDate)) ||
                  " "}
              </Descriptions.Item>
            </Descriptions>
          </Col>
          <Col
            span={4}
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
            >
              <Descriptions.Item
                style={{
                  alignContent: "flex-start",
                  justifyContent: "flex-start",
                  alignItems: "flex-start",
                  alignSelf: "flex-start",
                }}
              >
                {record && record?.IrbmUIN && (
                  <div>
                    <QRCode
                      // size={230}
                      bordered
                      status={"active"}
                      // onRefresh={}
                      value={
                        `https://sqeims-irbm-admin.skill-quetion.com/invoice/${record?.IrbmUIN}` ||
                        "-"
                      }
                      style={{
                        justifyContent: "flex-start",
                        alignItems: "flex-start",
                        alignSelf: "flex-start",
                      }}
                    />
                    <div style={{ textAlign: "center", fontWeight: "bold" }}>
                      UIN : {`${record?.IrbmUIN}`}
                    </div>
                    <div
                      style={{
                        textAlign: "center",
                        padding: "4px",
                        fontWeight: "bold",
                      }}
                    >
                      Validation Date :{" "}
                      {`${convertToLocalDateTime(record?.validatedDateTime)}`}
                    </div>
                  </div>
                )}
              </Descriptions.Item>
            </Descriptions>
          </Col>
        </Row>
        <Row gutter={24}>
          <Col span={24}>
            <Descriptions
              style={{ marginBottom: 32 }}
              title="Supplier’s Information"
              colon={false}
              labelStyle={{ width: "200px" }}
              size={"small"}
            >
              <Descriptions.Item
                label="Supplier’s TIN"
                style={{
                  textTransform: "capitalize",
                  width: "100px",
                }}
                span={2}
              >
                : {record?.supplier?.TIN || " "}
              </Descriptions.Item>
              <Descriptions.Item
                label="Supplier’s Registration No"
                style={{
                  // fontWeight: "bold",
                  textTransform: "capitalize",
                  width: "100px",
                }}
                span={2}
              >
                : {record?.supplier?.registrationNo || " "}
              </Descriptions.Item>
              <Descriptions.Item
                label="Supplier’s Passport No"
                style={{
                  // fontWeight: "bold",
                  textTransform: "capitalize",
                  width: "100px",
                }}
                span={2}
              >
                : {record?.supplier?.passportNumber || " "}
              </Descriptions.Item>
              <Descriptions.Item
                label="Supplier’s MykadID No"
                style={{
                  // fontWeight: "bold",
                  textTransform: "capitalize",
                  width: "100px",
                }}
                span={2}
              >
                : {record?.supplier?.mykadIdNo || " "}
              </Descriptions.Item>
              <Descriptions.Item
                label="Supplier’s SST Registration Number"
                style={{
                  // fontWeight: "bold",
                  textTransform: "capitalize",
                  width: "100px",
                }}
                span={2}
                contentStyle={{ textTransform: "capitalize" }}
              >
                : {record?.supplier?.sstRegistrationNumber || "-"}
              </Descriptions.Item>

              <Descriptions.Item
                label="MSIC Code"
                style={{
                  textTransform: "capitalize",
                  width: "70px",
                }}
                span={3}
              >
                :{" "}
                {(record?.supplier?.msicCode &&
                  record?.supplier?.msicCode?.msicDescription) ||
                  " "}
              </Descriptions.Item>

              <Descriptions.Item
                label="Business Activity"
                style={{
                  // fontWeight: "bold",
                  textTransform: "capitalize",
                  width: "70px",
                }}
                span={3}
              >
                : {record?.supplier?.businessActivityDescription || " "}
              </Descriptions.Item>

              <Descriptions.Item
                label="Supplier’s Tourism Tax Registration Number"
                style={{
                  textTransform: "capitalize",
                  width: "100px",
                }}
                span={2}
              >
                : {record?.supplier?.tourismTaxRegistrationNumber || " "}
              </Descriptions.Item>

              <Descriptions.Item
                label="Supplier’s Name"
                style={{
                  textTransform: "capitalize",
                  width: "100px",
                }}
                span={2}
              >
                : {record?.supplier?.name || "-"}
              </Descriptions.Item>

              <Descriptions.Item
                label="Supplier’s Address"
                style={{
                  // fontWeight: "bold",
                  textTransform: "capitalize",
                  width: "100px",
                }}
                span={2}
              >
                :{" "}
                {record?.supplier?.addressLine1 +
                  "," +
                  record?.supplier?.addressLine2 +
                  "," +
                  record?.supplier?.addressLine3 +
                  "," +
                  record?.supplier?.city +
                  "," +
                  record?.supplier?.postCode +
                  "," +
                  record?.supplier?.country || " "}
              </Descriptions.Item>

              <Descriptions.Item
                label="Supplier’s E-mail"
                style={{
                  width: "100px",
                }}
                span={2}
              >
                : {record?.supplier?.email || " "}
              </Descriptions.Item>
              <Descriptions.Item
                label="Supplier’s Website"
                style={{
                  width: "100px",
                }}
                span={2}
              >
                : {record?.supplier?.website || " "}
              </Descriptions.Item>
              <Descriptions.Item
                label="Supplier’s Contact Number"
                style={{
                  // fontWeight: "bold",
                  textTransform: "capitalize",
                  width: "100px",
                }}
                span={2}
              >
                : {record?.supplier?.contactNumber || " "}
              </Descriptions.Item>
            </Descriptions>
            {/* buyer Information */}
            <Descriptions
              style={{ marginBottom: 32 }}
              title={"Buyer’s Information"}
              colon={false}
              labelStyle={{ width: "200px" }}
              size={"small"}
              // bordered
            >
              <Descriptions.Item
                label="Buyer’s TIN"
                style={{
                  textTransform: "capitalize",
                  // fontWeight: "bold"
                  width: "100px",
                }}
                span={2}
              >
                : {record?.buyer?.TIN || " "}
              </Descriptions.Item>

              <Descriptions.Item
                label="Buyer’s Registration No."
                style={{
                  textTransform: "capitalize",
                  width: "100px",
                }}
                span={2}
              >
                : {record?.buyer?.registrationNo || " "}
              </Descriptions.Item>

              <Descriptions.Item
                label="Buyer’s Passport No."
                style={{
                  textTransform: "capitalize",
                  width: "100px",
                }}
                span={2}
              >
                : {record?.buyer?.passportNumber || " "}
              </Descriptions.Item>

              <Descriptions.Item
                label="Buyer’s MykadID No."
                style={{
                  textTransform: "capitalize",
                  width: "100px",
                }}
                span={2}
              >
                : {record?.buyer?.mykadIdNo || " "}
              </Descriptions.Item>

              <Descriptions.Item
                label="Buyer’s SST Registration Number"
                style={{
                  textTransform: "capitalize",
                  // fontWeight: "bold"
                }}
                span={2}
              >
                : {record?.buyer?.sstRegistrationNumber || " "}
              </Descriptions.Item>
              <Descriptions.Item
                label="Buyer’s Name"
                style={{
                  // fontWeight: "bold",
                  textTransform: "capitalize",
                  width: "100px",
                }}
                span={2}
              >
                : {record?.buyer?.name || " "}
              </Descriptions.Item>

              <Descriptions.Item
                label="Buyer's Address"
                style={{
                  // fontWeight: "bold",
                  textTransform: "capitalize",
                  width: "100px",
                }}
                span={2}
              >
                :{" "}
                {record?.buyer?.addressLine1 +
                  "," +
                  record?.buyer?.addressLine2 +
                  "," +
                  record?.buyer?.addressLine3 +
                  "," +
                  record?.buyer?.city +
                  "," +
                  record?.buyer?.postCode +
                  "," +
                  record?.buyer?.country || " "}
              </Descriptions.Item>

              <Descriptions.Item
                label="Buyer’s E-mail"
                style={{
                  width: "100px",
                }}
                span={2}
              >
                : {record?.buyer?.email || " "}
              </Descriptions.Item>

              <Descriptions.Item
                label="Buyer’s Contract No."
                style={{
                  width: "100px",
                }}
                span={2}
              >
                : {record?.buyer?.contactNumber || " "}
              </Descriptions.Item>

              <Descriptions.Item
                label="Buyer’s Website"
                style={{
                  width: "100px",
                }}
              >
                : {record?.buyer?.website || " "}
              </Descriptions.Item>
            </Descriptions>
          </Col>

          {invoiceTableData.length > 0 && (
            <Col>
              <Table
                columns={columns}
                dataSource={invoiceTableData}
                pagination={false}
                bordered
                scroll={{ x: true }}
                style={{ marginTop: 20 }}
                summary={(pageData) => {
                  let totalExclusivesst: any = 0.0;
                  let sstamount = 0.0;
                  let totalInclusivesst = 0.0;

                  pageData.forEach(
                    ({ totalExclusiveSST, sstAmount, totalInclusiveSST }) => {
                      totalExclusivesst =
                        parseFloat(totalExclusivesst) +
                        parseFloat(totalExclusiveSST);
                      sstamount += parseFloat(sstAmount);
                      totalInclusivesst += parseFloat(totalInclusiveSST);
                    }
                  );

                  return (
                    <>
                      <Table.Summary.Row
                        style={{ marginTop: 20, textAlign: "right" }}
                      >
                        <Table.Summary.Cell index={4} colSpan={8}>
                          <strong>Total</strong>
                        </Table.Summary.Cell>
                        <Table.Summary.Cell index={6}>
                          <Text
                            style={{
                              textAlign: "right",
                              width: 600,
                              fontWeight: "bold",
                            }}
                          >
                            {decimalSeparatorInThousand(totalExclusivesst, 2) ||
                              "0.00"}
                          </Text>
                        </Table.Summary.Cell>
                        <Table.Summary.Cell index={7}>
                          <Text
                            style={{ textAlign: "right", fontWeight: "bold" }}
                          >
                            {sstamount > 0
                              ? decimalSeparatorInThousand(sstamount, 2)
                              : "0.00"}
                          </Text>
                        </Table.Summary.Cell>
                        <Table.Summary.Cell index={8}>
                          <Text
                            style={{ textAlign: "right", fontWeight: "bold" }}
                          >
                            {decimalSeparatorInThousand(totalInclusivesst, 2) ||
                              "0.00"}
                          </Text>
                        </Table.Summary.Cell>
                      </Table.Summary.Row>
                    </>
                  );
                }}
              />
            </Col>
          )}
        </Row>
        {/* <Row gutter={24} style={{ border: "1px solid #000" }}>
          <ProductViewComponent record={record?.invoiceDetail} />
        </Row> */}
      </div>
    </ConfigProvider>
  );
};
export default BasicInvoiceViewComponent;
