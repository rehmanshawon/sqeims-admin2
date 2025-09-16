import { getRolesListApi } from "@/pages/Roles/services";
import { checkEmail } from "@/utils/validators";
import {
  PageContainer,
  ProForm,
  ProFormInstance,
  ProFormSelect,
  ProFormText,
} from "@ant-design/pro-components";
import { useModel } from "@umijs/max";
import { Button, Card, Col, message, Pagination, Row, theme } from "antd";
import React, { FC, useRef, useEffect } from "react";
import { addSettings } from "../services";

interface ModalProps {
  record?: any;
}

const EmailSettings: FC<ModalProps> = (props) => {
  const { token } = theme.useToken();
  const { initialState } = useModel("@@initialState");
  const { record } = props;

  let formRef = useRef<ProFormInstance>();

  useEffect(() => {
    if (record) {
      formRef?.current?.setFieldsValue({
        fromEmail: record?.fromEmail,
        awsSesSmtpHost: record?.awsSesSmtpHost,
        awsSesSmtpPort: record?.awsSesSmtpPort,
        awsSesSmtpPass: record?.awsSesSmtpPass,
        awsSesSmtpUser: record?.awsSesSmtpUser,
      });
    }
  }, []);

  const onFinish = async (values: any) => {
    const valuesKeys = Object.keys(values);
    const finalValues: any = [];
    valuesKeys.map((key) => {
      finalValues.push({ key: key, val: values[key] });
    });
    try {
      //api Add Setting
      const data = await addSettings(finalValues);
      if (data) {
        message.success("Updated Setting successfully");
      } else {
        data?.message
          ? message.error(data?.message)
          : message.error("Update failed, please try again!");
      }
      return true;
    } catch (error: any) {
      //Error
      if (error && error?.response?.data?.statusCode === 400) {
        message.error(
          error?.response?.data?.message
            .toString()
            .replace(/(\b[a-z](?!\s))/g, (x: string) => x.toUpperCase())
        );
      } else message.error("Update failed, please try again!");
      return false;
    }
  };
  return (
    <PageContainer title="AWS Email Gate Way">
      <Card style={{ width: "100%" }} bordered={false}>
        <ProForm
          formRef={formRef}
          style={{ margin: "auto", marginTop: 8 }}
          name="basic"
          onFinish={onFinish}
          submitter={{
            // configure button text
            searchConfig: {
              resetText: "Reset",
              submitText: "Submit",
            },
            // Configure the properties of the button
            resetButtonProps: {
              style: {
                // hide reset button
                display: "none",
              },
            },
            submitButtonProps: {},
          }}
        >
          <Row gutter={24}>
            <Col lg={12} md={12} sm={24}>
              <ProFormText
                width="md"
                label="From Email"
                name="fromEmail"
                rules={[
                  {
                    required: true,
                    message: "Please Enter From Email",
                  },
                  {
                    validator: checkEmail,
                  },
                ]}
                placeholder="Please Enter From Email"
              />
            </Col>
            <Col lg={12} md={12} sm={24}>
              <ProFormText
                width="md"
                label="SMTP Host"
                name="awsSesSmtpHost"
                rules={[
                  {
                    required: true,
                    message: "Please Enter SMTP Host",
                  },
                ]}
                placeholder="Please Enter SMTP Host"
              />
            </Col>
            <Col lg={12} md={12} sm={24}>
              <ProFormText
                width="md"
                label="SMTP Port"
                name="awsSesSmtpPort"
                rules={[
                  {
                    required: true,
                    message: "Please Enter SMTP Port",
                  },
                ]}
                placeholder="Please Enter SMTP Port"
              />
            </Col>
            <Col lg={12} md={12} sm={24}>
              <ProFormText
                width="md"
                label="SMTP Password"
                name="awsSesSmtpPass"
                rules={[
                  {
                    required: true,
                    message: "Please Enter SMTP Password",
                  },
                ]}
                placeholder="Please Enter SMTP Password"
              />
            </Col>
            <Col lg={12} md={12} sm={24}>
              <ProFormText
                width="md"
                label="SMTP User"
                name="awsSesSmtpUser"
                rules={[
                  {
                    required: true,
                    message: "Please Enter SMTP User",
                  },
                ]}
                placeholder="Please Enter SMTP User"
              />
            </Col>
          </Row>
        </ProForm>
      </Card>
    </PageContainer>
  );
};

export default EmailSettings;
