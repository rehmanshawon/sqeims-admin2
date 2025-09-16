import {
  ProForm,
  ProFormInstance,
  ProFormTextArea,
} from "@ant-design/pro-components";
import { Button, Col, Divider, Row, Tabs } from "antd";
import { FC, useRef, useState } from "react";
import styles from "../departments.less";
import { Input } from 'antd';

const { TextArea } = Input;


interface ModalProps {
  record?: any;
  isEdited?: boolean;
  updateDepartment: (values: any) => Promise<boolean | void>;
  userRole: string; 
}

const FieldMapping: FC<ModalProps> = (props) => {
  const { record, isEdited, updateDepartment,userRole } = props;
  const formRef = useRef<ProFormInstance>();
  const [showCreateConfirm, setShowCreateConfirm] = useState<boolean>(false);
  const [deparmentData, setDeparmentData] = useState<any>({});

  const onFinishFailed = (errorInfo: any) => {
    console.log("Failed:", errorInfo);
  };

  const onFinish = async (values: any) => {
    setDeparmentData(values);
    setShowCreateConfirm(true);
  };
  const isAdmin = userRole === 'ADMIN';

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
          searchConfig: {
            resetText: "Reset",
            submitText: "Submit",
          },
          resetButtonProps: {
            style: {
              display: "none",
            },
          },
          submitButtonProps: {},
          render: (props: any) => {
            return [
              <Button
                type="default"
                
                key="rest"
                onClick={() => history.push("/admin-panel/entities")}
                tabIndex={-1}
                style={{ margin: '10px' }}
              >
                Cancel
              </Button>,
              <Button
                type="primary"
                key="submit"
                onClick={() => {
                  props.form?.submit?.();
                }}
                style={{ margin: '10px' }}
              >
                {isEdited ? "Update" : "Create"}
              </Button>,
            ];
          },
        }}
      >
         <Divider orientation="left" orientationMargin={-7}>
         Dynamic Field Mapping
        </Divider>
        
        <Tabs defaultActiveKey="1">
      {/* Field Mapping Tab */}
      isAdmin &&(
      <Tabs.TabPane key="1" >
        
        <Row gutter={24}>
          <Col lg={24} md={24} sm={24}>
            <TextArea
              rows={4}  // Set the number of rows
              name="dynamicFieldMapping"
              style={{
                width: '100%',  // Ensure the TextArea takes up the full width
                height: '200px',  // Set the height of the TextArea
                minHeight: '200px',  // Ensure it doesn't shrink below 200px        
              }}
              placeholder="Dynamic Field Mapping"
            />
          </Col>
        </Row>
      </Tabs.TabPane>
      )
    </Tabs>
      </ProForm>

      {showCreateConfirm && (
        <></>
      )}
    </>
  );
};

export default FieldMapping;
