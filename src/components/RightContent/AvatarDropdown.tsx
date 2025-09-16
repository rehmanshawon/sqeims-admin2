import { getBaseUrl } from "@/utils/helper";
import {
  LogoutOutlined,
  SettingOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { setAlpha } from "@ant-design/pro-components";
import { useEmotionCss } from "@ant-design/use-emotion-css";
import { history, useModel } from "@umijs/max";
import { Avatar, Spin } from "antd";
import { stringify } from "querystring";
import type { MenuInfo } from "rc-menu/lib/interface";
import React, { useCallback, useEffect, useState } from "react";
import { flushSync } from "react-dom";
import secureLocalStorage from "react-secure-storage";
import { io } from "socket.io-client";
import HeaderDropdown from "../HeaderDropdown";
import { removeUserToken } from "@/services/ant-design-pro/api";

export type GlobalHeaderRightProps = {
  menu?: boolean;
};

const Name = () => {
  const { initialState } = useModel("@@initialState");
  const { currentUser } = initialState || {};

  const nameClassName = useEmotionCss(({ token }) => {
    return {
      // width: "70px",
      height: "48px",
      overflow: "hidden",
      lineHeight: "48px",
      whiteSpace: "nowrap",
      textOverflow: "ellipsis",
      [`@media only screen and (max-width: ${token.screenMD}px)`]: {
        display: "none",
      },
    };
  });

  return (
    <span className={`${nameClassName} anticon`}>
      {currentUser?.firstName.charAt(0).toUpperCase()}
      {currentUser?.firstName.slice(1)} {currentUser?.lastName}
    </span>
  );
};

const AvatarLogo = () => {
  const { initialState } = useModel("@@initialState");
  const { currentUser }: any = initialState || {};

  const avatarClassName = useEmotionCss(({ token }) => {
    return {
      marginRight: "8px",
      color: token.colorPrimary,
      verticalAlign: "top",
      background: setAlpha(token.colorBgContainer, 0.85),
      [`@media only screen and (max-width: ${token.screenMD}px)`]: {
        margin: 0,
      },
    };
  });
  return (
    <Avatar
      size="default"
      // icon={<UserOutlined />}
      className={avatarClassName}
      src={currentUser?.avatar}
      alt="avatar"
    >
      {currentUser?.firstName?.charAt(0).toUpperCase()}
      {currentUser.lastName != null
        ? currentUser?.lastName?.charAt(0).toUpperCase()
        : ""}
    </Avatar>
  );
};
interface ICount {
  read: number;
  unread: number;
}
const AvatarDropdown: React.FC<GlobalHeaderRightProps> = ({ menu }) => {
  const [socket, setSocket] = useState<any>(null);
  const [count, setCount] = useState<ICount>({ read: 0, unread: 0 });
  useEffect(() => {
    const authToken = secureLocalStorage.getItem("accessToken");
    const socketInstance = io(getBaseUrl(), {
      transportOptions: {
        polling: {
          extraHeaders: { Authorization: authToken },
        },
      },
    });
    setSocket(socketInstance);
    socketInstance.emit("get-notification-count");
    // listen for events emitted by the server

    socketInstance.on("connect", () => {
      console.log("Connected to server");
    });
    socketInstance.on("disconnect", () => {
      console.log("Disconnected from server");
    });

    socketInstance.on("notification-count", (data: ICount) => {
      setCount(data);
      console.log(`Received message: `, data);
    });
    return () => {
      if (socketInstance) {
        socketInstance.disconnect();
      }
    };
  }, []);
  const loginOut = async () => {
    // await outLogin();
    await removeUserToken({ data: secureLocalStorage.getItem("accessToken")});
    secureLocalStorage.clear();
    // const { search, pathname } = window.location;
    // const urlParams = new URL(window.location.href).searchParams;
    // const redirect = urlParams.get("redirect");
    // // Note: There may be security issues, please note
    // if (window.location.pathname !== "/user/login" && !redirect) {
    //   history.replace({
    //     pathname: "/user/login",
    //     search: stringify({
    //       redirect: pathname + search,
    //     }),
    //   });
    // }
    history.replace({
      pathname: "/user/login",
    });
  };
  const actionClassName = useEmotionCss(({ token }) => {
    return {
      display: "flex",
      height: "48px",
      marginLeft: "auto",
      overflow: "hidden",
      alignItems: "center",
      padding: "0 8px",
      cursor: "pointer",
      backgroundColor: token.colorBgTextHover,
      borderRadius: token.borderRadius,
      "&:hover": {
        backgroundColor: token.colorBgTextHover,
      },
    };
  });
  const { initialState, setInitialState } = useModel("@@initialState");

  const onMenuClick = useCallback(
    (event: MenuInfo) => {
      const { key } = event;
      if (key === "logout") {
        flushSync(() => {
          setInitialState((s) => ({ ...s, currentUser: undefined }));
        });
        loginOut();
        return;
      }
      if (key === "myProfile") {
        const urlParams = new URL(window.location.href).searchParams;
        history.push(urlParams.get("redirect") || "/my-profile");
      }
    },
    [setInitialState]
  );

  const loading = (
    <span className={actionClassName}>
      <Spin
        size="small"
        style={{
          marginLeft: 8,
          marginRight: 8,
        }}
      />
    </span>
  );

  if (!initialState) {
    return loading;
  }

  const { currentUser } = initialState;

  if (!currentUser) {
    return loading;
  }

  const menuItems = [
    ...(menu
      ? [
          {
            key: "center",
            icon: <UserOutlined />,
            label: "Center",
          },
          {
            key: "settings",
            icon: <SettingOutlined />,
            label: "Settings",
          },
          {
            type: "divider" as const,
          },
        ]
      : []),
    {
      key: "myProfile",
      icon: <UserOutlined />,
      label: "My profile",
    },
    {
      key: "logout",
      icon: <LogoutOutlined />,
      label: "Logout",
    },
  ];

  return (
    <HeaderDropdown
      menu={{
        selectedKeys: [],
        onClick: onMenuClick,
        items: menuItems,
      }}
    >
      <span className={actionClassName}>
        <AvatarLogo />
        <Name />
      </span>
    </HeaderDropdown>
  );
};

export default AvatarDropdown;
