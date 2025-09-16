import { PageContainer } from "@ant-design/pro-components";
import { useModel } from "@umijs/max";
import { message, Tabs, theme } from "antd";
import React, { useEffect, useState } from "react";
import BasicSettingsTab from "../component/BasicSettingsTab";
import TaxationTab from "../component/TaxationTab";
import { getSettings } from "../services";

const BasicTab: React.FC = () => {
  const { token } = theme.useToken();
  const { initialState } = useModel("@@initialState");
  const [settingsData, setSettingsData] = useState<any>({});

  useEffect(() => {
    const emailSettingKeys = [
      "basicSettingsInvCancelTime",
      "sftpStatus",
      "clientSftpStatus",
      "invoiceProcess",
    ];
    getSettings(emailSettingKeys).then((res) => {
      try {
        res && setSettingsData(res);
      } catch (error: any) {
        //Error
        if (error && error?.response?.data?.statusCode === 400) {
          message.error(
            error?.response?.data?.message
              .toString()
              .replace(/(\b[a-z](?!\s))/g, (x: string) => x.toUpperCase())
          );
        } else message.error("something wrong, please try again!");
        return false;
      }
    });
  }, []);

  return (
    <>
      <PageContainer>
        <Tabs
          tabPosition={"left"}
          style={{ margin: "20px" }}
          items={[
            {
              label: `Invoice`,
              style: { color: "#000" },
              key: "1",
              children: <BasicSettingsTab record={settingsData} />,
            },
            {
              label: (
                <span>
                  Taxation
                  <br />
                  Analysis
                  <br />
                  Module
                </span>
              ),

              style: { color: "#000" },
              key: "2",
              children: <TaxationTab record={settingsData} />,
            },
          ]}
        />
      </PageContainer>
    </>
  );
};

export default BasicTab;
