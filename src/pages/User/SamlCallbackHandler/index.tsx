import { userInfo } from "@/services/ant-design-pro/api";
import { history, useIntl, useModel } from "@umijs/max";
import { message } from "antd";
import React, { useEffect } from "react";
import { flushSync } from "react-dom";
import { useLocation } from "react-router-dom";
import secureLocalStorage from "react-secure-storage";

const SamlCallbackHandler: React.FC = () => {
  const { initialState, setInitialState } = useModel("@@initialState");
  const intl = useIntl();
  const location = useLocation();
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
  useEffect(() => {
    if (initialState?.currentUser?.email) {
      history.push("/");
    }
  }, [initialState?.currentUser?.email]);
  useEffect(() => {
    try {
      const defaultLoginFailureMessage = intl.formatMessage({
        id: "pages.login.failure",
        defaultMessage: "Invalid login",
      });
      fetchUserInfo();
      const signIn = async (accessToken: any, expiresOn: any) => {
        secureLocalStorage.setItem("accessToken", accessToken);
        secureLocalStorage.setItem(
          "loginTime",
          JSON.stringify(Date.now() / 1000)
        );
        secureLocalStorage.setItem(
          "accessTokenValidTime",
          JSON.stringify(expiresOn)
        );
        const userObj = await userInfo();
        if (userObj.user.status === true) {
          secureLocalStorage.setItem("userInfo", JSON.stringify(userObj.user));
          const defaultLoginSuccessMessage = " Login Successful";
          message.success(defaultLoginSuccessMessage);
          await fetchUserInfo();
          const urlParams = new URL(window.location.href).searchParams;
          const redirect = urlParams.get("redirect");
          history.push(redirect ?? "/");
        } else {
          message.error(defaultLoginFailureMessage);
        }
      };

      const urlParams = new URLSearchParams(location.search);
      const encodedToken = urlParams.get("token");

      if (encodedToken) {
        try {
          const decodedToken = decodeURIComponent(encodedToken);
          const tokenPayload = JSON.parse(decodedToken);
          signIn(tokenPayload.accessToken, tokenPayload.expiresIn);
        } catch (error) {
          console.error("Failed to decode or parse token:", error);
        }
      }
    } catch (error) {
      console.log("===error===", error);
      const defaultLoginFailureMessage = intl.formatMessage({
        id: "pages.login.failure",
        defaultMessage: "",
      });
      message.error(defaultLoginFailureMessage);
    }
  }, []);

  return (
    <div>
      <h2>Processing...</h2>
    </div>
  );
};

export default SamlCallbackHandler;
