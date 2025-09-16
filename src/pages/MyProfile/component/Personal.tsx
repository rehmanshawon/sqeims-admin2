import { Card, Col, Descriptions, List, Row, Typography } from "antd";
import React, { useState, FC } from "react";
import moment from "moment";
import styles from "./index.less";
import { convertToDate, convertToLocal } from "@/utils/day-js";
const { Paragraph } = Typography;

interface ModelProps {
  record?: any;
}

const Personal: FC<ModelProps> = (props) => {
  const { record } = props;

  const [editableStr, setEditableStr] = useState("Skill Group");
  const employee = record?.employee[0];
  return (
    <div style={{ display: "flex" }}>
      <Row gutter={24}>
        <Col lg={14} md={12} sm={24}>
          <Descriptions style={{ marginBottom: 32 }}>
            <Descriptions.Item
              label="Email"
              style={{ fontWeight: "bold" }}
              span={3}
            >
              {record?.email || ""}
            </Descriptions.Item>
            <Descriptions.Item
              label="Official Full Name"
              style={{
                fontWeight: "bold",
              }}
              span={3}
            >
              {record?.firstName + " " + (record?.lastName || "") ||
                ""}
            </Descriptions.Item>
            {/* <Descriptions.Item
              label="Preferred Name"
              style={{
                fontWeight: "bold",
                textTransform: "capitalize",
              }}
              span={3}
            >
              {"Skill Quotient"}
            </Descriptions.Item> */}
            <Descriptions.Item
              label="Phone Number"
              style={{ fontWeight: "bold" }}
              span={3}
            >
              {"+" + record?.phone || ""}
            </Descriptions.Item>
            <Descriptions.Item
              label="Permanent Address"
              style={{ fontWeight: "bold" }}
              span={3}
            >
              {"KL Sentral, Kuala Lumpur, Malaysia"}
            </Descriptions.Item>
            <Descriptions.Item
              label="Gender"
              style={{ fontWeight: "bold" }}
              span={3}
            >
              {employee?.gender || ""}
            </Descriptions.Item>
            <Descriptions.Item
              label="Date of Birth"
              style={{ fontWeight: "bold" }}
              span={3}
            >
              {employee?.dob ? convertToDate(employee?.dob) : ""}
            </Descriptions.Item>
            {/* <Descriptions.Item
              label="NRIC No"
              style={{ fontWeight: "bold" }}
              span={3}
            >
              {"-"}
            </Descriptions.Item> */}
            <Descriptions.Item
              label="Passport/IC No "
              style={{ fontWeight: "bold" }}
              span={3}
            >
              {employee?.passportOrIc || ""}
            </Descriptions.Item>
            <Descriptions.Item
              label="Employment Type:"
              style={{ fontWeight: "bold" }}
              span={3}
            >
              {employee?.employmentType || ""}
            </Descriptions.Item>
            <Descriptions.Item
              label="Work Permit Expiry Date"
              style={{ fontWeight: "bold" }}
              span={3}
            >
              {employee?.employmentPassExpiryDate || ""}
            </Descriptions.Item>
            <Descriptions.Item
              label="Nationality"
              style={{ fontWeight: "bold" }}
              span={3}
            >
              {employee?.nationality || ""}
            </Descriptions.Item>
            <Descriptions.Item
              label="Marital Status"
              style={{ fontWeight: "bold" }}
              span={3}
            >
              {employee?.maritalStatus || ""}
            </Descriptions.Item>
            <Descriptions.Item
              label="Emergency Contact Phone Name"
              style={{ fontWeight: "bold" }}
              span={3}
            >
              {employee?.emergencyPhone || ""}
            </Descriptions.Item>
          </Descriptions>
        </Col>
      </Row>
    </div>
  );
};

export default Personal;
