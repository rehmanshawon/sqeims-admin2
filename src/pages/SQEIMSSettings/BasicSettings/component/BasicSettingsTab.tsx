import {
  PageContainer,
  ProForm,
  ProFormDigit,
  ProFormInstance,
  ProFormSelect,
} from "@ant-design/pro-components";
import { useModel } from "@umijs/max";
import { Card, Col, message, Row, theme } from "antd";
import { FC, useEffect, useRef } from "react";
import { addSettings } from "../services";

interface ModalProps {
  record?: any;
}
const BasicSettingTab: FC<ModalProps> = (props) => {
  const { token } = theme.useToken();
  const { initialState } = useModel("@@initialState");
  let formRef = useRef<ProFormInstance>();
  const { record } = props;

  useEffect(() => {
    if (record) {
      formRef?.current?.setFieldsValue({
        basicSettingsInvCancelTime: record?.basicSettingsInvCancelTime
          ? parseInt(record?.basicSettingsInvCancelTime)
          : null,
        sftpStatus: record?.sftpStatus === "1",
        clientSftpStatus: record?.clientSftpStatus === "1",
        invoiceProcess: record?.invoiceProcess,
      });
    }
  }, [record]);

  const onFinish = async (values: any) => {
    const valuesKeys = Object.keys(values);
    const finalValues: any = [];
    valuesKeys.map((key) => {
      finalValues.push({ key: key, val: values[key] });
    });
    try {
      //api Add user
      const data = await addSettings(finalValues);
      if (data && data.length > 0) {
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
    <PageContainer
      header={{
        title: "Invoice",
      }}
    >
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
              <ProFormDigit
                width="md"
                label="Invoice Cancellation Time"
                name="basicSettingsInvCancelTime"
                rules={[
                  {
                    required: true,
                    message: "Please Enter Invoice Cancellation Time",
                  },
                ]}
                placeholder="Please Endter Invoice Cancellation Time"
              />
            </Col>
          </Row>
          <Row gutter={24}>
            <Col lg={12} md={12} sm={24}>
              <ProFormSelect
                width="md"
                label="Process With Queue"
                name="invoiceProcess"
                rules={[
                  {
                    required: true,
                    message: "Please select process type",
                  },
                ]}
                options={[
                  {
                    label: "yes",
                    value: "yes",
                  },
                  {
                    label: "no",
                    value: "no",
                  },
                ]}
                placeholder="Process with queue"
              />
            </Col>
          </Row>
        </ProForm>
      </Card>
    </PageContainer>
  );
};

export default BasicSettingTab;
