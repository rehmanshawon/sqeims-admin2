import { Card, Col, Descriptions, List, Row, Tag } from "antd";
import React, { FC } from "react";
import moment from "moment";
import styles from "./index.less";
import { convertToDate } from "@/utils/day-js";

interface ModelProps {
  record?: any;
}

const Employment: FC<ModelProps> = (props) => {
  const { record } = props;
  const employee = record?.employee[0];
  const clients =
    employee?.workorders.length > 0 &&
    employee?.workorders?.filter((i: any) => i.workorderStatus == "active");

  const ClientList: React.FC<{ tags: any }> = ({ tags }) => {
    return (
      <div>
        {tags.length > 0
          ? tags.map((item: any) => (
              <Tag key={item.key} style={{ textTransform: "capitalize" }}>
                {item?.client?.clientName + " - " + item?.client?.clientType ||
                  null}
              </Tag>
            ))
          : ""}
      </div>
    );
  };

  return (
    <div style={{ display: "flex" }}>
      <Row gutter={24}>
        <Col lg={14} md={12} sm={24}>
          <Descriptions style={{ marginBottom: 32 }}>
            <Descriptions.Item
              label="Employment Type"
              style={{ fontWeight: "bold", textTransform: "capitalize" }}
              span={3}
            >
              {employee?.employmentType || ""}
            </Descriptions.Item>
            <Descriptions.Item
              label="Employment Status"
              style={{
                fontWeight: "bold",
                textTransform: "capitalize",
              }}
              span={3}
            >
              {employee?.employeeStatus || ""}
            </Descriptions.Item>
            {/* <Descriptions.Item
              label="Reports To (Supervisor)"
              style={{
                fontWeight: "bold",
                textTransform: "capitalize",
              }}
              span={3}
            >
              {""}
            </Descriptions.Item> */}
            <Descriptions.Item
              label="Location"
              style={{ fontWeight: "bold", textTransform: "capitalize" }}
              span={3}
            >
              {employee?.currentLocation || ""}
            </Descriptions.Item>
            <Descriptions.Item
              label="Client Location"
              style={{ fontWeight: "bold" }}
              span={3}
            >
              <ClientList tags={clients || []} />
            </Descriptions.Item>
            <Descriptions.Item
              label="Department"
              style={{ fontWeight: "bold", textTransform: "capitalize" }}
              span={3}
            >
              {employee?.department?.fullName || ""}
            </Descriptions.Item>
            {/* <Descriptions.Item
              label="Position Level"
              style={{ fontWeight: "bold", textTransform: "capitalize" }}
              span={3}
            >
              {""}
            </Descriptions.Item> */}
            <Descriptions.Item
              label="Position"
              style={{ fontWeight: "bold", textTransform: "capitalize" }}
              span={3}
            >
              {employee?.designation?.fullName || ""}
            </Descriptions.Item>
            <Descriptions.Item
              label="Employee No"
              style={{ fontWeight: "bold" }}
              span={3}
            >
              {employee?.employeeId || ""}
            </Descriptions.Item>
            <Descriptions.Item
              label="Start Date (Joining Date)"
              style={{ fontWeight: "bold" }}
              span={3}
            >
              {employee?.dateOfJoining
                ? convertToDate(employee?.dateOfJoining)
                : ""}
            </Descriptions.Item>
          </Descriptions>
        </Col>
      </Row>
    </div>
  );
};

export default Employment;
