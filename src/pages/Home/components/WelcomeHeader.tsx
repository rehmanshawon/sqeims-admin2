import { useModel } from "@umijs/max";
import { Col, Row } from "antd";
import React, { useEffect, useMemo, useState } from "react";
import {
  getTotalReceivedInvoiceCount,
  getTotalValidatedInvoiceCount,
} from "../service";
import SuccessRateCard from "./SuccessRateCard";
import TotalReceivedeInvoicesCard from "./TotalReceivedeInvoicesCard";
import TotalValidatedeInvoicesCard from "./TotalValidatedeInvoicesCard";
import WelcomeText from "./WelcomeText";

const welcomeTextStyle = {
  color: "#504C4C",
};

const welcomeTextContainer = {
  padding: "13px 8px 0px 6px",
};

const cardStyle = {
  minWidth: "240px",
  maxWidth: "240px",
  height: "100px",
  padding: "13px 8px 0px",
};

const cardStyleSuccessRate = {
  minWidth: "140px",
  maxWidth: "140px",
  height: "100px",
  padding: "13px 8px 0px",
};

const WelcomeHeader: React.FC = () => {
  const { initialState } = useModel("@@initialState");
  const { currentUser } = initialState || {};

  const [totalReceivedInvoices, setTotalReceivedInvoices] = useState<number>(0);
  const [totalValidatedInvoices, setTotalValidatedInvoices] =
    useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    // Get the current date
    const currentDate = new Date();
    // Calculate the start date (1st January of the current year)
    const startDate = new Date(currentDate.getFullYear(), 0, 1);

    // // Format the dates to the desired format (e.g., YYYY-MM-DD)
    const formattedStartDate = formatDate(startDate);
    const formattedEndDate = formatDate(currentDate);

    getTotalReceivedInvoices(formattedStartDate, formattedEndDate);
    getTotalValidatedInvoices(formattedStartDate, formattedEndDate);
  }, []);

  const getTotalReceivedInvoices = async (
    startDate: string,
    endDate: string
  ) => {
    setLoading(true);
    await getTotalReceivedInvoiceCount({ startDate, endDate })
      .then((response: any) => {
        setTotalReceivedInvoices(response);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching total received count", error);
      });
  };

  const getTotalValidatedInvoices = async (
    startDate: string,
    endDate: string
  ) => {
    setLoading(true);
    await getTotalValidatedInvoiceCount({ startDate, endDate })
      .then((response: any) => {
        setTotalValidatedInvoices(response);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching total validated count", error);
      });
  };

  const successRate = useMemo(() => {
    if (totalReceivedInvoices !== null && totalValidatedInvoices !== null) {
      const successRate =
        (totalValidatedInvoices / totalReceivedInvoices) * 100;
      return isNaN(successRate) ? 0 : Math.round(successRate);
    }
    return 0;
  }, [totalReceivedInvoices, totalValidatedInvoices]);

  const formatDate = (date: Date) => {
    // Format date to 'YYYY-MM-DD'
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const currentYear = new Date().getFullYear();

  return (
    <>
      {!loading && (
        <>
          {/* <Typography.Text>Skill Quotient Group</Typography.Text> */}
          <Row gutter={[16, 16]} style={{ flex: "auto" }}>
            <Col xs={12} sm={24} md={24} lg={7} xl={8}>
              <Col span={24} style={welcomeTextContainer}>
                <WelcomeText
                  userName={currentUser?.firstName}
                  style={welcomeTextStyle}
                />
              </Col>
            </Col>
            <Col xs={12} sm={24} md={24} lg={17} xl={16}>
              <Row gutter={[16, 16]} justify="end">
                <Col xs={24} sm={12} md={8} lg={8} xl={8} style={cardStyle}>
                  <TotalReceivedeInvoicesCard
                    totalReceived={totalReceivedInvoices}
                    year={currentYear}
                  />
                </Col>
                <Col xs={24} sm={12} md={8} lg={8} xl={8} style={cardStyle}>
                  <TotalValidatedeInvoicesCard
                    totalValidated={totalValidatedInvoices}
                    year={currentYear}
                  />
                </Col>
                <Col
                  xs={24}
                  sm={12}
                  md={8}
                  lg={8}
                  xl={8}
                  style={cardStyleSuccessRate}
                >
                  <SuccessRateCard successRate={successRate} />
                </Col>
              </Row>
            </Col>
          </Row>
        </>
      )}
    </>
  );
};

export default WelcomeHeader;
