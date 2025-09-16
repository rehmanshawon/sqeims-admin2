import { Card, Col, Descriptions, Row } from "antd";
import { FC, useEffect, useRef, useState } from "react";

import { ActionType, ModalForm } from "@ant-design/pro-components";

interface ModalProps {
  // loading: boolean;
  record: any;
  show: boolean;
  done: boolean;
  close: any;
  type: string;
  onSubmit: (value: any) => void;
  onDone: () => void;
}

const InvoiceViewComponent: FC<ModalProps> = (props) => {
  const {
    record,
    show,
    close,
    children,
    done,
    type,
    onDone,
    // userManagement = { selectedUserForUpdate }
  } = props;

  const [loading, setLoading] = useState<boolean>(true);
  const [buttonShow, setButtonShow] = useState<boolean>(true);
  const [assetDetails, setAssetsDetails] = useState<any>({});
  const actionRef = useRef<ActionType>();

  useEffect(() => {
    // getAssetByIdApi(record?.id).then((res) => {
    //   if (res?.status === true) {
    //     setAssetsDetails(res);
    //     setLoading(false);
    //   } else {
    //     message.error(res.message);
    //   }
    // });
  }, [record?.id]);

  const getModalContent = () => {
    return <Card style={{ width: "100%" }} bordered={false}></Card>;
  };

  return (
    <ModalForm
      visible={show}
      title="View Invoice Details"
      width={1200}
      onFinish={async () => {
        onDone();
      }}
      initialValues={assetDetails}
      trigger={<>{children}</>}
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
      modalProps={{
        onCancel: () => {
          close();
        },
        confirmLoading: loading,
        destroyOnClose: true,
        bodyStyle: done ? { padding: "72px 0" } : {},
      }}
    >
      <Row gutter={24}>
        <Col lg={14} md={12} sm={24}>
          <Descriptions
            style={{ marginBottom: 32 }}
            labelStyle={{ width: "150px" }}
          >
            <Descriptions.Item
              label="e-Invoice Version"
              style={{ fontWeight: "bold" }}
              span={2}
            >
              {"-------"}
            </Descriptions.Item>
            <Descriptions.Item
              label="e-Invoice Type"
              style={{
                fontWeight: "bold",
              }}
              span={2}
            >
              {"-------"}
            </Descriptions.Item>
            <Descriptions.Item
              label="e-Invoice Purpose"
              style={{
                fontWeight: "bold",
                textTransform: "capitalize",
              }}
              span={2}
            >
              {"-------"}
            </Descriptions.Item>
            <Descriptions.Item
              label="Supplier’s TIN"
              style={{ fontWeight: "bold" }}
              span={3}
            >
              {"-------"}
            </Descriptions.Item>
            <Descriptions.Item
              label="Buyer’s TIN"
              style={{ textTransform: "capitalize", fontWeight: "bold" }}
              span={3}
            >
              {"-------"}
            </Descriptions.Item>
            <Descriptions.Item
              label="Supplier’s Registration / 
Identification Number / 
Passport Number"
              style={{
                fontWeight: "bold",
              }}
              span={3}
            >
              {"-------"}
            </Descriptions.Item>

            <Descriptions.Item
              label="Buyer’s Registration / 
Identification Number / 
Passport Number"
              style={{
                fontWeight: "bold",
              }}
              span={3}
            >
              {"-------"}
            </Descriptions.Item>
            <Descriptions.Item
              label="Supplier’s SST Registration Number"
              style={{
                fontWeight: "bold",
              }}
              span={3}
            >
              {"-------"}
            </Descriptions.Item>
            <Descriptions.Item
              label="Buyer’s SST Registration Number"
              style={{ textTransform: "capitalize", fontWeight: "bold" }}
              span={3}
            >
              {"-------"}
            </Descriptions.Item>
            <Descriptions.Item
              label="Supplier’s Tourism Tax 
Registration Number"
              style={{
                fontWeight: "bold",
              }}
              span={3}
            >
              {"-------"}
            </Descriptions.Item>

            <Descriptions.Item
              label="Supplier’s Name"
              style={{
                fontWeight: "bold",
              }}
              span={2}
            >
              {"-------"}
            </Descriptions.Item>
            <Descriptions.Item
              label="e-Invoice Code"
              style={{
                fontWeight: "bold",
              }}
              span={2}
            >
              {"-------"}
            </Descriptions.Item>
            <Descriptions.Item
              label="IRBM Unique Identifier
Number"
              style={{
                fontWeight: "bold",
              }}
              span={2}
            >
              {"-------"}
            </Descriptions.Item>
            <Descriptions.Item
              label="Original e-Invoice"
              style={{
                fontWeight: "bold",
              }}
              span={2}
            >
              {"-------"}
            </Descriptions.Item>
          </Descriptions>
        </Col>
        <Col lg={10} md={12} sm={24}>
          <Descriptions style={{ marginBottom: 32 }}>
            <Descriptions.Item
              label="Buyer’s Name"
              style={{
                fontWeight: "bold",
              }}
              span={3}
            >
              {"-------"}
            </Descriptions.Item>

            <Descriptions.Item
              label="Supplier’s Address"
              style={{
                fontWeight: "bold",
                textTransform: "capitalize",
              }}
              span={3}
            >
              {"-------"}
            </Descriptions.Item>

            <Descriptions.Item
              label="Buyer’s Address"
              style={{
                fontWeight: "bold",
              }}
              span={3}
            >
              {"-------"}
            </Descriptions.Item>
            <Descriptions.Item
              label="Supplier’s E-mail"
              style={{
                fontWeight: "bold",
              }}
              span={3}
            >
              {"-------"}
            </Descriptions.Item>
            <Descriptions.Item
              label="Buyer’s E-mai"
              style={{
                fontWeight: "bold",
              }}
              span={3}
            >
              {"-------"}
            </Descriptions.Item>
            <Descriptions.Item
              label="Supplier’s Website"
              style={{
                fontWeight: "bold",
                textTransform: "capitalize",
              }}
              span={3}
            >
              {"-------"}
            </Descriptions.Item>
            <Descriptions.Item
              label="Supplier’s Contact Number"
              style={{
                fontWeight: "bold",
                textTransform: "capitalize",
              }}
              span={3}
            >
              {"-------"}
            </Descriptions.Item>
            <Descriptions.Item
              label="e-Invoice Date"
              style={{
                fontWeight: "bold",
                textTransform: "capitalize",
              }}
              span={3}
            >
              {"-------"}
            </Descriptions.Item>
            <Descriptions.Item
              label="Tax Type"
              style={{
                fontWeight: "bold",
                textTransform: "capitalize",
              }}
              span={3}
            >
              {"-------"}
            </Descriptions.Item>
          </Descriptions>
        </Col>
      </Row>
    </ModalForm>
  );
};

export default InvoiceViewComponent;
