import { getPermissionListApi } from "@/pages/Permission/services";
import {
  PageContainer,
  ProForm,
  ProFormInstance,
  ProFormSelect,
  ProFormText,
} from "@ant-design/pro-components";
import { history, useParams } from "@umijs/max";
import { Button, Card, Col, message, Row, Select, Transfer } from "antd";
import type { TransferDirection } from "antd/es/transfer";
import React, { useEffect, useRef, useState } from "react";
import { RolesDataType } from "../data";
import {
  getRolesListApi,
  getRolesListIdApi,
  updateRolesApi,
} from "../services";

interface RecordType {
  key: string;
  title: string;
  description: string;
  chosen: boolean;
}

const EditRoleByPermission: React.FC = () => {
  const [mockData, setMockData] = useState<RecordType[]>([]);
  const [targetKey, setTargetKey] = useState<string[]>([]);
  const [roleField, setRoleField] = useState<number>();
  const [roleDataById, setRoleDataById] = useState<RolesDataType | null>(null);
  const [allRoles, setAllRoleList] = useState<RolesDataType[]>([]);

  const { Option } = Select;
  let formRef = useRef<ProFormInstance>();

  const { id } = useParams();

  useEffect(() => {
    getPermissionListApi().then((res) => {
      res.data.map((res: any) => {
        res["key"] = `${res.id}`;
      });
      setMockData(res?.data);
    });

    const tempTargetKeys: string[] = [];
    getRolesListIdApi(id).then((res) => {
      res?.permissions.map((res: { [x: string]: string; id: any }) => {
        res["key"] = `${res.id}`;
      });

      res?.permissions.map((res: { key: any }) =>
        tempTargetKeys.push(res?.key)
      );
      setTargetKey(tempTargetKeys);
      setRoleDataById(res);
      setRoleField(res?.parentId);
      formRef.current?.setFieldsValue({
        id: res?.id,
        title: res?.title,
        roleStatus: res?.roleStatus,
        parent: res?.parent?.id,
      });
    });

    getRolesListApi().then((res) => {
      setAllRoleList(res.data);
    });
  }, []);

  const filterOption = (inputValue: string, option: RecordType) =>
    option.description.indexOf(inputValue) > -1;

  const handleChange = (newTargetKeys: string[]) => {
    setTargetKey(newTargetKeys);
  };

  const handleSearch = (dir: TransferDirection, value: string) => {
    console.log("search:", dir, value);
  };

  const handleSubmit = async (values: any) => {
    const finalPermissions: number[] = [];
    targetKey.map((res) => {
      finalPermissions.push(parseInt(res));
    });

    const finalValues = {
      ...values,
      parentId:values?.parent?.value,
      permissions: finalPermissions,
    };

    if (formRef?.current?.getFieldValue("submit_type") === "draft") {
      updateRolesApi(finalValues, id)
        .then((res) => {
          message.success("Role is successfully updated");
        })
        .catch((error) => {
          if (typeof error?.message !== "string" && error?.message?.length) {
            error?.message.map((each: any) => message.error(each));
          } else message.error(error?.message);
        });
    } else {
      const urlParams = new URL(window.location.href).searchParams;
      history.push(urlParams.get("redirect") || "/administrator/user/role/list");
    }
  };

  const handleOk = (submit_type: string) => {
    formRef?.current?.setFieldsValue({ submit_type });
    if (!formRef?.current) {
      return;
    }
    formRef?.current?.submit();
  };

  return (
    <PageContainer title="Edit Role By Permission">
      <Card style={{ width: "100%" }} bordered={false}>
        <ProForm
          formRef={formRef}
          style={{ margin: "auto", marginTop: 8 }}
          name="basic"
          layout="vertical"
          initialValues={{ public: "1" }}
          onFinish={handleSubmit}
          submitter={{
            searchConfig: {
              resetText: "Reset",
              submitText: "Save",
            },
            resetButtonProps: {
              style: {
                display: roleDataById && roleDataById?.id ? "none" : "block",
              },
              tabIndex: -1,
            },
            submitButtonProps: {},
            render: (props, doms) => {
              if (roleDataById && roleDataById?.id) {
                return [
                  <Button
                    size="middle"
                    onClick={() => handleOk("back")}
                    key="reset"
                    tabIndex={-1}
                  >
                    Back
                  </Button>,
                  <Button
                    type="primary"
                    size="middle"
                    onClick={() => handleOk("draft")}
                    key="edit"
                  >
                    Save
                  </Button>,
                ];
              }
            },
          }}
        >
          {/* <Card bordered={false}> */}
          <Row>
            <Col lg={12} md={12} sm={24}>
              <ProFormText
                width="md"
                label="Role Title"
                name="title"
                // fieldProps={{ onChange: handleSub }}
                required
                rules={[
                  {
                    required: true,
                    message: "Please enter role title",
                  },
                ]}
                placeholder="Please enter role title"
              />
            </Col>
            <Col lg={12} md={12} sm={24}>
              <ProFormSelect
                width="md"
                label="Role Status"
                name="roleStatus"
                rules={[
                  {
                    required: true,
                    message: "Please enter a client status",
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
                placeholder="Please enter a client status"
              />
            </Col>
            <Col lg={12} md={12} sm={24}>
              <ProFormSelect.SearchSelect
                  name="parent"
                  label="Superior Role"
                  width="md"
                  mode="single"
                  showSearch
                  debounceTime={1000}
                  fieldProps={{
                    onChange: (value: any, data) => {
                      setRoleField(value.value);
                      },
                    }}
                    
                  request={async ({ keyWords }) => {
                    return await getRolesListApi().then(
                        (res: {
                              data: {
                                id: any;
                                title: string;
                              }[];
                            }) => {
                              let roles: any[] = res.data;
                              return roles.map((items: { id: any; title: string }) => ({
                                label: items?.title.replace(/_/g, " "),
                                value: items?.id,
                                key: items?.id,
                          }));
                        }
                      );
                    }}
                  placeholder="Please choose role"
                  rules={[{ required: true, message: "Please select role" }]}
                />
              </Col>
            </Row>
            <Row>
              <Col
                lg={24}
                md={12}
                sm={24}
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Transfer
                  dataSource={mockData}
                  showSearch
                  listStyle={{
                    width: "auto",
                    height: 600,
                  }}
                  targetKeys={targetKey}
                  onChange={handleChange}
                  onSearch={handleSearch}
                  render={(item) => item.title}
                />
            </Col>
          </Row>
          {/* {roleDataById?.title} */}
          {/* </Card> */}
        </ProForm>
      </Card>
    </PageContainer>
  );
};

export default EditRoleByPermission;