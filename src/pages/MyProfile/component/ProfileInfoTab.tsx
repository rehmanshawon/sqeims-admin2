import { getRolesListApi } from "@/pages/Roles/services";
import {
  GridContent,
  PageContainer,
  ProForm,
  ProFormInstance,
  ProFormSelect,
} from "@ant-design/pro-components";
import { Link, useModel, useRequest } from "@umijs/max";
import {
  Avatar,
  Button,
  Card,
  Col,
  Divider,
  Input,
  message,
  Pagination,
  Row,
  Tag,
  theme,
  Typography,
} from "antd";
import { values } from "lodash";
import React, { FC, useEffect, useRef, useState } from "react";
import { getCurrentUser } from "../services";
import {
  ClusterOutlined,
  ContactsOutlined,
  HomeOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import type { CurrentUser, TagType, tabKeyType } from "../data";
import Personal from "./Personal";
import Employment from "./Employment";
import { useEmotionCss } from "@ant-design/use-emotion-css";
import { setAlpha } from "@ant-design/pro-components";

interface ModalProps {
  record?: any;
}

const operationTabList = [
  {
    key: "personal",
    tab: (
      <span>
        Personal <span style={{ fontSize: 14 }}></span>
      </span>
    ),
  },
  {
    key: "employment",
    tab: (
      <span>
        Employment <span style={{ fontSize: 14 }}></span>
      </span>
    ),
  },
  // {
  //   key: "compensation",
  //   tab: (
  //     <span>
  //       Compensation <span style={{ fontSize: 14 }}></span>
  //     </span>
  //   ),
  // },
];

const ProfileInfoTab: FC<ModalProps> = (props) => {
  const { token } = theme.useToken();
  const { initialState } = useModel("@@initialState");
  const { currentUser }: any = initialState || {};
  let formRef = useRef<ProFormInstance>();
  const { record } = props;
  const [loading, setloading] = useState(true);
  const [currentUserInfo, setCurrentUserInfo] = useState<any>(null);

  const [editableStr, setEditableStr] = useState("This is an editable text.");
  const [tabKey, setTabKey] = useState<tabKeyType>("personal");

  useEffect(() => {
    getUserDetails();
  }, []);

  const getUserDetails = async () => {
    let userid = currentUser?.id || null;
    let res = await getCurrentUser(userid);
    if (res) {
      setCurrentUserInfo(res);
      setloading(false);
    }
  };

  const TagList: React.FC<{ tags: CurrentUser["tags"] }> = ({ tags }) => {
    return (
      <div>
        <div>My Roles</div>
        {(tags || []).map((item) => (
          <Tag key={item.key}>{item.title}</Tag>
        ))}
      </div>
    );
  };

  const renderUserInfo = ({ employee }: Partial<any>) => {
    let employeedetails = employee[0];
    return (
      <div>
        <p>
          <ContactsOutlined
            style={{
              marginRight: 8,
              textTransform: "capitalize",
            }}
          />
          {employeedetails?.designation?.fullName || ""}
        </p>
        <p>
          <ClusterOutlined
            style={{
              marginRight: 8,
              textTransform: "capitalize",
            }}
          />
          {employeedetails?.department?.fullName || ""}
        </p>
        <p>
          <HomeOutlined
            style={{
              marginRight: 8,
              textTransform: "capitalize",
            }}
          />
          {employeedetails
            ? employeedetails?.currentAddress
              ? employeedetails?.currentAddress + ", "
              : null + employeedetails?.currentLocation
              ? employeedetails?.currentLocation
              : null
            : ""}
        </p>
      </div>
    );
  };

  const renderChildrenByTabKey = (tabValue: tabKeyType) => {
    if (tabValue === "personal") {
      return <Personal record={currentUserInfo} />;
    }
    if (tabValue === "employment") {
      return <Employment record={currentUserInfo} />;
    }
    // if (tabValue === "compensation") {
    //   return <></>;
    // }
    return null;
  };

  return (
    // <PageContainer title={" "}>
    // <Card style={{ width: "100%" }} bordered={false}>
    <GridContent>
      <Row gutter={24}>
        <Col lg={7} md={24}>
          <Card bordered={false} style={{ marginBottom: 24 }} loading={loading}>
            {!loading && currentUserInfo && (
              <div>
                <div>
                  {/* <img
                    alt=""
                    src={
                      "https://gw.alipayobjects.com/zos/antfincdn/XAosXuNZyF/BiazfanxmamNRoxxVxka.png"
                    }
                    style={{ width: 100, height: 100 }}
                  /> */}
                  <Avatar
                    alt="avatar"
                    size={100}
                    style={{
                      color: token.colorPrimary /*"#237964"*/,
                      border: "0.5px solid #CDCDCD",
                      verticalAlign: "top",
                      background: setAlpha("#ffffff", 0.55),
                    }}
                  >
                    <div style={{ fontSize: 45 }}>
                      {currentUserInfo?.firstName?.charAt(0).toUpperCase()}
                      {currentUserInfo?.lastName != null
                        ? currentUserInfo?.lastName?.charAt(0).toUpperCase()
                        : null}
                    </div>
                  </Avatar>
                  <div style={{ textTransform: "capitalize", marginTop: 10 }}>
                    {currentUserInfo?.firstName}
                    {currentUserInfo?.lastName != null
                      ? " " + currentUserInfo?.lastName
                      : null}
                  </div>
                </div>
                {renderUserInfo(currentUserInfo)}
                <Divider dashed />
                <TagList tags={currentUserInfo?.roles || []} />
                <Divider style={{ marginTop: 16 }} dashed />
              </div>
            )}
          </Card>
        </Col>
        <Col lg={17} md={24}>
          <Card
            bordered={false}
            tabList={operationTabList}
            activeTabKey={tabKey}
            onTabChange={(_tabKey: string) => {
              setTabKey(_tabKey as tabKeyType);
            }}
            loading={loading}
          >
            {renderChildrenByTabKey(tabKey)}
          </Card>
        </Col>
      </Row>
    </GridContent>
  );
};

export default ProfileInfoTab;
