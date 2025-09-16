import { getRolesListApi } from "@/pages/Roles/services";
import { checkEmail, checkSpecialChar } from "@/utils/validators";
import { LockOutlined } from "@ant-design/icons";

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
import { changePassword } from "../services";
import { history } from "@umijs/max";

interface ModalProps {
  record?: any;
  setActivePage?: any;
}

const ChangePassword: FC<ModalProps> = (props) => {
  const { token } = theme.useToken();
  const { initialState } = useModel("@@initialState");
  const { record, setActivePage } = props;

  let formRef = useRef<ProFormInstance>();

  const onFinish = async (values: any) => {
    const body = {
      password: values?.newpassword,
      confirmPassword: values?.confirmPassword,
      currentPassword: values?.currentpassword,
    };
    try {
      changePassword(body)
        .then((res: any) => {
          if (res.statusCode === 200) {
            message.success("Password change successfully");
            setActivePage();
          } else {
            if (400 >= res?.statusCode && res?.statusCode <= 499) {
              if (typeof res?.message !== "string" && res?.message?.length) {
                res?.message.map((each: any) => message.error(each));
              } else message.error(res?.message);
            } else {
              message.error("Something failed, please try again!");
            }
          }
        })
        .catch((err: any) => {
          message.error(err.message);
        });
    } catch (error: any) {
      //Error
      message.error("Something failed, please try again!");
    }
  };
  return (
    <PageContainer title="ChangePassword">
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
              // style: {
              //   // hide reset button
              //   display: "none",
              // },
              tabIndex: -1,
            },
            submitButtonProps: {},
          }}
        >
          <Row gutter={24}>
            <Col lg={12} md={12} sm={24}>
              <ProFormText.Password
                width="lg"
                label="Current Password"
                name="currentpassword"
                fieldProps={{
                  size: "large",
                  prefix: <LockOutlined />,
                }}
                rules={[
                  {
                    required: true,
                    message: "Please enter a valid password",
                  },
                ]}
                placeholder="Please enter a current password"
              ></ProFormText.Password>
            </Col>
          </Row>
          <Row gutter={24}>
            <Col lg={12} md={12} sm={24}>
              <ProFormText.Password
                width="lg"
                label="New Password"
                name="newpassword"
                fieldProps={{
                  size: "large",
                  prefix: <LockOutlined />,
                }}
                rules={[
                  {
                    required: true,
                    message: "Please enter a password",
                  },
                  {
                    validator: checkSpecialChar,
                  },
                  {
                    min: 8,
                    message: "Password must have a minimum length of 8",
                  },
                ]}
                placeholder="Please enter a new password"
              ></ProFormText.Password>
            </Col>
            <Col lg={12} md={12} sm={24}>
              <ProFormText.Password
                width="lg"
                label="Confirm Password"
                name="confirmPassword"
                dependencies={["password"]}
                fieldProps={{
                  size: "large",
                  prefix: <LockOutlined />,
                }}
                rules={[
                  {
                    required: true,
                    message: "Please enter a valid confirm password",
                  },
                  {
                    validator: checkSpecialChar,
                  },
                  {
                    min: 8,
                    message: "Password must have a minimum length of 8",
                  },

                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue("newpassword") === value) {
                        return Promise.resolve();
                      }
                      return Promise.reject(
                        new Error(
                          "The two passwords that you entered do not match!"
                        )
                      );
                    },
                  }),
                ]}
                placeholder="Please enter a confirm password"
              />
            </Col>
          </Row>
        </ProForm>
      </Card>
    </PageContainer>
  );
};

export default ChangePassword;
