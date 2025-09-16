import { PageContainer } from "@ant-design/pro-components";
import { useModel } from "@umijs/max";
import { Card, message, Tabs, theme } from "antd";
import ProfileInfoTab from "../component/ProfileInfoTab";
import ChangePassword from "../component/ChangePassword";
import React, { useRef, useEffect, useState } from "react";
import { getSettings } from "../services";
import { render } from "@testing-library/react";

const MyProfileTab: React.FC = () => {
  const { token } = theme.useToken();
  const { initialState } = useModel("@@initialState");
  const [myProfileData, setProfileData] = useState({});
  const [activePage, setActivePage] = useState("1");

  return (
    <>
      <PageContainer title="My Profile">
        <Tabs
          tabPosition={"left"}
          defaultActiveKey={activePage}
          onChange={(pos) => {
            setActivePage(pos);
          }}
          items={[
            {
              label: `Personal Information`,
              style: { color: "#000" },
              key: "1",
              children: <ProfileInfoTab record={myProfileData} />,
            },
            {
              label: `Change Password`,
              style: { color: "#000" },
              key: "2",
              children: (
                <ChangePassword
                  record={myProfileData}
                  setActivePage={() => {
                    location.reload();
                  }}
                />
              ),
            },
          ]}
        />
      </PageContainer>
    </>
  );
};

export default MyProfileTab;
