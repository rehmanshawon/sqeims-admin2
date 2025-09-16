import { Col, Row, Table, Typography } from "antd";
import { ColumnsType } from "antd/es/table";
import { debounce } from "lodash";
import { useEffect, useState } from "react";
import { InvoiceDetails, InvoiceItem, InvoiceItemTable } from "../../data";
import LabelWithErrorComponent from "./LabelWithError";
interface Props {
  invoice: InvoiceDetails;
  isShowError: boolean;
  error: any;
}

const InvoiceTable: React.FC<Props> = (props) => {
  const { isShowError, error, invoice } = props;
  const [productsError, setProductsError] = useState<any>({});

  const format = (amount: number) => {
    amount = Number(amount);
    if (Number.isNaN(amount)) {
      amount = 0;
    }
    return amount.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, "$&,");
  };

  const removeDuplicatesByTaxType = (arr: any) => {
    const uniqueItemsMap = new Map();
    arr.forEach((item: { taxTypeCode: any; taxTypeDescription: any }) => {
      const key = `${item.taxTypeCode}-${item.taxTypeDescription}`;
      if (!uniqueItemsMap.has(key)) {
        uniqueItemsMap.set(key, item);
      }
    });
    return [...uniqueItemsMap.values()];
  };

  const uniqueInvoiceItems = removeDuplicatesByTaxType(
    props.invoice.invoiceItems
  );

  const [tableWidth, setTableWidth] = useState<number>(0);

  useEffect(() => {
    const handleResize = debounce(() => {
      const table = document.querySelector("#invoice-table") as HTMLElement;
      if (table) {
        const newTableWidth = table.clientWidth;
        if (newTableWidth !== tableWidth) {
          setTableWidth(newTableWidth);
        }
      }
    }, 250);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [tableWidth]);

  useEffect(() => {
    const th = document.querySelectorAll(".invoice-details th");
    th.forEach((elm) => {
      elm.setAttribute("data-width", elm.clientWidth.toString());
    });
    const last = th[th?.length - 1];
    const lastWidth = last.clientWidth + 15;
    last.setAttribute("data-width", last.clientWidth.toString());
    const right = document.querySelectorAll(
      "#invoice-table .right"
    ) as unknown as HTMLElement[];
    right.forEach((div: HTMLElement) => {
      div.style.width = `${lastWidth.toString()}px`;
      div.setAttribute("data-self-width", div.clientWidth.toString());
      div.setAttribute("data-expected-width", lastWidth.toString());
    });
    const left = document.querySelectorAll(
      "#invoice-table .left"
    ) as unknown as HTMLElement[];
    const table = document.querySelector(
      "#invoice-table"
    ) as unknown as HTMLElement;
    const tableWidth = table.clientWidth;
    const leftWidth = tableWidth - lastWidth;
    left.forEach((div: HTMLElement) => {
      div.style.width = `${leftWidth.toString()}px`;
      div.setAttribute("data-self-width", div.clientWidth.toString());
      div.setAttribute("data-expected-width", leftWidth.toString());
    });
  }, [tableWidth]);

  const tax = props.invoice.totalIncludingTax - props.invoice.totalExcludingTax;
  const lineStyle = {
    display: "flex",
    padding: "10px",
    backgroundColor: "#fafafa",
    borderBottom: "1px solid #d9d9d9",
  };
  const highlightStyle = {
    display: "flex",
    padding: "10px",
    backgroundColor: "#744299",
    color: "white",
    fontWeight: 700,
  };
  const columns: ColumnsType<InvoiceItemTable> = [
    {
      title: "No.",
      align: "center",
      search: false,
      render: (_dom: any, entity: any, index: any) => {
        return index + 1;
      },
    },
    {
      title: "Classification",
      align: "left",
      width: 200,
      search: false,
      render: (_dom: any, entity: any) => {
        return (
          <Typography>
            {entity?.classification
              ? entity?.classification?.classificationCode +
                " - " +
                entity?.classification?.classificationDescription
              : ""}
          </Typography>
        );
      },
    },
    {
      title: "Item Description",
      align: "left",
      ellipsis: true,
      render: (entity: any) => {
        const {
          productDescription,
          measurement,
          productTariffCode,
          discountRate,
          taxTypeCode,
          taxTypeDescription,
          taxRate,
          feeChargeRate,
          feeChargeAmount,
          countryOfOrigin,
        } = entity;
        console.log(entity);

        return (
          <Typography
            style={{ textAlign: "left", textTransform: "capitalize" }}
          >
            {productDescription ? (
              <>
                {productDescription}
                <br />
              </>
            ) : (
              <>
                <strong>
                  <LabelWithErrorComponent
                    isShowError={isShowError}
                    error={productsError}
                    field={"productDescription"}
                    //  label={"Description"}
                  />{" "}
                  {/* : */}
                </strong>{" "}
                <br />
              </>
            )}
            {/* {productTariffCode ? (
              <>
                <strong>
                  <LabelWithErrorComponent
                    isShowError={isShowError}
                    error={productsError}
                    field={"productTariffCode"}
                    label={"Product Tariff Code"}
                  />{" "}
                  :
                </strong>{" "}
                {productTariffCode}
                <br />
              </>
            ) : null}

            {measurement ? (
              <>
                <strong>
                  <LabelWithErrorComponent
                    isShowError={isShowError}
                    error={productsError}
                    field={"measurement"}
                    label={"Measurement"}
                  />{" "}
                  :
                </strong>{" "}
                {measurement}
                <br />
              </>
            ) : null}

            {discountRate ? (
              <>
                <strong>
                  <LabelWithErrorComponent
                    isShowError={isShowError}
                    error={productsError}
                    field={"discountRate"}
                    label={"Discount Rate"}
                  />{" "}
                  :
                </strong>{" "}
                {discountRate}
                <br />
              </>
            ) : null}

            {taxRate || taxTypeCode ? (
              <>
                <strong>
                  <LabelWithErrorComponent
                    isShowError={isShowError}
                    error={productsError}
                    field={"taxRate"}
                    label={"Tax Type & Rate"}
                  />{" "}
                  :
                </strong>{" "}
                {taxTypeCode
                  ? taxTypeCode + "-" + taxTypeDescription + ","
                  : ""}{" "}
                {taxRate || ""}

                <br />
              </>
            ) : null}
            {feeChargeRate ? (
              <>
                <strong>
                  <LabelWithErrorComponent
                    isShowError={isShowError}
                    error={productsError}
                    field={"feeChargeRate"}
                    label={"Fee/Charge Rate"}
                  />{" "}
                  :
                </strong>{" "}
                {feeChargeRate}
                <br />
              </>
            ) : null}
            {feeChargeAmount ? (
              <>
                <strong>
                  <LabelWithErrorComponent
                    isShowError={isShowError}
                    error={productsError}
                    field={"feeChargeAmount"}
                    label={"Fee/Charge Amount"}
                  />{" "}
                  :
                </strong>{" "}
                {feeChargeAmount}
                <br />
              </>
            ) : null}
            {countryOfOrigin ? (
              <>
                <strong>
                  <LabelWithErrorComponent
                    isShowError={isShowError}
                    error={productsError}
                    field={"countryOfOrigin"}
                    label={"Country of Origin"}
                  />{" "}
                  :
                </strong>{" "}
                {countryOfOrigin}
                <br />
              </>
            ) : null} */}
          </Typography>
        );
      },
    },
    {
      title: (
        <LabelWithErrorComponent
          isShowError={isShowError}
          error={productsError}
          field={"quantity"}
          label={"Quantity"}
        />
      ),
      align: "center",
      dataIndex: "quantity",
    },
    {
      title: (
        <LabelWithErrorComponent
          isShowError={isShowError}
          error={productsError}
          field={"unitPrice"}
          label={"Unit Price"}
        />
      ),
      align: "right",
      dataIndex: "unitPrice",
    },

    {
      title: (
        <LabelWithErrorComponent
          isShowError={isShowError}
          error={productsError}
          field={"subTotal"}
          label={"Sub Total"}
        />
      ),
      align: "right",
      dataIndex: "subTotal",
    },
    {
      title: (
        <LabelWithErrorComponent
          isShowError={isShowError}
          error={productsError}
          field={"discountAmount"}
          label={"Discount Amount"}
        />
      ),
      align: "right",
      dataIndex: "discountAmount",
    },
    {
      title: (
        <LabelWithErrorComponent
          isShowError={isShowError}
          error={productsError}
          field={"discountRate"}
          label={"Discount Rate"}
        />
      ),
      align: "right",
      dataIndex: "discountRate",
    },
    {
      title: (
        <LabelWithErrorComponent
          isShowError={isShowError}
          error={productsError}
          field={"taxAmount"}
          label={"Tax Amount"}
        />
      ),

      align: "right",
      dataIndex: "taxAmount",
    },
  ].filter((i) => i);

  useEffect(() => {
    let invoiceDetailsError: any = {
      serialNo: [],
      productTariffCode: [],
      productDescription: [],
      quantity: [],
      measurement: [],
      hsCode: [],
      classification: [],
      unitPrice: [],
      currency: [],
      discountRate: [],
      taxType: [],
      taxAmount: [],
      taxRate: [],
      amountExemptedTax: [],
      detailsOfTaxExemtion: [],
      lineTotal: [],
      subTotal: [],
    };
    for (let index = 0; index < invoice?.invoiceItems?.length; index++) {
      let prefix = "invoiceDetails." + index + ".";
      for (let key in invoiceDetailsError) {
        if (error?.[prefix + key]?.length) {
          invoiceDetailsError[key].push(...error[prefix + key]);
        }
      }
    }
    console.log("invoiceDetailsError", invoiceDetailsError);
    setProductsError(invoiceDetailsError);
  }, [error]);

  return (
    <>
      <Table
        className="invoice-details"
        columns={columns}
        dataSource={props.invoice?.invoiceItems?.map(
          (item: InvoiceItem): InvoiceItemTable => {
            return {
              ...item,
              discountAmount: format(
                item?.totalDiscountDetails?.discountAmount
              ),
              discountRate: format(item?.totalDiscountDetails?.discountRate),
              quantity: format(item.quantity),
              unitPrice: format(item.unitPrice),
              totalDiscountAmount: format(item.totalDiscountAmount),
              taxAmount: format(item.taxAmount),
              subTotal: format(item.subTotal), //format(Number(item?.quantity ?? 0) * Number(item?.unitPrice ?? 0)),
            };
          }
        )}
        pagination={false}
        bordered={false}
        scroll={{ x: true }}
        style={{ marginTop: 20 }}
      />
      <Row gutter={24} style={{ justifyContent: "space-between" }}>
        <Col xs={24} md={12} lg={12}>
          <Row gutter={12}>
            <Col xs={24} lg={12}>
              <Table
                columns={[
                  {
                    title: (
                      <LabelWithErrorComponent
                        isShowError={isShowError}
                        error={error}
                        field={"invoiceCurrencyCode"}
                        label={"Currency Code"}
                      />
                    ),
                    align: "left",
                    dataIndex: "currency",
                  },
                  {
                    title: (
                      <LabelWithErrorComponent
                        isShowError={isShowError}
                        error={error}
                        field={"exchangeRate"}
                        label={"Currency Exchange Rate"}
                      />
                    ),
                    align: "right",
                    dataIndex: "exchangeRate",
                  },
                ]}
                dataSource={[
                  {
                    currency: props.invoice.currency,
                    exchangeRate: props.invoice.exchangeRate,
                  },
                ]}
                pagination={false}
                bordered={false}
                scroll={{ x: true }}
                style={{ marginTop: 20 }}
              />
            </Col>
            <Col xs={24} lg={12}>
              <Table
                columns={[
                  {
                    title: (
                      <LabelWithErrorComponent
                        isShowError={isShowError}
                        error={productsError}
                        field={""}
                        label={"Tax Type"}
                      />
                    ),
                    align: "left",
                    dataIndex: "taxType",
                  },
                  {
                    title: (
                      <LabelWithErrorComponent
                        isShowError={isShowError}
                        error={productsError}
                        field={""}
                        label={"Tax Rate"}
                      />
                    ),
                    align: "right",
                    dataIndex: "taxRate",
                  },
                ]}
                dataSource={uniqueInvoiceItems.map(
                  ({ taxRate, taxTypeCode, taxTypeDescription }) => ({
                    taxRate: `${Number.isNaN(taxRate) ? 0 : taxRate}%`,
                    taxType: `${taxTypeCode || ""} ${taxTypeDescription || ""}`,
                  })
                )}
                pagination={false}
                bordered={false}
                scroll={{ x: true }}
                style={{ marginTop: 20 }}
              />
            </Col>
          </Row>
        </Col>
        <Col id="invoice-table" xs={24} md={12} lg={10}>
          <div style={lineStyle}>
            <div className="left" style={{ width: "41.8%", textAlign: "end" }}>
              Total Discount Amount
            </div>
            <div className="right" style={{ width: "58.2%", textAlign: "end" }}>
              {format(props?.invoice?.totalDiscountAmount ?? 0)}
            </div>
          </div>

          <div style={tax < 1 ? highlightStyle : lineStyle}>
            <div className="left" style={{ width: "41.8%", textAlign: "end" }}>
              <LabelWithErrorComponent
                isHighlighted={tax < 1}
                isShowError={isShowError}
                error={error}
                field={"totalExcludingTax"}
                label={"Total Exc Tax"}
              />
            </div>
            <div className="right" style={{ width: "58.2%", textAlign: "end" }}>
              {format(props.invoice.totalExcludingTax)}
            </div>
          </div>
          <div style={lineStyle}>
            <div className="left" style={{ width: "41.8%", textAlign: "end" }}>
              <LabelWithErrorComponent
                isHighlighted={
                  error?.error?.totalIncludingTax ??
                  error?.error?.totalExcludingTax
                }
                isShowError={isShowError}
                error={error}
                field={
                  error?.error?.totalIncludingTax
                    ? "totalIncludingTax"
                    : "totalExcludingTax"
                }
                label={"TOTAL Tax Amount"}
              />
            </div>
            <div className="right" style={{ width: "58.2%", textAlign: "end" }}>
              {format(tax)}
            </div>
          </div>
          <div style={lineStyle}>
            <div className="left" style={{ width: "41.8%", textAlign: "end" }}>
              <LabelWithErrorComponent
                isHighlighted={error?.error?.totalIncludingTax}
                isShowError={isShowError}
                error={error}
                field={"totalIncludingTax"}
                label={"Total Inc Tax"}
              />
            </div>
            <div className="right" style={{ width: "58.2%", textAlign: "end" }}>
              {format(props.invoice.totalIncludingTax)}
            </div>
          </div>

          <div style={highlightStyle}>
            <div className="left" style={{ width: "41.8%", textAlign: "end" }}>
              <LabelWithErrorComponent
                isHighlighted={error?.error?.totalPayableAmount}
                isShowError={isShowError}
                error={error}
                field={"totalPayableAmount"}
                label={"Total Payable Amount"}
              />
            </div>
            <div className="right" style={{ width: "58.2%", textAlign: "end" }}>
              {format(props.invoice.totalPayableAmount)}
            </div>
          </div>
        </Col>
      </Row>
    </>
  );
};
export default InvoiceTable;
