import { PageContainer } from "@ant-design/pro-components";
import { Button, Card, Form, message, Space, Switch } from "antd";
import React, { useEffect, useState } from "react";
import { getTaxationToggle, postTaxationToggle } from "../services";

const TaxationTab: React.FC = () => {
  const [showTaxation, setShowTaxation] = useState<boolean>(false);
  const [isTaxationEnabled, setIsTaxationEnabled] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchTaxationToggle = async () => {
      try {
        const response = await getTaxationToggle();
        if (response === "1") {
          setIsTaxationEnabled(true);
          setShowTaxation(true);
        } else {
          setIsTaxationEnabled(false);
          setShowTaxation(false);
        }
      } catch (error) {
        setIsTaxationEnabled(false);
      } finally {
        setLoading(false);
      }
    };

    const persistedState = localStorage.getItem(
      "module.settings.taxation.toggle"
    );
    if (persistedState !== null) {
      setIsTaxationEnabled(persistedState === "true");
      setShowTaxation(persistedState === "true");
    } else {
      fetchTaxationToggle();
    }
  }, []);

  const handleToggleChange = async (
    checked: boolean | ((prevState: boolean) => boolean)
  ) => {
    setShowTaxation(checked);
    try {
      setLoading(true);
      await postTaxationToggle(
        checked
          ? {
              key: "module.settings.taxation.toggle",
              val: "1",
            }
          : {
              key: "module.settings.taxation.toggle",
              val: "0",
            }
      );
      setIsTaxationEnabled(checked);

      localStorage.setItem(
        "module.settings.taxation.toggle",
        checked.toString()
      );
    } catch (error) {
      setShowTaxation(!checked);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = () => {
    if (showTaxation) {
      message.success("Taxation module is enabled.");
    } else {
      message.info("Taxation module is disabled.");
    }
  };

  return (
    <PageContainer
      header={{
        title: "Taxation Analysis Module",
      }}
    >
      <Card style={{ width: "100%" }} bordered={false}>
        <Form layout="vertical" style={{ margin: "20px" }}>
          <Form.Item>
            <Space align="center">
              <span>
                <span style={{ color: "red" }}>*</span> Show taxation analysis
                module
              </span>
              <Switch
                checked={isTaxationEnabled}
                onChange={handleToggleChange}
                style={{ marginLeft: "25px" }}
              />
            </Space>
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              onClick={handleSubmit}
              disabled={loading}
            >
              Save
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </PageContainer>
  );
};

export default TaxationTab;
