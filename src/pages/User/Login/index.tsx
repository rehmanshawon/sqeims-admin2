import Footer from "@/components/Footer";
import { login, userInfo } from "@/services/ant-design-pro/api";
import {
  AlipayCircleOutlined,
  LockOutlined,
  TaobaoCircleOutlined,
  UserOutlined,
  WeiboCircleOutlined,
} from "@ant-design/icons";
import { LoginForm, ProFormText } from "@ant-design/pro-components";
import { stringify } from "querystring";
import { useEmotionCss } from "@ant-design/use-emotion-css";
import {
  FormattedMessage,
  Helmet,
  history,
  SelectLang,
  useIntl,
  useModel,
} from "@umijs/max";
import { Alert, message, Tabs, Button } from "antd";
import React, { useState } from "react";
import { flushSync } from "react-dom";
import Settings from "../../../../config/defaultSettings";
import  secureLocalStorage  from  "react-secure-storage";
import AuthService from "@/services/auth/authService";
import { getBaseUrl } from "@/utils/helper";

const ActionIcons = () => {
  const langClassName = useEmotionCss(({ token }) => {
    return {
      marginLeft: "8px",
      color: "rgba(0, 0, 0, 0.2)",
      fontSize: "24px",
      verticalAlign: "middle",
      cursor: "pointer",
      transition: "color 0.3s",
      "&:hover": {
        color: token.colorPrimaryActive,
      },
    };
  });

  return (
    <>
      <AlipayCircleOutlined
        key="AlipayCircleOutlined"
        className={langClassName}
      />
      <TaobaoCircleOutlined
        key="TaobaoCircleOutlined"
        className={langClassName}
      />
      <WeiboCircleOutlined
        key="WeiboCircleOutlined"
        className={langClassName}
      />
    </>
  );
};

const Lang = () => {
  const langClassName = useEmotionCss(({ token }) => {
    return {
      width: 42,
      height: 42,
      lineHeight: "42px",
      position: "fixed",
      right: 16,
      borderRadius: token.borderRadius,
      ":hover": {
        backgroundColor: token.colorBgTextHover,
      },
    };
  });

  return (
    <div className={langClassName} data-lang>
      {SelectLang && <SelectLang />}
    </div>
  );
};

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

const Login: React.FC = () => {
  const [userLoginState, setUserLoginState] = useState<API.LoginResult>({});
  const [type, setType] = useState<string>("account");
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

  const intl = useIntl();

  const fetchUserInfo = async () => {
    const userInfo = await initialState?.fetchUserInfo?.();
    if (userInfo) {
      flushSync(() => {
        setInitialState((s: any) => ({
          ...s,
          currentUser: userInfo,
        }));
      });
    }
  };

  const signIn = async () => {
    
    try {
      const authDetails = await AuthService.getAccesToken();
      if (authDetails === null) {
        return;
      }
      secureLocalStorage.setItem("accessToken", authDetails.accessToken);
      secureLocalStorage.setItem("loginTime", JSON.stringify(Date.now() / 1000));
      secureLocalStorage.setItem(
        "accessTokenValidTime",
        JSON.stringify(authDetails.expiresOn)
      );
      const userObj = await userInfo();
      if (userObj.user.status === true) {
        secureLocalStorage.setItem("userInfo", JSON.stringify(userObj.user));
        const defaultLoginSuccessMessage = " Login Successful";
        message.success(defaultLoginSuccessMessage);
        await fetchUserInfo();
        const { search, pathname } = window.location;
        const urlParams = new URL(window.location.href).searchParams;
        const redirect = urlParams.get("redirect");
        // Note: There may be security issues, please note
        if (window.location.pathname !== "/user/login" && !redirect) {
          history.replace({
            pathname: "/user/login",
            search: stringify({
              redirect: pathname + search,
            }),
          });
        } else if( urlParams.get("redirect") === "/" ){
          history.push( "/" ); 
        } else {
          history.push(urlParams.get("redirect") ?? "/");
        }
        return;
      }
      setUserLoginState(JSON.parse(JSON.stringify({ token : { accessToken : authDetails.accessToken, expiresIn : authDetails.expiresOn} , user: userObj.user})));
    } catch (error) {
      console.log('===error===',error);
      
      const defaultLoginFailureMessage = intl.formatMessage({
        id: "pages.login.failure",
        defaultMessage: "",
      });
      message.error(defaultLoginFailureMessage);
    }
}

  const handleSubmit = async (values: API.LoginParams) => {
    let msg;
    try {
      msg = await login(values);
      if (msg.user.status === true) {
        secureLocalStorage.setItem("accessToken", msg.token.accessToken);
        secureLocalStorage.setItem("userInfo", JSON.stringify(msg.user));
        secureLocalStorage.setItem(
          "accessTokenValidTime",
          JSON.stringify(msg.token.expiresIn)
        );
        secureLocalStorage.setItem("loginTime", JSON.stringify(Date.now() / 1000));
        const defaultLoginSuccessMessage = " Login Successful";
        message.success(defaultLoginSuccessMessage);
        await fetchUserInfo();
        const { search, pathname } = window.location;
        const urlParams = new URL(window.location.href).searchParams;
        const redirect = urlParams.get("redirect");
        // Note: There may be security issues, please note
        // if (window.location.pathname !== "/user/login" && !redirect) {
        //   history.replace({
        //     pathname: "/user/login",
        //     search: stringify({
        //       redirect: pathname + search,
        //     }),
        //   });
        // } else if( urlParams.get("redirect") === "/" ){
        //   history.push( "/einvoices" ); 
        // } else {
        //   history.push(urlParams.get("redirect") ?? "/einvoices");
        // }
        history.push("/einvoices"); 
        return;
      }
      setUserLoginState(msg);
    } catch (error) {
      console.log('===error===',error);
      const defaultLoginFailureMessage = intl.formatMessage({
        id: msg?.message,
        defaultMessage: "",
      });
      message.error(defaultLoginFailureMessage);
    }
  };
  const { status, type: loginType } = userLoginState;
  const handleClick = () => {
    history.push("/user/forget-password");
  };
  //Check if azure login is enabled
  const isAzureLoginEnabled = ENABLE_AZURE_LOGIN;
  const isSamlLoginEnabled = ENABLE_SAML_LOGIN;
  console.log('====ENABLE_AZURE_LOGIN====',isAzureLoginEnabled);
  console.log('====ENABLE_SAML_LOGIN====',isSamlLoginEnabled);
  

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
      <Lang />
      <div
        style={{
          flex: "1",
          padding: "32px 0",
        }}
      >
        <LoginForm
          contentStyle={{
            minWidth: 280,
            maxWidth: "75vw",
          }}
          title=""
          subTitle={intl.formatMessage({ id: " " })}
          submitter={{
            searchConfig: {
              submitText: "Login",
            },
          }}
          onFinish={async (values) => {
            await handleSubmit(values);
          }}
          actions={
            <>
              {isAzureLoginEnabled && (
                <Button
                  type="primary"
                  size="large"
                  htmlType="button"
                  onClick={async () => {
                    await signIn();
                  }}
                  style={{
                    width: "100%",
                    height: "100%",
                    border: "none",
                    backgroundColor: "#0078d4", // Microsoft brand color
                    color: "#ffffff", // Text color
                    borderRadius: "4px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    marginBottom: isSamlLoginEnabled ? "18px" : "0", // Add margin if SAML button is enabled
                  }}
                >
                  <img
                    src="/microsoft.png"
                    alt="Microsoft Logo"
                    style={{
                      marginRight: "12px",
                      width: "24px",
                      height: "24px",
                    }}
                  />
                  Sign in with Microsoft
                </Button>
              )}
              {isSamlLoginEnabled && (
                <a
                href={`${getBaseUrl()}/auth/saml`}
                style={{
                  display: "block",
                  width: "100%",
                  height: "100%",
                  textDecoration: "none",
                }}
              >
                <Button
                  type="default"
                  size="large"
                  style={{
                    width: "100%",
                    height: "100%",
                    border: "1px solid #d9d9d9",
                    borderRadius: "4px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    backgroundColor: "#237964", // background 
                    color: "#ffffff", // Text color
                  }}
                >
                  SSO Login
                </Button>
              </a>)}
            </>
          }
        >
          <h1 style={{textAlign:'center'}}>
            <img src="/smarteis-logo.png" style={{height:'40px'}} alt="SMARTeIS logo" />
          </h1>
          <h2 style={{textAlign:'center',color:'#237964'}}>
            Account Login
          </h2>
          {status === "error" && loginType === "account" && (
            <LoginMessage
              content={intl.formatMessage({
                id: "pages.login.accountLogin.errorMessage",
                defaultMessage: "",
              })}
            />
          )}
          {type === "account" && (
            <>
              <ProFormText
                name="emailOrPhone"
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
                        id="pages.login.username.required"
                        defaultMessage=""
                      />
                    ),
                  },
                ]}
              />
              <ProFormText.Password
                name="password"
                fieldProps={{
                  size: "large",
                  prefix: <LockOutlined />,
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
                ]}
              />
            </>
          )}
          <div
            style={{
              marginBottom: 14,
            }}
          >
            <button
              style={{
                float: "right",
                marginBottom: 10,
                cursor:"pointer",
                background:"none",
                border:"none",
                color:"#4FA5FF",
              }}
              onClick={handleClick}

            >
              <FormattedMessage
                id="pages.login.forgotPassword"
                defaultMessage=""
              />
            </button>
          </div>
        </LoginForm>
      </div>
      <Footer />
    </div>
  );
};

export default Login;
