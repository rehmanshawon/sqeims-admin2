import {
  ProForm,
  ProFormCheckbox,
  ProFormInstance,
} from "@ant-design/pro-components";
import { Button, Divider, Row } from "antd";
import { FC, useEffect, useRef, useState } from "react";
import styles from "../departments.less";
import ConfirmDepartmentCreation from "./ConfirmDepartmentCreation";

interface ModalProps {
  record?: any;
  isEdited?: boolean;
  updateDepartment: (values: any) => Promise<boolean | void>;
}
const DepartmentSettingTab: FC<ModalProps> = (props) => {
  const { record, isEdited, updateDepartment } = props;
  let formRef = useRef<ProFormInstance>();
  const [showCreateConfirm, setShowCreateConfirm] = useState<boolean>(false);
  const [done, setDone] = useState<boolean>(false);
  const [deparmentData, setDepartmentData] = useState<any>({});

  useEffect(() => {
    if (record) {
      console.log("department data", record);
      formRef?.current?.setFieldsValue({
        dailyEmailNotification:
          record?.settings?.dailyEmailNotification === "true",
        weeklyEmailNotification:
          record?.settings?.weeklyEmailNotification === "true",
        monthlyEmailNotification:
          record?.settings?.monthlyEmailNotification === "true",
        manualUploadInvoice: record?.providerSettings?.manual_upload === "true",
        sftpStatus: record?.providerSettings?.loadedProvider === "sftp",
        clientSftpStatus: record?.providerSettings?.client_sftp === "true",
        azureBlobStatus: record?.providerSettings?.loadedProvider === "azure",
        failedEmailNotification:
          record?.settings?.failedEmailNotification === "true",
      });
    }
  }, [record]);

  const onFinishFailed = (errorInfo: any) => {
    console.log("Failed:", errorInfo);
  };

  const onFinish = async (values: any) => {
    console.log("values up onfinish", values);

    values.settings = {
      dailyEmailNotification: values.dailyEmailNotification,
      weeklyEmailNotification: values.weeklyEmailNotification,
      monthlyEmailNotification: values.monthlyEmailNotification,
      manualUploadInvoice: values.manualUploadInvoice,
      sftpStatus: values.sftpStatus,
      azureBlobStatus: values.azureBlobStatus,
      clientSftpStatus: values.clientSftpStatus,
      failedEmailNotification: values.failedEmailNotification,
    };

    delete values.dailyEmailNotification;
    delete values.weeklyEmailNotification;
    delete values.monthlyEmailNotification;
    delete values.manualUploadInvoice;
    delete values.sftpStatus;
    delete values.clientSftpStatus;
    delete values.azureBlobStatus;
    delete values.failedEmailNotification;

    console.log(values);

    setDepartmentData(values);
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

  return (
    <>
      <ProForm
        formRef={formRef}
        className={styles.departmentCommonProForm}
        name="basic"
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
        <Divider orientation="left" orientationMargin={-7}>
          Application Modules/Features/Functions
        </Divider>
        <Row gutter={24}>
          <ProFormCheckbox
            id="manualUploadInvoice"
            name="manualUploadInvoice"
            disabled={isEdited}
          >
            Manual upload invoice
          </ProFormCheckbox>
        </Row>

        <Row gutter={24}>
          <ProFormCheckbox
            id="sftpStatus"
            name="sftpStatus"
            disabled={isEdited}
          >
            SFTP Status
          </ProFormCheckbox>
        </Row>
        <Row gutter={24}>
          <ProFormCheckbox
            id="azureBlobStatus"
            name="azureBlobStatus"
            disabled={isEdited}
          >
            Azure Blob Status
          </ProFormCheckbox>
        </Row>
        <Row gutter={24}>
          <ProFormCheckbox
            id="clientSftpStatus"
            name="clientSftpStatus"
            disabled={isEdited}
          >
            Client SFTP Status
          </ProFormCheckbox>
        </Row>
        <Divider orientation="left" orientationMargin={-7}>
          Notifications
        </Divider>
        <Row gutter={24}>
          <ProFormCheckbox
            id="dailyEmailNotification"
            name="dailyEmailNotification"
          >
            Daily Invoice Status Notification (5PM)
          </ProFormCheckbox>
        </Row>

        <Row gutter={24}>
          <ProFormCheckbox
            id="weeklyEmailNotification"
            name="weeklyEmailNotification"
          >
            Weekly Invoice Status Notification (Sunday 12:00 AM)
          </ProFormCheckbox>
        </Row>

        <Row gutter={24}>
          <ProFormCheckbox
            id="monthlyEmailNotification"
            name="monthlyEmailNotification"
          >
            Monthly Invoice Status Notification (Last date of month)
          </ProFormCheckbox>
        </Row>

        <Row gutter={24}>
          <ProFormCheckbox
            id="failedEmailNotification"
            name="failedEmailNotification"
          >
            Failed Invoice Notification
          </ProFormCheckbox>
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

export default DepartmentSettingTab;
