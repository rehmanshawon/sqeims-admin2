import { getInvoiceTimeLine } from "@/pages/Home/service";
import { convertToLocalDate, convertToLocalTime } from "@/utils/day-js";
import { useParams } from "@@/exports";
import { Spin, StepProps, Steps, StepsProps } from "antd";
import React, { useEffect, useState } from "react";
import { InvoiceDetails } from "../../../data";
import "./InvoiceTimeline.less";
interface Props {
  invoice: InvoiceDetails;
}

const InvoiceTimeLine: React.FC<Props> = (props) => {
  const { invoice } = props;

  const { eInvoiceNo: encodedInvoiceNo } = useParams<{ eInvoiceNo: string }>();
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [timeLineResponse, setTimeLineResponse] = useState<any[]>([]);

  const getTimeLineResponseData = async () => {
    const queryParams = new URLSearchParams(location.search);
    const decodedInvoiceNo = decodeURIComponent(encodedInvoiceNo);
    const year = queryParams.get("year") ?? "";
    const invoiceTimeLineResponse: any = await getInvoiceTimeLine(
      decodedInvoiceNo,
      year
    );
    console.log(invoiceTimeLineResponse, "invoice++++++++++++++++");
    setTimeLineResponse(invoiceTimeLineResponse);
  };

  useEffect(() => {
    getTimeLineResponseData();
  }, [invoice]);

  useEffect(() => {
    setCurrentIndex(timeLineResponse.length - 1);
  }, [timeLineResponse]);

  const getItems = (): StepProps[] => {
    let items: any[] = [];
    const timeLineResponseMap = timeLineResponse ? timeLineResponse?.reduce((acc, curr) => {
      const { validationStatus } = curr;
      if (!acc[validationStatus]) {
        acc[validationStatus] = [];
      }
      acc[validationStatus].push(curr);
      return acc;
    }, {}) : {};

    // for received
    if (timeLineResponseMap["passed"]) {
      items.push({
        title: "RECEIVED",
        subTitle: `${convertToLocalDate(
          timeLineResponseMap["passed"][0]?.actionTime
        )} ,`,
        description: convertToLocalTime(
          timeLineResponseMap["passed"][0]?.actionTime
        ),
        status: "finish",
      });
    } else if (timeLineResponseMap["failed"]) {
      items.push({
        title: "RECEIVED",
        subTitle: `${convertToLocalDate(
          timeLineResponseMap["failed"][0]?.actionTime
        )} ,`,
        description: convertToLocalTime(
          timeLineResponseMap["failed"][0]?.actionTime
        ),
        status: "finish",
      });
    }

    // for verification

    if (timeLineResponseMap["passed"]) {
      items.push({
        title: "VERIFICATION",
        subTitle: `${convertToLocalDate(
          timeLineResponseMap["passed"][0]?.actionTime
        )} ,`,
        description: convertToLocalTime(
          timeLineResponseMap["passed"][0]?.actionTime
        ),
        status: "finish",
        passed: true,
      });
    } else if (timeLineResponseMap["submitted"]) {
      items.push({
        title: "VERIFICATION",
        subTitle: "",
        description: "",
        status: "finish",
        submitted: true,
      });
    } else if (timeLineResponseMap["rejected"]) {
      items.push({
        title: "VERIFICATION",
        description: "",
        subTitle: "",
        status: "finish",
        submitted: true,
      });
    } else if (timeLineResponseMap["failed"]) {
      items.push({
        title: "VERIFICATION",
        status: "wait",
      });
    } else {
      items.push({
        title: "VERIFICATION",
        subTitle: "",
        description: "",
      });
    }

    // for VALIDATION

    if (timeLineResponseMap["validated"]) {
      items.push({
        title: "VALIDATION",
        subTitle: `${convertToLocalDate(
          timeLineResponseMap["validated"][0]?.actionTime
        )} ,`,
        description: convertToLocalTime(
          timeLineResponseMap["validated"][0]?.actionTime
        ),
        status: "finish",
        validated: true,
      });
    } else if (timeLineResponseMap["invalid"]) {
      items.push({
        title: "VALIDATION",
        subTitle: `${convertToLocalDate(
          timeLineResponseMap["invalid"][0]?.actionTime
        )} ,`,
        description: convertToLocalTime(
          timeLineResponseMap["invalid"][0]?.actionTime
        ),
        status: "wait",
        validated: true,
      });
    } else if (timeLineResponseMap["submitted"]) {
      items.push({
        title: "VALIDATION",
        subTitle: "",
        description: "",
        status: "process",
        submitted: true,
      });
    } else if (timeLineResponseMap["rejected"]) {
      items.push({
        title: "VERIFICATION",
        subTitle: "",
        description: "",
        status: "process",
        submitted: true,
      });
    } else {
      items.push({
        title: "VALIDATION",
        subTitle: "",
        description: "",
      });
    }

    // for ACCEPTENCE

    if (timeLineResponseMap["accepted"]) {
      items.push({
        title: "ACCEPTANCE",
        subTitle: `${convertToLocalDate(
          timeLineResponseMap["accepted"][0]?.actionTime
        )} ,`,
        description: convertToLocalTime(
          timeLineResponseMap["accepted"][0]?.actionTime
        ),
        status: "finish",
        accepted: true,
      });
    } else if (timeLineResponseMap["cancelled"]) {
      items.push({
        title: "ACCEPTANCE",
        subTitle: `${convertToLocalDate(
          timeLineResponseMap["cancelled"][0]?.actionTime
        )} ,`,
        description: convertToLocalTime(
          timeLineResponseMap["cancelled"][0]?.actionTime
        ),
        status: "error",
        cancelled: true,
      });
    } else {
      items.push({
        title: "ACCEPTANCE",
        subTitle: "",
        description: "",
        status: "process",
      });
    }

    return items;
  };

  const sqStepsIcon = getItems()?.map((items) => {
    return items?.status == "wait"
      ? "sqStepsIconsWait"
      : items?.status == "process"
      ? "sqStepsIconsProcess"
      : "sqStepsIcons";
  });

  const sqStepsIconIndex = getItems()?.map((items) => {
    return items?.status == "wait"
      ? "sqStepsIconsIndexWait"
      : items?.status == "process"
      ? "sqStepsIconsIndexProcess"
      : "sqStepsIconsIndex";
  });

  const customDot: StepsProps["progressDot"] = (dot, { status, index }) => (
    <span className={sqStepsIcon[index].toLocaleString()}>
      {dot}
      <span className={sqStepsIconIndex[index].toLocaleString()}>
        {index + 1}
      </span>
    </span>
  );

  let customClass: StepsProps["className"] = "";
  getItems().forEach((el: any) => {
    if (el.validated === true) {
      customClass = "validated";
    }
    if (el.accepted || el.cancelled) {
      customClass = "accepted";
    }
    if (el.submitted === true) {
      customClass = "submitted";
    }
    if (el.passed) {
      customClass = "passed";
    }
  });

  return (
    <div>
      {timeLineResponse.length > 0 ? (
        <Steps
          className={customClass}
          responsive={true}
          progressDot={customDot}
          status={"process"}
          type={"default"}
          current={currentIndex}
          items={getItems()}
        />
      ) : (
        <Spin size="large"/>
      )}
    </div>
  );
};

export default InvoiceTimeLine;
