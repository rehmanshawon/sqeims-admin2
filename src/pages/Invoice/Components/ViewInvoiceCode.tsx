import { Card, Col, Input, Row, Typography } from "antd";
import { FC, useRef, useState } from "react";

import { ModalForm, ProFormInstance } from "@ant-design/pro-components";
import { useAccess } from "@umijs/max";
import ReactJson from "react-json-view";

interface ModalProps {
  loading: boolean;
  record: any;
  show: boolean;
  done: boolean;
  close: any;
  onDone: () => void;
}

const { TextArea } = Input;

const ViewInvoiceShowCode: FC<ModalProps> = (props) => {
  const { record, show, close, children, done, onDone, loading } = props;
  const [OnReject, setReject] = useState(false);
  const [rejectRequired, setRejectRequired] = useState(false);
  const [buttonShow, setButtonShow] = useState(false);
  const [timesheetData, setTimesheetData] = useState<any | null>(null);
  const [currentTime, setCurrentTime] = useState<number>(Date.now());
  const formRef = useRef<ProFormInstance>();

  const access = useAccess();

  return (
    <ModalForm
      visible={show}
      title="Audit Trail for Invoice"
      width={900}
      onFinish={async () => {
        onDone();
      }}
      initialValues={timesheetData}
      modalProps={{
        onCancel: () => {
          close();
        },
        // onOk: () => {
        //   close();
        // },
        destroyOnClose: true,
        bodyStyle: done ? { padding: "70px 0" } : {},
      }}
      submitter={{
        resetButtonProps: {
          style: {
            display: "none",
          },
        },
        submitButtonProps: {
          // type: "primary",
          style: {
            display: "none",
          },
        },
        searchConfig: {
          // submitText: "Ok",
          resetText: "Cancel",
        },
      }}
    >
      <Card style={{ width: "100%" }} bordered={true}>
        <Row
          gutter={24}
          style={{
            justifyContent: "space-between",
            display: "flex",
            // border: "1px solid #000",
          }}
        >
          <Typography style={{ fontWeight: "bold" }}>
            Suppiler Request:
          </Typography>

          <Col
            sm={24}
            style={{
              borderRadius: 12,
              backgroundColor: "#e6f0e7",
              padding: 10,
              margin: 5,
              width: "100%",
              height: "500",
            }}
          >
            <ReactJson
              src={record}
              collapsed={false}
              displayObjectSize={false}
              iconStyle={"triangle"}
              displayDataTypes={false}
            />
          </Col>
          <Typography style={{ fontWeight: "bold" }}>
            SQe-IMS Request:
          </Typography>
          <Col
            sm={24}
            style={{
              borderRadius: 12,
              backgroundColor: "#e6f0e7",
              padding: 10,
              margin: 5,
              width: "100%",
              height: "500",
            }}
          >
            <ReactJson
              src={record}
              collapsed={false}
              displayObjectSize={false}
              iconStyle={"triangle"}
              displayDataTypes={false}
            />
          </Col>
        </Row>
      </Card>
    </ModalForm>
  );
};

export default ViewInvoiceShowCode;
