import Footer from "@/components/Footer";
import { UserOutlined } from "@ant-design/icons";
import { LoginForm, ProFormText } from "@ant-design/pro-components";
import { useEmotionCss } from "@ant-design/use-emotion-css";
import {
  FormattedMessage,
  Helmet,
  history,
  useIntl,
  useModel,
  useParams,
} from "@umijs/max";
import { Alert, message } from "antd";
import React, { useEffect, useState } from "react";
import Settings from "../../../../config/defaultSettings";
import { forgetPasswordValidationApi, resetPasswordApi } from "../services";
import styles from '../index.less'

const LoginMessage: React.FC<{
  content: string;
}> = ({ content }) => {
  return (
    <Alert
      style={{
        marginBottom: 24,
      }}
      message={content}
      type="error"
      showIcon
    />
  );
};

const ResetPassword: React.FC = () => {
  const [userLoginState, setUserLoginState] = useState<API.LoginResult>({});
  const [type, setType] = useState<string>("account");
  const [validToken, setValidToken] = useState<string>();
  const { initialState, setInitialState } = useModel("@@initialState");

  const containerClassName = useEmotionCss(() => {
    return {
      display: "flex",
      flexDirection: "column",
      height: "100vh",
      overflow: "auto",
      backgroundImage:
        "url('https://mdn.alipayobjects.com/yuyan_qk0oxh/afts/img/V-_oS6r-i7wAAAAAAAAAAAAAFl94AQBr')",
      backgroundSize: "100% 100%",
    };
  });
  const { token } = useParams();
  const intl = useIntl();

  useEffect(() => {
    const values = {
      token: token,
    };
    forgetPasswordValidationApi(values)
      .then((res: any) => {
        if (res?.statusCode >= 200 && res?.statusCode <= 299) {
          setValidToken(token);
        } else {
          message.error(res.message);
        }
      })
      .catch((err) => {
        message.error("Password criteria is not met.");
      });
  }, []);

  const handleSubmit = async (values: API.LoginParams) => {
    try {
      const finalValues = {
        ...values,
        token: validToken,
      };
      try {
        const res = await resetPasswordApi(finalValues);
        if (res?.statusCode >= 200 && res?.statusCode <= 299) {
          message.success("Password set successfully.");
          const urlParams = new URL(window.location.href).searchParams;
          history.push(urlParams.get("redirect") || "/");
        } else {
          message.error(res?.message);
        }
      } catch (e) {
        message.error("Token not valid");
      }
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
    } catch (error) {
      const defaultLoginFailureMessage = intl.formatMessage({
        id: "pages.login.failure",
        defaultMessage: "",
      });
      message.error(defaultLoginFailureMessage);
    }
  };
  const { status, type: loginType } = userLoginState;

  return (
    <div className={containerClassName}>
      <Helmet>
        <title>
          {intl.formatMessage({
            id: "menu.login",
            defaultMessage: "",
          })}
          - {Settings.title}
        </title>
      </Helmet>
      <div >
        <LoginForm
          title="Reset Password"
          subTitle={intl.formatMessage({ id: " " })}
          submitter={{
            searchConfig: {
              submitText: "Change Password",
            },
          }}
          onFinish={async (values) => {
            await handleSubmit(values);
          }}
        >
          <ProFormText.Password
            name="password"
            label="New Password"
            fieldProps={{
              size: "large",
              prefix: <UserOutlined />,
            }}
            placeholder={intl.formatMessage({
              id: "pages.login.password.placeholder",
              defaultMessage: "",
            })}
            rules={[
              {
                required: true,
                message: (
                  <FormattedMessage
                    id="pages.login.password.required"
                    defaultMessage=""
                  />
                ),
              },
              {
                min: 8,
                message: "Password must have a minimum length of 8",
              },
            ]}
          />
          <ProFormText.Password
            name="confirmPassword"
            label="Re-enter Password"
            fieldProps={{
              size: "large",
              prefix: <UserOutlined />,
            }}
            placeholder={intl.formatMessage({
              id: "pages.login.password.placeholder",
              defaultMessage: "",
            })}
            rules={[
              {
                required: true,
                message: (
                  <FormattedMessage
                    id="pages.login.password.required"
                    defaultMessage=""
                  />
                ),
              },
              {
                min: 8,
                message: "Password must have a minimum length of 8",
              },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue("password") === value) {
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
          />
        </LoginForm>
      </div>
      <Footer />
    </div>
  );
};

export default ResetPassword;
