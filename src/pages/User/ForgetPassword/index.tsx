import Footer from "@/components/Footer";
import { checkEmail } from "@/utils/validators";
import { UserOutlined } from "@ant-design/icons";
import {
  ProForm,
  ProFormInstance,
  ProFormText,
} from "@ant-design/pro-components";
import { useEmotionCss } from "@ant-design/use-emotion-css";
import {
  FormattedMessage,
  Helmet,
  history,
  useIntl,
  useModel,
} from "@umijs/max";
import { Alert, Button, Card, message, Space } from "antd";
import React, { useRef, useState } from "react";
import Settings from "../../../../config/defaultSettings";
import { forgetPasswordApi } from "../services";
import styles from '../index.less';

const LoginMessage: React.FC<{
  content: string;
}> = ({ content }) => {
  return (
    <Alert
      className={styles.forgotAlert}
      message={content}
      type="error"
      showIcon
    />
  );
};

const ForgetPassword: React.FC = () => {
  const [userLoginState, setUserLoginState] = useState<API.LoginResult>({});
  const [type, setType] = useState<string>("account");
  const { initialState, setInitialState } = useModel("@@initialState");

  let formRef = useRef<ProFormInstance>();

  const containerClassName = useEmotionCss(() => {
    return {
      display: "flex",
      flexDirection: "column",
      height: "100vh",
      overflow: "auto",
      backgroundImage:
        "url('https://mdn.alipayobjects.com/yuyan_qk0oxh/afts/img/V-_oS6r-i7wAAAAAAAAAAAAAFl94AQBr')",
        backgroundSize: "100% 100%",
      alignItems: "center",
      justifyContent: "center",
    };
  });

  const intl = useIntl();

  const handleSubmit = async (values: any) => {
    forgetPasswordApi(values).then((res) => {
      const defaultLoginSuccessMessage =
        " We have sent you an email with a link to reset your password. ";
      message.success(defaultLoginSuccessMessage);
      const urlParams = new URL(window.location.href).searchParams;
      history.push(urlParams.get("redirect") || "/user/login");
    });
    //   const msg = await login(values);
    //   if (msg.user.status === true) {
    //     localStorage.setItem("accessToken", msg.token.accessToken);
    //     localStorage.setItem("userInfo", JSON.stringify(msg.user));
    //     const defaultLoginSuccessMessage = " Login Successfully";
    //     message.success(defaultLoginSuccessMessage);
    //     // await fetchUserInfo();
    //     const urlParams = new URL(window.location.href).searchParams;
    //     history.push(urlParams.get("redirect") || "/");
    //     return;
    //   }
    //   setUserLoginState(msg);
  };
  const { status, type: loginType } = userLoginState;

  return (
    <div className={containerClassName} style={{ display: 'flex' }}>
      <Helmet>
        <title>
          {intl.formatMessage({
            id: "menu.login",
            defaultMessage: "",
          })}
          - {Settings.title}
        </title>
      </Helmet>
      <div style={{ flex: '0' }}>
        <Card className={styles.forgotCard}>
          <div className={styles.forgotForm}>Forgot Password?</div>
          <ProForm
            formRef={formRef}
            onFinish={handleSubmit}
            submitter={{
              searchConfig: { resetText: "Cancel", submitText: "Send" },
              resetButtonProps: {},
              render: (props) => (
                <div className={styles.proForm}>
                  <Space direction="vertical" className={styles.proFormSpace}>
                    <Button
                      type="primary"
                      key="submit"
                      className={styles.proFormSpaceButton}
                      onClick={() => props.form?.submit?.()}
                    >
                      Send
                    </Button>
                    <Button
                      key="rest"
                      type="text"
                      className={styles.proFormBackButton}
                      onClick={() => history.push("/user/login")}
                    >
                      Back to Login
                    </Button>
                  </Space>
                </div>
              ),
            }}

          >
            <p
              style={{
                textAlign: "center",
                width: "435px",
                paddingTop: "20px",
              }}
            >
              No problem! Simply enter your email
              <br />
              and we'll send you a link to reset your password
            </p>

            <ProFormText
              name="emailOrPhone"
              label="Email address"
              fieldProps={{
                size: "large",
                prefix: <UserOutlined />,
              }}
              placeholder={intl.formatMessage({
                id: "pages.login.username.placeholder",
                defaultMessage: "",
              })}
              rules={[
                {
                  required: true,
                  message: (
                    <FormattedMessage
                      id="pages.login.forgotPassword.required"
                      defaultMessage=""
                    />
                  ),
                },
                {
                  validator: checkEmail,
                },
              ]}
            />
          </ProForm>
        </Card>
      </div>
      <Footer /> 
    </div>
  );
};

export default ForgetPassword;
