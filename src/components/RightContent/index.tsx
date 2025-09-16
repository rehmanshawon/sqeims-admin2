
import { useEmotionCss } from "@ant-design/use-emotion-css";
import { SelectLang, useModel } from "@umijs/max";
import React from "react";
import Avatar from "./AvatarDropdown";
import NotificationDropdown from "../Notification";
import { NotificationProvider } from "@/context/NotificationContext";

export type SiderTheme = "light" | "dark";

const GlobalHeaderRight: React.FC = () => {
  const className = useEmotionCss(() => {
    return {
      display: "flex",
      height: "48px",
      marginLeft: "auto",
      overflow: "hidden",
      gap: 8,
    };
  });

  const actionClassName = useEmotionCss(({ token }) => {
    return {
      display: "flex",
      float: "right",
      height: "48px",
      marginLeft: "auto",
      overflow: "hidden",
      cursor: "pointer",
      padding: "0 12px",
      borderRadius: token.borderRadius,
      "&:hover": {
        backgroundColor: token.colorBgTextHover,
      },
    };
  });

  const { initialState } = useModel("@@initialState");

  if (!initialState || !initialState.settings) {
    return null;
  }

  return (
    <NotificationProvider>
    <div className={className}>
      {/* <span
        className={actionClassName}
        onClick={() => {
          window.open('https://pro.ant.design/docs/getting-started');
        }}
      >
        <QuestionCircleOutlined />
      </span> */}
      
   
      <NotificationDropdown />
     

      <Avatar />
      <SelectLang className={actionClassName} />
    </div>
    </NotificationProvider>
  );

};
export default GlobalHeaderRight;
