import { WarningOutlined } from "@ant-design/icons";
import { GridContent } from "@ant-design/pro-components";
import { useModel } from "@umijs/max";
import { Avatar, Card, Col, Row } from "antd";
import { FC, useEffect, useState } from "react";
import { getCurrentUserDetails } from "../services";
import "./MyProfile.less";

interface ModalProps {
  record?: any;
}

const ProfileInfoTab: FC<ModalProps> = () => {
  const { initialState } = useModel("@@initialState");
  const { currentUser }: any = initialState || {};
  const [loading, setLoading] = useState<boolean>(true);
  const [currentUserInfo, setCurrentUserInfo] = useState<any>(null);
  useEffect(() => {
    getUserDetails();
  }, []);

  const getUserDetails = async () => {
    let userid = currentUser?.id || null;
    let res = await getCurrentUserDetails(userid);
    if (res) {
      setCurrentUserInfo(res);
      setLoading(false);
    }
  };

  return (
    <GridContent>
      <Card bordered={false} style={{ marginBottom: 24 }} loading={loading}>
        {!loading && currentUserInfo && (
          <Row gutter={24}>
            <Col
              className="info-body"
              lg={4}
              md={24}
              style={{
                textAlign: "center",
              }}
            >
              <Avatar alt="avatar" size={100} className="avtar">
                {currentUserInfo?.firstName?.charAt(0).toUpperCase()}
                {currentUserInfo.lastName != null
                  ? currentUserInfo?.lastName?.charAt(0).toUpperCase()
                  : ""}
                {/* <img alt="/user.svg" src="/icons/user.svg" /> */}
              </Avatar>
              {/* <div className="icon-change">
                                <span >Change </span>
                            </div>
                            <div className="icon-change">
                                <span >Remove </span>
                            </div> */}
            </Col>
            <Col lg={14} md={24}>
              <Row gutter={24}>
                <Col lg={7} md={24} className="title">
                  <span>My Profile</span>
                </Col>
              </Row>
              <Row
                className="info-body"
                gutter={24}
                style={{ marginBottom: "25px" }}
              >
                <Col className="m-0" lg={12} md={24}>
                  <span className="info-title">Full Name</span>
                  <div>
                    {currentUserInfo?.firstName + currentUserInfo?.lastName}
                  </div>
                </Col>
                <Col lg={12} md={24}>
                  <span className="info-title">Entity</span>
                  <div>
                    {currentUserInfo?.departments?.map(
                      (dept: { name: string }) => `${dept.name},`
                    )}
                  </div>
                </Col>
              </Row>
              <Row
                className="info-body"
                gutter={24}
                style={{ marginBottom: "25px" }}
              >
                <Col lg={12} md={24}>
                  <span className="info-title">Email</span>
                  <div>{currentUserInfo?.email}</div>
                </Col>
                <Col lg={12} md={24}>
                  <span className="info-title">Role</span>

                  <div>
                    {currentUserInfo?.roles[0].title.replace(/_/g, " ")}
                  </div>
                </Col>
              </Row>
              <Row
                className="info-body"
                gutter={24}
                style={{ marginBottom: "25px" }}
              >
                <Col lg={12} md={24}>
                  <span className="info-title">Phone Number</span>
                  <div>
                    {currentUserInfo.phone ? currentUserInfo.phone : "N/A"}
                  </div>
                </Col>
              </Row>
            </Col>
            <Col lg={24} md={24}>
              <div className="warning-div">
                <span className="warning-box">
                  <WarningOutlined className="Warning-icon" />
                  <span className="Warning-desc">
                    You are not allowed to edit your profile, please contact
                    your administrator if you wish to update any information
                  </span>
                </span>
              </div>
            </Col>
          </Row>
        )}
      </Card>
    </GridContent>
  );
};

export default ProfileInfoTab;
