import { ProForm, ProFormInstance } from "@ant-design/pro-components";
import { Button, Card, Col, Divider, Radio, RadioChangeEvent, Row } from "antd";
import { FC, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import template1 from "../../../../../public/template001.png";
import template2 from "../../../../../public/template002.png";
import template3 from "../../../../../public/template003.png";
import styles from "../departments.less";
import ConfirmDepartmentCreation from "./ConfirmDepartmentCreation";
import TemplateCodeEnum from "./enums/TemplateCodeEnum";

interface ModalProps {
  record?: any;
  isEdited?: boolean;
  updateDepartment: (values: any) => Promise<boolean | void>;
}

const { Meta } = Card;

const InvoiceTemplate: FC<ModalProps> = (props) => {
  const { record, isEdited, updateDepartment } = props;
  let formRef = useRef<ProFormInstance>();
  const [showCreateConfirm, setShowCreateConfirm] = useState<boolean>(false);
  const [done, setDone] = useState<boolean>(false);
  const [deparmentData, setDeparmentData] = useState<any>({});
  const [template, setTemplate] = useState("");
  const navigate = useNavigate();
  console.log("records", record);
  useEffect(() => {
    if (record) {
      formRef?.current?.setFieldsValue({
        templateCode: record?.templateCode,
      });
      setTemplate(record?.templateCode);
    }
  }, [record]);

  const onFinishFailed = (errorInfo: any) => {
    console.log("Failed:", errorInfo);
  };

  // const onFinish = async (values: any) => {
  //   setDeparmentData(values);
  //   setShowCreateConfirm(true);
  // };

  const onFinish = async (values: any) => {
    const finalData = {
      ...values,
      templateCode: template,
    };
    setDeparmentData(finalData);
    setShowCreateConfirm(true);
  };

  const handleDone = async () => {
    setDone(false);
    setShowCreateConfirm(false);
    updateDepartment(record);
    // if (await updateDepartment(record)) {
    //   // setFileList([]);
    // }
  };

  // const handleUpdate = async (values: any) => {
  //   if (await updateDepartment(values)) {
  //     // setFileList([]);
  //     setShowCreateConfirm(true);
  //   }
  // };

  const onChange = (e: RadioChangeEvent) => {
    //console.log("radio checked", e.target.value);
    setTemplate(e.target.value);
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
                onClick={() => navigate("/admin-panel/entities")}
                tabIndex={-1}
                style={{ marginTop: 50 }}
              >
                Cancel
              </Button>,
              <Button
                type="primary"
                key="submit"
                onClick={() => {
                  props.form?.submit?.();
                }}
                style={{ marginTop: 50 }}
              >
                {isEdited ? "Update" : "Create"}
              </Button>,
            ];
          },
        }}
      >
        <Radio.Group onChange={onChange} value={template}>
          <Row gutter={24}>
            <Divider orientation="left" orientationMargin={0}>
              Choose a Template for your Invoice{" "}
            </Divider>
            <Col span={8}>
              <Card
                bordered={true}
                hoverable
                style={{ width: 300, padding: 10 }}
                cover={<img alt="example" src={template1} />}
                onClick={() => {
                  setTemplate(TemplateCodeEnum.PLAIN);
                }}
              >
                <Radio value={TemplateCodeEnum.PLAIN}>{TemplateCodeEnum.PLAIN}</Radio>
              </Card>
            </Col>
            <Col span={8}>
              <Card
                bordered={true}
                hoverable
                style={{ width: 300, padding: 10 }}
                cover={<img alt="example" src={template2} />}
                onClick={() => {
                  setTemplate(TemplateCodeEnum.CLASSIC);
                }}
              >
                <Radio value={TemplateCodeEnum.CLASSIC}>{TemplateCodeEnum.CLASSIC}</Radio>
              </Card>
            </Col>
            <Col span={8}>
              <Card
                bordered={true}
                hoverable
                style={{ width: 300, padding: 10 }}
                cover={<img alt="example" src={template3} />}
                onClick={() => {
                  setTemplate(TemplateCodeEnum.BASIC);
                }}
              >
                <Radio value={TemplateCodeEnum.BASIC}>{TemplateCodeEnum.BASIC}</Radio>
              </Card>
            </Col>
          </Row>
        </Radio.Group>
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

export default InvoiceTemplate;
