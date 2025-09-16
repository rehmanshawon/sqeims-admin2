import { ModalForm } from "@ant-design/pro-components";
import { Button, Col, ConfigProvider, Row } from "antd";
import enUS from "antd/lib/locale/en_US";
import { FC, useState } from "react";
import styles from "../departments.less";
interface ModalProps {
  updatedDepartment: any;
  departmentData: any;
  show: boolean;
  done: boolean;
  close: any;
  isEdited: boolean;
  onDone: () => void;
  onSubmit: (values: any) => Promise<void>;
}

const ConfirmDepartmentCreation: FC<ModalProps> = (props) => {
  const {
    updatedDepartment,
    departmentData,
    show,
    close,
    children,
    done,
    isEdited,
    onDone,
  } = props;

  const [loading, setLoading] = useState<boolean>(true);

  const handleSubmit = () => {
    console.log("departmentData", { departmentData });
    updatedDepartment(departmentData);
    setLoading(false);
  };

  const handleDiscard = () => {
    close();
  };

  const getModalContent = () => {
    return (
      <ConfigProvider locale={enUS}>
        <div className={styles.confirmDepartmentText}>
          {isEdited ? <p>Update Entity</p> : <p>Add Entity</p>}
        </div>
        <div className={styles.confirmDepartmentDiv}>
          {isEdited ? (
            <p>
              <p style={{ marginBottom: "0px" }}>
                The modifications you make will only affect newly received{" "}
              </p>
              <p>
                invoices going forward and will not impact previous invoices.{" "}
              </p>
              <p>Are you certain you want to proceed with these changes?</p>
            </p>
          ) : (
            <p>Do you want to add this entity?</p>
          )}
        </div>
        <Row gutter={24} className={styles.departmentRow}>
          <Col span={12} style={{ textAlign: "end" }}>
            <Button className={styles.button} onClick={handleDiscard}>
              Discard
            </Button>{" "}
          </Col>
          <Col span={12}>
            <Button type="primary" onClick={handleSubmit}>
              Yes, {isEdited ? "update" : "add"}
            </Button>{" "}
          </Col>
        </Row>
      </ConfigProvider>
    );
  };

  return (
    <ModalForm
      open={show}
      title={
        <div style={{ textAlign: "center" }}>
          <img src="/icons/bold.svg" alt=""></img>
        </div>
      }
      width={500}
      onFinish={async () => {
        onDone();
      }}
      trigger={<>{children}</>}
      submitter={{
        resetButtonProps: {
          style: {
            display: "none",
          },
        },
        submitButtonProps: {
          style: {
            display: "none",
          },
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

export default ConfirmDepartmentCreation;
