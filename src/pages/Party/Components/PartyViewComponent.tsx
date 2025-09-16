import { FC, useRef, useState } from "react";

import { ActionType, ModalForm } from "@ant-design/pro-components";
import { Col, ConfigProvider, Descriptions, Row } from "antd";
import enUS from "antd/lib/locale/en_US";
import { getPartyDetailByIdApi } from "../services";

interface ModalProps {
  // loading: boolean;
  record: any;
  show: boolean;
  done: boolean;
  close: any;
  onSubmit: (value: any) => void;
  onDone: () => void;
}

const PartyViewComponent: FC<ModalProps> = (props) => {
  const {
    record,
    show,
    close,
    children,
    done,
    onDone,
    // userManagement = { selectedUserForUpdate }
  } = props;

  const [loading, setLoading] = useState<boolean>(true);
  const [buttonShow, setButtonShow] = useState<boolean>(true);
  const [partyDetails, setPartyDetails] = useState<any>({});
  const actionRef = useRef<ActionType>();

  const waitTime = (time: number) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(true);
        actionRef?.current?.reload();
      }, time);
    });
  };

  const getModalContent = () => {
    return (
      <ConfigProvider locale={enUS}>
        <Row gutter={24}>
          <Col>
            <Descriptions style={{ marginBottom: 32 }}>
              <Descriptions.Item
                label="Party ID"
                style={{
                  // fontWeight: "bold",
                  textTransform: "capitalize",
                }}
                // span={1}
              >
                {partyDetails?.uuid || "-"}
              </Descriptions.Item>
              <Descriptions.Item
                label="Party TIN"
                style={{
                  // fontWeight: "bold",
                  textTransform: "capitalize",
                }}
                // span={2}
              >
                {partyDetails?.partyTIN || "-"}
              </Descriptions.Item>
              <Descriptions.Item
                label="Party Name"
                style={{
                  // fontWeight: "bold",
                  textTransform: "capitalize",
                }}
                // span={1}
                contentStyle={{ textTransform: "capitalize" }}
              >
                {partyDetails?.partyName || "-"}
              </Descriptions.Item>

              <Descriptions.Item
                label="Category"
                style={{
                  // fontWeight: "bold",
                  textTransform: "capitalize",
                }}
                // span={1}
              >
                {partyDetails?.partyCategory || "-"}
              </Descriptions.Item>
              <Descriptions.Item
                label="Type"
                style={{
                  // fontWeight: "bold",
                  textTransform: "capitalize",
                }}
                // span={2}
              >
                {partyDetails?.partyIdentificationType || "-"}
              </Descriptions.Item>
              {partyDetails?.partyIdentificationType == "business" ? (
                <Descriptions.Item
                  label="Registration No"
                  style={{
                    // fontWeight: "bold",
                    textTransform: "capitalize",
                  }}
                  // span={2}
                >
                  {partyDetails?.partyRegistrationNo || "-"}
                </Descriptions.Item>
              ) : null}

              {partyDetails?.partyIdentificationType == "malay_individual" ? (
                <Descriptions.Item
                  label="MykadIdNo"
                  style={{
                    // fontWeight: "bold",
                    textTransform: "capitalize",
                  }}
                  // span={2}
                >
                  {partyDetails?.partyMykadIdNo || "-"}
                </Descriptions.Item>
              ) : null}

              {partyDetails?.partyIdentificationType ==
              "non_malay_individual" ? (
                <Descriptions.Item
                  label="Passport Number"
                  style={{
                    // fontWeight: "bold",
                    textTransform: "capitalize",
                  }}
                  // span={2}
                >
                  {partyDetails?.partyPassportNumber || "-"}
                </Descriptions.Item>
              ) : null}

              <Descriptions.Item
                label="E-mail"
                style={
                  {
                    // fontWeight: "bold",
                    // textTransform: "capitalize",
                  }
                }
                span={1}
              >
                {partyDetails?.partyEmail || "-"}
              </Descriptions.Item>

              <Descriptions.Item
                label="SST Registration Number"
                style={{
                  // fontWeight: "bold",
                  textTransform: "capitalize",
                }}
                // span={2}
              >
                {partyDetails?.partySstRegistrationNumber || "-"}
              </Descriptions.Item>

              <Descriptions.Item
                label="Tourism Tax Registration Number"
                style={{
                  // fontWeight: "bold",
                  textTransform: "capitalize",
                }}
                // span={2}
              >
                {partyDetails?.partyTourismTaxRegistrationNumber || "-"}
              </Descriptions.Item>

              <Descriptions.Item
                label="Address"
                style={{
                  // fontWeight: "bold",
                  textTransform: "capitalize",
                }}
                span={1}
              >
                {partyDetails?.partyAddress || "-"}
              </Descriptions.Item>

              <Descriptions.Item
                label="Website"
                style={
                  {
                    // fontWeight: "bold",
                    // textTransform: "capitalize",
                  }
                }
              >
                {partyDetails?.partyWebsite || "-"}
              </Descriptions.Item>
              <Descriptions.Item
                label="Contact Number"
                style={{
                  // fontWeight: "bold",
                  textTransform: "capitalize",
                }}
              >
                {partyDetails?.partyContactNumber || "-"}
              </Descriptions.Item>

              <Descriptions.Item
                label="Bank Account Number"
                style={{
                  // fontWeight: "bold",
                  textTransform: "capitalize",
                }}
              >
                {partyDetails?.partyBankAccountNumber || "-"}
              </Descriptions.Item>
            </Descriptions>
          </Col>
        </Row>
      </ConfigProvider>
    );
  };

  return (
    <ModalForm
      open={show}
      title="View Party Details"
      width={1200}
      onFinish={async () => {
        onDone();
      }}
      initialValues={partyDetails}
      trigger={<>{children}</>}
      request={async () => {
        return await getPartyDetailByIdApi(record?.uuid).then((res: any) => {
          setPartyDetails(res);
          setLoading(false);
          return res;
        });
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
      modalProps={{
        onCancel: () => {
          close();
        },
        confirmLoading: loading,
        destroyOnClose: true,
        bodyStyle: done ? { padding: "72px 0" } : {},
      }}
    >
      {getModalContent()}
    </ModalForm>
  );
};

export default PartyViewComponent;
