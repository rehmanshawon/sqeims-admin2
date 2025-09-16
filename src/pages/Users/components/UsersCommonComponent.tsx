import { isAllowed } from "@/access";
import { getDepartmentListApi } from "@/pages/AdminPanel/Departments/services";
import { IPermission } from "@/pages/MyProfile/data";
import { getRolesListApi } from "@/pages/Roles/services";
import { LockOutlined } from "@ant-design/icons";
import {
  ProForm,
  ProFormInstance,
  ProFormSelect,
  ProFormText,
} from "@ant-design/pro-components";
import { history, useModel } from "@umijs/max";
import { Card, Col, Row } from "antd";
import { FC, useEffect, useRef, useState } from "react";

interface ModelProps {
  record?: any;
  isEdited?: boolean;
  updateUsers: (values: any) => Promise<boolean | void>;
}

const UsersCommonComponent: FC<ModelProps> = (props) => {
  const { record, updateUsers, isEdited } = props;
  const [roleField, setRoleField] = useState<number>();
  const [departmentField, setDepartmentField] = useState<any[] | undefined>([]);
  const formRef = useRef<ProFormInstance>();
  const { initialState } = useModel("@@initialState");
  const { currentUser } = initialState || {};
  const [canReadDepartment, setCanReadDepartment] = useState<boolean>(false);
  const [isSupperAdmin, setIsSupperAdmin] = useState<boolean>(false);
  const [supperAdmin, setSupperAdmin] = useState<boolean>(false);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [isSystemAdmin, setIsSystemAdmin] = useState<boolean>(false);
  // const isSystemAdmin = currentUser?.roles?.includes("SYSTEM_ADMIN");
  useEffect(() => {
    const canAccess = isAllowed(
      [{ action: "read", possession: "any", resource: "department" }],
      currentUser?.permissions as unknown as IPermission[]
    );
    setCanReadDepartment(canAccess);
  }, [currentUser?.email]);
  useEffect(() => {
    const systemAdmin = isAllowed(
      [{ action: "read", possession: "any", resource: "sq-system-admin" }],
      currentUser?.permissions as unknown as IPermission[]
    );
    setIsSystemAdmin(systemAdmin);
    const superAdmin = isAllowed(
      [{ action: "read", possession: "any", resource: "user-super-admin" }],
      currentUser?.permissions as unknown as IPermission[]
    );
    setIsSupperAdmin(superAdmin);
    const admin = isAllowed(
      [{ action: "read", possession: "any", resource: "user-admin" }],
      currentUser?.permissions as unknown as IPermission[]
    );
    setIsAdmin(admin);
  }, [currentUser?.permissions]);

  useEffect(() => {
    if (record) {
      formRef?.current?.setFieldsValue({
        firstName: record?.firstName,
        lastName: record?.lastName,
        email: record?.email,
        password: record?.password,
        phone: record?.phone,
        status: record?.status,
        confirmPassword: record?.confirmPassword,
        roles: record?.roles?.map((role: { id: any }) => role.id),
        entity: record?.departments?.map((dept: { id: any }) => dept.id),
      });
      setRoleField(record?.roles[0]?.id);
      setDepartmentField(record?.departments?.map((dept: any) => dept.id));
      if (canReadDepartment) {
        setDepartmentField(record?.departments?.map((dept: any) => dept.id));
      } else {
        setDepartmentField(
          currentUser?.departments.map((dept: any) => dept.id)
        );
      }
    } else {
      // if (!canReadDepartment) {
      //   // setDepartmentField(currentUser?.department.id);
      //   console.log(currentUser,'depart')
      //   setDepartmentField(currentUser?.department.map((dept: { id: any; }) => dept.id));
      // }
    }
  }, [record, canReadDepartment]);

  const onFinishFailed = (errorInfo: any) => { };

  const onFinish = async (values: any) => {
    let rolelist = [];
    rolelist.push(roleField);
    const finalValues = {
      ...values,
      roles: rolelist,
      department: departmentField,
    };
    console.log(finalValues)
    updateUsers(finalValues);
  };

  return (
    <Card bordered={false}>
      <ProForm
        formRef={formRef}
        style={{ margin: "auto", marginTop: 8 }}
        name="basic"
        layout="vertical"
        initialValues={{}}
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        submitter={{
          searchConfig: {
            resetText: "Cancel",
            submitText: <>{isEdited ? "Update" : "Create"}</>,
          },
          resetButtonProps: {
            tabIndex: -1,
            style: {
              borderColor: "#2C7E68",
              borderRadius: "8px",
              borderWidth: "1.5px",
              borderStyle: "solid",
              fontSize: "14px",
              lineHeight: "24px",
              color: "#2C7E68",
              fontWeight: "bold",
            },
          },
          submitButtonProps: {},
          onReset() {
            history.push("/admin-panel/users");
          },
        }}
      >
        <Row gutter={18}>
          <Col lg={12} md={12} sm={24}>
            <ProFormText
              label="First Name"
              name="firstName"
              width="lg"
              fieldProps={{
                size: "large",
                prefix: (
                  <img
                    alt="/user.svg"
                    src="/icons/user.svg"
                    style={{ fontSize: "18px" }}
                  />
                ),
                style: { fontFamily: "Open Sans" },
                maxLength: 50,
              }}
              rules={[
                {
                  required: true,
                  message: "Please enter a valid first name.",
                },
              ]}
              placeholder="Please enter a first name"
            />
          </Col>
          <Col lg={12} md={12} sm={24}>
            <ProFormText
              width="lg"
              label="Last Name"
              name="lastName"
              fieldProps={{
                size: "large",
                prefix: (
                  <img
                    alt="/user.svg"
                    src="/icons/user.svg"
                    style={{ fontSize: "18px" }}
                  />
                ),
                style: { fontFamily: "Open Sans" },
                maxLength: 50,
              }}
              rules={[
                {
                  required: true,
                  message: "Please enter a valid last name.",
                },
              ]}
              placeholder="Please enter a last name"
            />
          </Col>
        </Row>
        <Row gutter={24}>
          <Col lg={12} md={12} sm={24}>
            <ProFormText
              width="lg"
              label="Email"
              name="email"
              fieldProps={{
                size: "large",
                prefix: (
                  <img
                    alt="/email.svg"
                    src="/icons/email.svg"
                    style={{ fontSize: "18px" }}
                  />
                ),
                maxLength: 260,
                style: { fontFamily: "Open Sans" },
              }}
              rules={[
                {
                  required: true,
                  message: "Please enter a valid email.",
                },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    const validRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

                    if (!value || value.match(validRegex)) {
                      return Promise.resolve();
                    }
                    return Promise.reject(
                      new Error("Please enter valid email.")
                    );
                  },
                }),
              ]}
              placeholder="Please enter a email"
            />
          </Col>

          <Col lg={12} md={12} sm={24}>
            <ProFormText
              width="lg"
              label="Phone Number"
              name="phone"
              fieldProps={{
                size: "large",
                prefix: (
                  <img
                    alt="/ph_phone.svg"
                    src="/icons/ph_phone.svg"
                    style={{ fontSize: "18px" }}
                  />
                ),
                style: { fontFamily: "Open Sans" },
                maxLength: 15,
              }}
              rules={[
                {
                  required: false,
                  message: "Please enter a valid phone number.",
                },
                { min: 10 },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    const validRegex =
                      /^[\+]?[(]?[0-9]{3,6}[)]?[-\s\.]?[0-9]{3,6}[-\s\.]?[0-9]{4,9}$/g;
                    if (!value || value.match(validRegex)) {
                      return Promise.resolve();
                    }
                    return Promise.reject(
                      new Error("Please enter a valid phone number.")
                    );
                  },
                }),
              ]}
              placeholder="Please enter a phone number"
            />
          </Col>
        </Row>
        {isEdited ? (
          <></>
        ) : (
          <Row gutter={24}>
            <Col lg={12} md={12} sm={24}>
              <ProFormText.Password
                width="lg"
                label="Password"
                name="password"
                fieldProps={{
                  size: "large",
                  prefix: <LockOutlined />,
                  style: { fontFamily: "Open Sans" },
                  maxLength: 32,
                }}
                rules={[
                  {
                    required: true,
                    message: "Please enter a valid password",
                  },
                  {
                    min: 16,
                    message: "Password must be at least 16 characters long",
                  },
                  {
                    pattern:
                      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{16,}$/,
                    message:
                      "Password must include uppercase, lowercase, numbers, and symbols",
                  },
                ]}
                placeholder="Please enter a password"
              ></ProFormText.Password>
            </Col>
            <Col lg={12} md={12} sm={24}>
              <ProFormText.Password
                width="lg"
                label="Confirm Password"
                name="confirmPassword"
                dependencies={["password"]}
                fieldProps={{
                  size: "large",
                  prefix: <LockOutlined />,
                  style: { fontFamily: "Open Sans" },
                  maxLength: 32,
                }}
                rules={[
                  {
                    required: true,
                    message: "Please enter a valid password",
                  },
                  {
                    min: 16,
                    message: "Password must be at least 16 characters long",
                  },
                  {
                    pattern:
                      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{16,}$/,
                    message:
                      "Password must include uppercase, lowercase, numbers, and symbols",
                  },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue("password") === value) {
                        return Promise.resolve();
                      }
                      return Promise.reject(
                        new Error(
                          "The two passwords that you entered do not match!"
                        )
                      );
                    },
                  }),
                ]}
                placeholder="Please enter a confirm password"
              />
            </Col>
          </Row>
        )}
        <Row gutter={24}>
          {(isAdmin || isSupperAdmin || isSystemAdmin) && (
            <Col lg={12} md={12} sm={24}>
              <ProFormSelect.SearchSelect
                name="roles"
                label="Role"
                width="lg"
                mode="single"
                showSearch
                debounceTime={1000}
                fieldProps={{
                  onChange: (value: any, data) => {
                    setRoleField(value.value);
                    console.log(value);
                    if (value?.title == 'SUPER ADMIN') {
                      setSupperAdmin(true);
                    }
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
                      roles = roles?.filter((res: any) => res.id != currentUser?.roleIds[0]);
                      console.log({roles})
                      console.log(currentUser?.roleIds[0],'roles')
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
          )}
          <Col lg={12} md={12} sm={24}>
            <ProFormSelect
              label="Status"
              name="status"
              width="lg"
              rules={[
                {
                  required: true,
                  message: "Please enter user Status",
                },
              ]}
              options={[
                { label: "Active", value: true },
                { label: "Inactive", value: false },
              ]}
              placeholder="User Status"
            />
          </Col>
        </Row>
        {canReadDepartment  && !supperAdmin && (
          <Row gutter={24}>
            <Col lg={12} md={12} sm={24}>
              <ProFormSelect.SearchSelect
                name="entity"
                label="Entity"
                width="lg"
                showSearch
                debounceTime={1000}
                fieldProps={{
                  onChange: (value: any, data) => {
                    setDepartmentField(
                      value?.map((res: { value: any }) => res.value)
                    );
                  },
                  style: { fontFamily: "Open Sans" },
                  showArrow: true,
                }}
                request={async ({ keyWords }) => {
                  return await getDepartmentListApi().then(
                    (res: {
                      data: {
                        id: any;
                        name: string;
                      }[];
                    }) => {
                      const allDepartments: any =
                        !isSupperAdmin && !isSystemAdmin
                          ? currentUser?.departments
                          : res.data;
                      return allDepartments.map(
                        (items: { id: any; name: string }) => ({
                          label: items?.name,
                          value: items?.id,
                          key: items?.id,
                        })
                      );
                    }
                  );
                }}
                placeholder="Please choose entity"
                rules={
                  !isSystemAdmin
                    ? [{ required: true, message: "Please select entity" }]
                    : []
                }
              />
            </Col>
          </Row>
        )}
      </ProForm>
    </Card>
  );
};

export default UsersCommonComponent;
