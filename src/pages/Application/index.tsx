import { PageContainer } from "@ant-design/pro-components";
import { useModel } from "@umijs/max";
import {
  Button,
  Card,
  Col,
  DatePicker,
  Input,
  InputNumber,
  message,
  Row,
  Switch,
  Typography,
} from "antd";
import { Moment } from "moment";
import React, { useEffect, useState } from "react";

import moment from "moment";
import {
  getClientName,
  getRateLimit,
  postClientName,
  postRateLimit,
} from "../SQEIMSSettings/BasicSettings/services";
const Application: React.FC = () => {
  // Access global initial state and setter
  const { initialState, setInitialState } = useModel("@@initialState");
  // State for Client Name
  const [clientName, setClientName] = useState<string | undefined>("");

  // State for Rate Limit Settings
  const [eInvoiceFrom, setEInvoiceFrom] = useState<Moment | null>(null);
  const [eInvoiceTo, setEInvoiceTo] = useState<Moment | null>(null);
  const [maxTransactions, setMaxTransactions] = useState<number | null>(null);
  const [notifyEmail, setNotifyEmail] = useState<boolean>(false);
  const [clientEmail, setClientEmail] = useState<string>("");

  // Fetch initial Rate Limit settings on component mount
  useEffect(() => {
    async function fetchRateLimit() {
      try {
        const response = await getRateLimit();
        console.log(response);
        if (response) {
          // Parse and set state for each field
          if (response.submissionPeriod) {
            setEInvoiceFrom(
              response.submissionPeriod.from
                ? moment(response.submissionPeriod.from)
                : null
            );
            setEInvoiceTo(
              response.submissionPeriod.to
                ? moment(response.submissionPeriod.to)
                : null
            );
          }
          setMaxTransactions(response.maxAllowedTransaction || null);
          setNotifyEmail(response.notifyByEmail || false);
        }
      } catch (error) {
        console.error("Failed to load rate limit settings.", error);
      }
    }
    async function fetchClientName() {
      try {
        const response = await getClientName();
        console.log(response);
        if (response) {
          setClientName(response || null);
        }
      } catch (error) {
        console.error("Failed to load client name.", error);
      }
    }
    fetchClientName();
    fetchRateLimit();
  }, []);
  // Handler to submit client name
  const handleClientNameSubmit = async () => {
    try {
      const response = await postClientName({
        key: "application.settings.client.name",
        val: clientName,
      });
      message.success("Client name updated successfully!");

      // Update the global state with the new client name
      setInitialState((prevState) => ({
        ...prevState,
        clientName,
      }));
    } catch (error) {
      message.error("Failed to update client name.");
      console.error(error);
    }
  };

  // Handler to submit rate limit settings
  const handleRateLimitSubmit = async () => {
    try {
      await postRateLimit({
        key: "application.settings.rate.limit",
        val: JSON.stringify({
          submissionPeriod: {
            from: eInvoiceFrom?.toISOString(),
            to: eInvoiceTo?.toISOString(),
          },
          maxAllowedTransaction: maxTransactions,
          notifyByEmail: notifyEmail,
          clientEmail: clientEmail, // Include the client email here
        }),
      });
      message.success("Rate limit settings updated successfully!");
      // Optionally: update UI or append new entry to history log here
      // Optionally, refetch settings to ensure UI reflects updated values from server
      const response = await getRateLimit();
      const data = response?.data;
      if (data) {
        if (data.submissionPeriod) {
          setEInvoiceFrom(
            data.submissionPeriod.from
              ? moment(data.submissionPeriod.from)
              : null
          );
          setEInvoiceTo(
            data.submissionPeriod.to ? moment(data.submissionPeriod.to) : null
          );
        }
        setMaxTransactions(data.maxAllowedTransaction || null);
        setNotifyEmail(data.notifyByEmail || false);
        // Optionally set clientEmail if returned from server
        if (data.clientEmail) {
          setClientEmail(data.clientEmail);
        }
      }
    } catch (error) {
      message.error("Failed to update rate limit settings.");
      console.error(error);
    }
  };

  return (
    <PageContainer>
      <Card
        style={{
          height: "100%",
          width: "100%",
          margin: 0,
          padding: 10,
        }}
      >
        <Row gutter={24} style={{ marginBottom: 20 }}>
          <Typography.Title level={5}>Client Name</Typography.Title>
          <Card style={{ width: "100%" }}>
            <Input
              style={{ width: "100%" }}
              placeholder="Enter client name."
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
            />
            <Row justify="end" style={{ marginTop: "16px" }}>
              <Button
                type="primary"
                style={{ width: "10%" }}
                onClick={handleClientNameSubmit}
              >
                Apply
              </Button>
            </Row>
          </Card>
        </Row>

        <Typography.Title level={5}>
          Application Rate Limit Settings
        </Typography.Title>
        <Row gutter={24}>
          <Card
            type="inner"
            title={
              <Row>
                <Col span={8}>Item</Col>
                <Col span={8}>Details</Col>
              </Row>
            }
            style={{ width: "100%" }}
          >
            <Row gutter={16} style={{ padding: "16px 0" }}>
              <Col span={8}>e-invoice submission period</Col>
              <Col span={12}>
                <span style={{ margin: "0 8px" }}>From</span>
                <DatePicker
                  style={{ width: "35%" }}
                  placeholder="From"
                  value={eInvoiceFrom}
                  onChange={(date) => setEInvoiceFrom(date)}
                />
                <span style={{ margin: "0 8px" }}>to</span>
                <DatePicker
                  style={{ width: "35%" }}
                  placeholder="To"
                  value={eInvoiceTo}
                  onChange={(date) => setEInvoiceTo(date)}
                />
              </Col>
            </Row>

            <Row gutter={16} style={{ padding: "16px 0" }}>
              <Col span={8}>Maximum Transactions</Col>
              <Col span={12}>
                <InputNumber
                  min={0}
                  style={{ width: "80%" }}
                  value={maxTransactions ?? undefined}
                  onChange={(value) => setMaxTransactions(value ?? 0)}
                />
              </Col>
            </Row>

            <Row gutter={16} style={{ padding: "16px 0" }}>
              <Col span={8}>
                Notify by email if transaction exceeds 80% of their limit
              </Col>
              <Col span={12}>
                <Switch
                  checked={notifyEmail}
                  onChange={(checked) => setNotifyEmail(checked)}
                />
              </Col>
            </Row>
            {notifyEmail && (
              <Row gutter={16} style={{ padding: "16px 0" }}>
                <Col span={8}>Client Email</Col>
                <Col span={12}>
                  <Input
                    placeholder="Enter client email"
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                  />
                </Col>
              </Row>
            )}
            <Row justify="end" style={{ marginTop: "16px" }}>
              <Button
                type="primary"
                style={{ width: "10%" }}
                onClick={handleRateLimitSubmit}
              >
                Apply
              </Button>
            </Row>
          </Card>
        </Row>
        <Typography.Title level={5}>History Log</Typography.Title>
        <Row gutter={24}>
          <Card
            type="inner"
            title={
              <Row>
                <Col span={5}>Submission Period From</Col>
                <Col span={5}>To</Col>
                <Col span={5}>Maximum Transactions</Col>
                <Col span={5}>Updated By</Col>
                <Col span={4}>Date & Time</Col>
              </Row>
            }
            style={{ width: "100%" }}
          >
            {/* <Row gutter={16} style={{ padding: "16px 0" }}>
              <Col span={5}>1 Jan 2023</Col>
              <Col span={5}>31 Dec 2023</Col>
              <Col span={5}>9,000</Col>
              <Col span={5}>SystemSuperAdmin</Col>
              <Col span={4}>25 Dec 2023, 14:15</Col>
            </Row> */}
          </Card>
        </Row>
      </Card>
    </PageContainer>
  );
};

export default Application;
