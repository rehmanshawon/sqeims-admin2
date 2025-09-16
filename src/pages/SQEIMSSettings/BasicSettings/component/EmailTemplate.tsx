import { getRolesListApi } from "@/pages/Roles/services";
import { checkEmail } from "@/utils/validators";
import {
  PageContainer,
  ProForm,
  ProFormInstance,
  ProFormSelect,
  ProFormText,
  ProFormTextArea,
} from "@ant-design/pro-components";
import { useModel } from "@umijs/max";
import {
  Button,
  Card,
  Col,
  message,
  Pagination,
  Row,
  theme,
  Space,
  Tag,
  Switch,
} from "antd";
import TextArea from "antd/es/input/TextArea";
import React, { FC, useRef, useEffect, useState } from "react";
import { addSettings } from "../services";

interface ModalProps {
  record?: any;
  title?: string;
  subject?: string;
  body?: string;
  notification?: string;
  checkedNotification?: boolean;
  sendNotification?: string;
  notSendNotification?: string;
}

const EmailTemplate: FC<ModalProps> = (props) => {
  const { token } = theme.useToken();
  const { initialState } = useModel("@@initialState");
  const {
    record,
    title,
    subject,
    body,
    notification,
    checkedNotification,
    sendNotification,
    notSendNotification,
  } = props;
  const [notifications, setNotifications] = useState<boolean>(true);

  let formRef = useRef<ProFormInstance>();

  useEffect(() => {
    if (record) {
      for (const property in record) {
        formRef?.current?.setFieldsValue({
          [property]: record[property],
        });
      }
      setNotifications(checkedNotification);
    }
  }, [notification]);

  const onFinish = async (values: any) => {
    const valuesKeys = Object.keys(values);
    const finalValues: any = [];
    valuesKeys.map((key) => {
      finalValues.push({ key: key, val: values[key] });
    });
    finalValues.push({ key: notification, val: notifications });

    try {
      //api Add Setting
      const data = await addSettings(finalValues);
      if (data) {
        message.success("Updated Email Template successfully");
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

  const onChange = (checked: boolean) => {
    setNotifications(checked);
  };
  return (
    <PageContainer
      header={{
        title: title,
      }}
    >
      <Card style={{ width: "100%" }} bordered={false}>
        <Switch
          checkedChildren={sendNotification}
          unCheckedChildren={notSendNotification}
          checked={notifications}
          onChange={onChange}
          // size={notifications ? "default" : "small"}
        />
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
                // display: "none",
              },
            },
            submitButtonProps: {},
          }}
        >
          <Row gutter={24} align="top">
            <Col lg={22} md={9} sm={14}>
              <ProFormText
                width="lg"
                name={subject}
                required
                disabled={!notifications}
                // addonBefore={<a>Subject:</a>}
                label="Email Subject"
                tooltip="Email Subject"
                placeholder="Enter Subject"
                rules={[{ required: true, message: "Enter Email Subject" }]}
              />
            </Col>
            <Col lg={24} md={10}>
              <ProFormTextArea
                name={body}
                label="Email Body (#_NAME_#, #_EMAIL_#, #_SITE_URL_#, #_TOKEN_#)"
                required
                disabled={!notifications}
                // readonly={!notification}
                tooltip="#_NAME_#, #_EMAIL_#, #_SITE_URL_#, #_TOKEN_#"
                rules={[{ required: true, message: "Enter Email Body" }]}
                placeholder="Please enter a Body"
                // width="xl"
                // resizableTextArea={true}
                style={{ height: 200 }}
                // proFieldProps={proFieldKey}
              />
            </Col>
          </Row>
        </ProForm>
      </Card>
    </PageContainer>
  );
};

export default EmailTemplate;
