import {
  ProForm,
  ProFormInstance,
  ProFormSelect,
  ProFormText,
} from "@ant-design/pro-components";
import { Button, Card, Col, Row } from "antd";
import { FC, useEffect, useRef } from "react";
import { history } from "@umijs/max";

interface ModelProps {
  record?: any;
  isEdited?: boolean;
  updatePermission: (values: any) => Promise<boolean | void>;
}

const PermissionCommonComponent: FC<ModelProps> = (props) => {
  const { record, isEdited, updatePermission } = props;
  const formRef = useRef<ProFormInstance>();

  useEffect(() => {
    if (record) {
      formRef?.current?.setFieldsValue({
        title: record?.title,
        resource: record?.resource,
        action: record?.action,
        possession: record?.possession,
        attributes: record?.attributes,
        permissionStatus: record?.permissionStatus,
      });
    }
  }, [record]);

  const onFinishFailed = (errorInfo: any) => {
    console.log("Failed:", errorInfo);
  };

  const onFinish = async (values: any) => {
    updatePermission(values);
  };

  const handleBack = (submit_type: any) => {
    formRef?.current?.setFieldsValue({ submit_type });
    if (!formRef?.current) {
      return;
    }
    const urlParams = new URL(window.location.href).searchParams;
    history.push(urlParams.get("redirect") || "/administrator/user/permission/list");
  };

  return (
    <Card style={{ width: "100%" }} bordered={false}>
      <ProForm
        formRef={formRef}
        style={{ margin: "auto", marginTop: 8 }}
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
          render: (props, doms) => {
            return [
              <Button
                type="default"
                key="rest"
                onClick={() => handleBack('back')}
                tabIndex={-1}
              >
                Back
              </Button>,
              <Button
                type="default"
                key="rest"
                onClick={() => props.form?.resetFields()}
                tabIndex={-1}
              >
                Reset
              </Button>,
              <Button
                type="primary"
                key="submit"
                onClick={() => props.form?.submit?.()}
              >
                Submit
              </Button>,
            ];
          },
        }}
      >
        <Row gutter={24}>
          <Col lg={8} md={12} sm={24}>
            <ProFormText
              width="md"
              name="title"
              label="Permission Title"
              rules={[
                {
                  required: true,
                  message: "Please enter a permission title",
                  //   validator: checkName,
                },
              ]}
              fieldProps={{ maxLength: 70 }}
              placeholder="Please enter a permission title"
            />
          </Col>
          <Col lg={8} md={12} sm={24}>
            <ProFormSelect
              width="md"
              label="Resource"
              name="resource"
              rules={[
                {
                  required: true,
                  message: "Please select a resource",
                },
              ]}
              options={[
                {
                  label: "Auth",
                  value: "auth",
                },
                {
                  label: "Core",
                  value: "core",
                },
                {
                  label: "Client",
                  value: "client",
                },
                {
                  label: "Currentcy",
                  value: "currentcy",
                },
                {
                  label: "Department",
                  value: "department",
                },
                {
                  label: "Designation",
                  value: "designation",
                },
                {
                  label: "Employee",
                  value: "employee",
                },
                {
                  label: "Employee Onboard",
                  value: "employee_onboard",
                },
                {
                  label: "Employee Offboard",
                  value: "employee_offboard",
                },
                {
                  label: "Invoice",
                  value: "invoice",
                },
                {
                  label: "Permission",
                  value: "permission",
                },
                {
                  label: "Profile",
                  value: "profile",
                },
                {
                  label: "Role",
                  value: "role",
                },
                {
                  label: "Setting",
                  value: "setting",
                },
                {
                  label: "Timesheet",
                  value: "timesheet",
                },
                {
                  label: "User",
                  value: "user",
                },
                {
                  label: "Workflow",
                  value: "workflow",
                },
                {
                  label: "Workflow Policy",
                  value: "workflowPolicy",
                },
                {
                  label: "Work Order",
                  value: "workorder",
                },
                {
                  label: "Asset Type",
                  value: "asset_type",
                },
                {
                  label: "Asset Acquisition",
                  value: "asset_acquisition",
                },
                {
                  label: "Asset Allocation",
                  value: "asset_allocation",
                },
                {
                  label: "Asset Deallocation",
                  value: "asset_deallocation",
                },
                {
                  label: "Asset Disposal ",
                  value: "asset_disposal ",
                },
              ]}
              placeholder="Please select a resource"
            />
          </Col>
          <Col lg={8} md={12} sm={24}>
            <ProFormSelect
              width="md"
              label="Action"
              name="action"
              rules={[
                {
                  required: true,
                  message: "Please select an action",
                },
              ]}
              options={[
                {
                  label: "Read",
                  value: "read",
                },
                {
                  label: "Create",
                  value: "create",
                },
                {
                  label: "Update",
                  value: "update",
                },
                {
                  label: "Delete",
                  value: "delete",
                },
              ]}
              placeholder="Please select an action"
            />
          </Col>
          <Col lg={8} md={12} sm={24}>
            <ProFormSelect
              width="md"
              label="Possession"
              name="possession"
              rules={[
                {
                  required: true,
                  message: "Please select a possession",
                },
              ]}
              options={[
                {
                  label: "Any",
                  value: "any",
                },
                {
                  label: "Own",
                  value: "own",
                },
              ]}
              placeholder="Please select a possession"
            />
          </Col>
          <Col lg={8} md={12} sm={24}>
            <ProFormText
              width="md"
              label="Attributes"
              name="attributes"
              rules={[
                {
                  required: true,
                  message: "Please enter attributes",
                  //   validator: checkName,
                },
              ]}
              fieldProps={{ maxLength: 70 }}
              placeholder="Please enter attributes"
            />
          </Col>
          <Col lg={8} md={12} sm={24}>
            <ProFormSelect
              width="md"
              label="Permission Status"
              name="permissionStatus"
              rules={[
                {
                  required: true,
                  message: "Please select a permission status",
                },
              ]}
              options={[
                {
                  label: "Active",
                  value: "active",
                },
                {
                  label: "Inactive",
                  value: "inactive",
                },
              ]}
              placeholder="Please select a permission  status"
            />
          </Col>
        </Row>
      </ProForm>
    </Card>
  );
};

export default PermissionCommonComponent;
