import {
  CalendarOutlined,
  ClockCircleOutlined,
  ExclamationCircleOutlined,
} from "@ant-design/icons";
import moment from "moment";
import { useEffect, useState } from "react";
import { InvoiceDetails } from "../../data";
import LabelWithErrorComponent from "./LabelWithError";
import { convertToLocalDate } from "@/utils/day-js";

moment.locale("en");

interface Props {
  invoice: InvoiceDetails;
  isShowError: boolean;
  error: any;
}
const statusWiseColorAndContainerList = [
  {
    status: "failed",
    container: "invoiceViewFailedStatusContainer",
    color: "#FF9900",
  },
  {
    status: "passed",
    container: "invoiceViewPassedStatusContainer",
    color: "#4FA5FF",
  },
  {
    status: "validated",
    container: "invoiceViewValidStatusContainer",
    color: "#77E4C7",
  },
  {
    status: "invalid",
    container: "invoiceViewInValidStatusContainer",
    color: "#F6514D",
  },
  {
    status: "Cancelled",
    container: "invoiceViewCancelStatusContainer",
    color: "#504C4C",
  },
  {
    status: "rejected",
    container: "invoiceViewRejectedStatusContainer",
    color: "#888888",
  },
  {
    status: "submitted",
    container: "invoiceViewInProgressStatusContainer",
    color: "#FFC93D",
  },
  {
    status: "accepted",
    container: "invoiceViewAcceptedStatusContainer",
    color: "#744299",
  },
];

const InvoiceStatusComponent: React.FC<Props> = (props) => {
  const { isShowError, error, invoice } = props;
  const [statusWiseColorAndContainer, setStatusWiseColorAndContainer] =
    useState<any>({});

  const eInvoiceDate = invoice?.eInvoiceDate;
  const eInvoiceTime = invoice?.eInvoiceTime
    ? (invoice.eInvoiceTime as any).split("Z")
    : '';

  const convertDateString = convertToLocalDate(eInvoiceDate);
  const setStatusContainerClass = (): void => {
    if (!invoice) return;
    let container = statusWiseColorAndContainerList.filter(
      (item) => item.status === invoice?.eInvoiceStatus
    );

    if (container.length > 0) {
      setStatusWiseColorAndContainer(container[0]);
    }
  };

  useEffect(() => {
    setStatusContainerClass();
  }, [invoice]);

  return (
    <div className={statusWiseColorAndContainer?.container}>
      <div
        style={{
          color: "#504C4C",
          fontSize: 14,
          fontWeight: "700",
          paddingBottom: 10,
        }}
      >
        {invoice?.eInvoiceNo}
      </div>
      <div
        style={{
          color: "#504C4C",
          fontSize: 12,
          fontWeight: "600",
          padding: 5,
        }}
      >
        STATUS
      </div>
      <div
        style={{
          width: "100%",
          color: statusWiseColorAndContainer?.color,
          fontSize: 20,
          fontWeight: "700",
        }}
      >
        {invoice?.eInvoiceStatus?.toUpperCase()}{" "}
        {(invoice?.eInvoiceStatus === "failed" ||
          invoice?.eInvoiceStatus === "failed-final") && (
          <span
            style={{
              color: "#F6514D",
              fontSize: 12,
              fontWeight: "600",
              paddingLeft: 10,
            }}
          >
            <ExclamationCircleOutlined
              style={{ padding: 5 }}
            ></ExclamationCircleOutlined>
            Parameters did not follow standard format
          </span>
        )}
      </div>

      <div
        style={{
          color: "#504C4C",
          fontSize: 15,
          fontWeight: "600",
          marginTop: "20px",
        }}
      >
        <CalendarOutlined style={{ paddingRight: "5px" }} />
        <LabelWithErrorComponent
          isHighlighted={error?.error?.eInvoiceDate}
          isShowError={isShowError}
          error={error}
          field={"eInvoiceDate"}
          label={convertDateString}
        />

        <ClockCircleOutlined
          style={{ paddingRight: "5px", paddingLeft: "20px" }}
        />
        <LabelWithErrorComponent
          isHighlighted={error?.error?.eInvoiceTime}
          isShowError={isShowError}
          error={error}
          field={"eInvoiceTime"}
          label={invoice?.eInvoiceTime ? eInvoiceTime[0] : ""}
        />
      </div>
    </div>
  );
};
export default InvoiceStatusComponent;
