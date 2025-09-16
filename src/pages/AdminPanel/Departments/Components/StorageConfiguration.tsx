import {
  ProForm,
  ProFormInstance,
  ProFormTextArea,
} from "@ant-design/pro-components";
import { Button, Col, Divider, Row } from "antd";
import { FC, useEffect, useRef, useState } from "react";
import styles from "../departments.less";
import ConfirmDepartmentCreation from "./ConfirmDepartmentCreation";

interface ModalProps {
  record?: any;
  isEdited?: boolean;
  updateDepartment: (values: any) => Promise<boolean | void>;
}

const StorageConfiguration: FC<ModalProps> = (props) => {
  const { record, isEdited, updateDepartment } = props;
  let formRef = useRef<ProFormInstance>();
  const [showCreateConfirm, setShowCreateConfirm] = useState<boolean>(false);
  const [done, setDone] = useState<boolean>(false);
  const [deparmentData, setDeparmentData] = useState<any>({});
  const [storageProvider, setStorageProvider] = useState<any>("");

  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(false);
    if (record) {
      console.log("Updating form with record:", record);
      setStorageProvider(record.providerSettings?.loadedProvider);
      setTimeout(() => {
        formRef?.current?.setFieldsValue({
          inbound: record?.inbound,
          outbound: record?.outbound,
          processing: record?.processing,
          logs: record?.logs,
          backup: record?.backup,
          archive: record?.archive,
          outboundJson: record?.outboundJson,
          outboundPdf: record?.outboundPdf,
          clientOutbound: record?.clientOutbound,
          clientOutboundPdf: record?.clientOutboundPdf,
          clientOutboundJson: record?.clientOutboundJson,
          originalPayloadMapper:
            typeof record?.originalPayloadMapper === "object" &&
            record?.originalPayloadMapper !== null
              ? JSON.stringify(record?.originalPayloadMapper)
              : record?.originalPayloadMapper,
        });
      }, 0);
    }
  }, [record]);

  const onFinishFailed = (errorInfo: any) => {
    console.log("Failed:", errorInfo);
  };

  const onFinish = async (values: any) => {
    setDeparmentData(values);
    setShowCreateConfirm(true);
  };

  const handleDone = async () => {
    setDone(false);
    setShowCreateConfirm(false);
    updateDepartment(record);
    if (await updateDepartment(record)) {
      // setFileList([]);
    }
  };

  const handleUpdate = async (values: any) => {
    if (await updateDepartment(values)) {
      // setFileList([]);
      setShowCreateConfirm(true);
    }
  };
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  //console.log("storageProvider", record);
  return (
    <>
      <ProForm
        formRef={formRef}
        className={styles.departmentCommonProForm}
        //name="basic"
        name="departmentForm" // Ensure unique form name
        layout="vertical"
        initialValues={{}}
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        submitter={{
          // configure button text
          searchConfig: {
            resetText: "Reset",
            submitText: "submit",
          },
          // Configure the properties of the button
          resetButtonProps: {
            style: {
              // hide reset button
              display: "none",
            },
          },
          submitButtonProps: {},

          // fully customize the entire region
          render: (props: any) => {
            return [
              <Button
                type="default"
                key="rest"
                onClick={() => history.push("/admin-panel/entities")}
                tabIndex={-1}
              >
                Cancel
              </Button>,
              <Button
                type="primary"
                key="submit"
                onClick={() => {
                  props.form?.submit?.();
                }}
              >
                {isEdited ? "Update" : "Create"}
              </Button>,
            ];
          },
        }}
      >
        <Row gutter={24}>
          <Divider orientation="left" orientationMargin={0}>
            Storage Paths{" "}
            {storageProvider ? [`${storageProvider.toUpperCase()}`] : ""}
          </Divider>
          <Col lg={8} md={12} sm={24}>
            <ProFormTextArea
              width="md"
              //name="inbound"
              name="inbound" // Unique name for each ProFormTextArea
              label="Inbound Path"
              rules={[
                {
                  required: false,
                  message: "Please enter a Inbound Path",
                },
              ]}
              fieldProps={{
                size: "large",
                maxLength: 100,
              }}
              placeholder="Inbound Path"
            />
          </Col>
          <Col lg={8} md={12} sm={24}>
            <ProFormTextArea
              width="md"
              //name="outbound"
              name="outbound" // Unique name
              label="Outbound Path"
              rules={[
                {
                  required: false,
                  message: "Please enter a Outbound Path",
                },
              ]}
              placeholder="Outbound Path"
            />
          </Col>
          <Col lg={8} md={12} sm={24}>
            <ProFormTextArea
              width="md"
              //name="processing"
              name="processing" // Unique name
              label="Processing Path"
              rules={[
                {
                  required: false,
                  message: "Please enter a Processing Path",
                },
              ]}
              placeholder="Processing Path"
            />
          </Col>
          <Col lg={8} md={12} sm={24}>
            <ProFormTextArea
              width="md"
              //name="logs"
              name="logs" // Unique name
              label="Logs Path"
              rules={[
                {
                  required: false,
                  message: "Please enter a Logs Path",
                },
              ]}
              placeholder="Logs Path"
            />
          </Col>
          <Col lg={8} md={12} sm={24}>
            <ProFormTextArea
              width="md"
              //name="backup"
              name="backup" // Unique name
              label="Backup Path"
              rules={[
                {
                  required: false,
                  message: "Please enter a Backup Path",
                },
              ]}
              placeholder="Backup Path"
            />
          </Col>
          <Col lg={8} md={12} sm={24}>
            <ProFormTextArea
              width="md"
              //name="archive"
              name="archive" // Unique name
              label="Archive Path"
              rules={[
                {
                  required: false,
                  message: "Please enter a Archive Path",
                },
              ]}
              placeholder="Archive Path"
            />
          </Col>
          <Col lg={8} md={12} sm={24}>
            <ProFormTextArea
              width="md"
              //name="outboundJson"
              name="outboundJson" // Unique name
              label="Outbound Json Path"
              rules={[
                {
                  required: false,
                  message: "Please enter a Outbound Json Path",
                },
              ]}
              placeholder="Outbound Json Path"
            />
          </Col>
          <Col lg={8} md={12} sm={24}>
            <ProFormTextArea
              width="md"
              //name="outboundPdf"
              name="outboundPdf" // Unique name
              label="Outbound PDF Path"
              rules={[
                {
                  required: false,
                  message: "Please enter a Outbound PDF Path",
                },
              ]}
              placeholder="Outbound PDF Path"
            />
          </Col>
          {record?.settings?.clientSftpStatus === "true" ? (
            <>
              <Divider orientation="left" orientationMargin={0}>
                Client SFTP Paths{" "}
              </Divider>
              <Col lg={8} md={12} sm={24}>
                <ProFormTextArea
                  width="md"
                  // name="clientOutbound"
                  name="clientOutbound" // Unique name
                  label="Client Outbound Path"
                  rules={[
                    {
                      required: false,
                      message: "Please enter an Client Outbound Path",
                    },
                  ]}
                  placeholder="Client Outbound Path"
                />
              </Col>
              <Col lg={8} md={12} sm={24}>
                <ProFormTextArea
                  width="md"
                  //name="clientOutboundPdf"
                  name="clientOutboundPdf" // Unique name
                  label="Client Outbound PDF Path"
                  rules={[
                    {
                      required: false,
                      message: "Please enter a Client Outbound PDF Path",
                    },
                  ]}
                  placeholder="Client Outbound PDF Path"
                />
              </Col>
              <Col lg={8} md={12} sm={24}>
                <ProFormTextArea
                  width="md"
                  //name="clientOutboundJson"
                  name="clientOutboundJson" // Unique name
                  label="Client Outbound JSON Path"
                  rules={[
                    {
                      required: false,
                      message: "Please enter a Client Outbound JSON Path",
                    },
                  ]}
                  placeholder="Client JSON Path"
                />
              </Col>
            </>
          ) : null}
        </Row>
      </ProForm>

      {showCreateConfirm && (
        <ConfirmDepartmentCreation
          updatedDepartment={updateDepartment}
          departmentData={deparmentData}
          show={showCreateConfirm}
          close={() => setShowCreateConfirm(false)}
          done={done}
          isEdited={isEdited ?? false}
          onDone={handleDone}
          onSubmit={onFinish}
        />
      )}
    </>
  );
};

export default StorageConfiguration;
