import { isAllowed } from "@/access";
import { getDepartmentListApi } from "@/pages/AdminPanel/Departments/services";
import { IPermission } from "@/pages/MyProfile/data";
import { getRolesListApi } from "@/pages/Roles/services";
import {
  CheckCircleOutlined,
  ClockCircleOutlined,
  CloseCircleOutlined,
  EditOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import type { ActionType, ProColumns } from "@ant-design/pro-components";
import { PageContainer, ProTable } from "@ant-design/pro-components";
import { FormattedMessage, history, useModel } from "@umijs/max";
import { Button, ConfigProvider, Tag, Tooltip } from "antd";
import enUS from "antd/lib/locale/en_US";
import React, { useEffect, useRef, useState } from "react";
import { getUserListApi } from "../service";

const UserList: React.FC = () => {
  const getUrl = new URL(window.location.href);
  let newparams = new URLSearchParams(getUrl.search);

  const actionRef = useRef<ActionType>();

  const [userListData, setUserListData] = useState<any>();

  //Filter
  const [currentPage, setCurrentPage] = useState<any>(1);
  const [pageLimit, setPageLimit] = useState<any>(8);
  const [defaultRoleId, setDefaultRolesId] = useState<any>(null);
  const [defaultStatus, setDefaultStatus] = useState<any>(null);
  const [searchUser, setSearchUser] = useState<any>(null);
  const [roleList, setRoleList] = useState<any>(null);
  const [enitityList, setEntityList] = useState<any[]>([]);
  const [selectedDepartmentId, setSelectedDepartmentId] = useState<any>("");

  let locale = {
    emptyText: "Sorry... There is no User matching your search criteria.",
  };
  const { initialState } = useModel("@@initialState");
  const { currentUser } = initialState || {};
  const [canReadDepartment, setCanReadDepartment] = useState<boolean>(false);

  const [isSupperAdmin, setIsSupperAdmin] = useState<boolean>(false);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [isSystemAdmin, setIsSystemAdmin] = useState<boolean>(false);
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

    getRoleList();
  }, [isSupperAdmin, isSystemAdmin, isAdmin, currentUser?.permissions]);

  const onEdit = (id: string | number) => {
    const urlParams = new URL(window.location.href).searchParams;
    history.push(urlParams.get("redirect") ?? `/admin-panel/user/edit/${id}`);
  };

  useEffect(() => {
    setLinkURL();
  }, []);

  const setLinkURL = () => {
    for (let p of newparams) {
      switch (p[0]) {
        case "filter.roles.id":
          setDefaultRolesId(p[1]);
          break;
        case "filter.status":
          setDefaultStatus(p[1]);
          break;
        case "page":
          setCurrentPage(p[1] ? parseInt(p[1]) : 1);
          break;
        case "limit":
          setPageLimit(p[1] ? parseInt(p[1]) : 10);
          break;
        case "keyword":
          setSearchUser(p[1]);
        default:
        // code block
      }
    }
  };

  const [expandedRowKeys, setExpandedRowKeys] = useState<ReadonlyArray<string>>(
    []
  );

  const setURLRequest = (params: any, key: any, defaultValue: any) => {
    if (params[key]) {
      newparams.set(key?.toString(), params?.[key]?.toString());
    } else if (defaultValue) {
      newparams.set(key?.toString(), defaultValue.toString());
      params = {
        ...params,
        [key]: defaultValue,
      };
    } else if (
      (params[key] == undefined || params[key] == "") &&
      !defaultValue
    ) {
      newparams.delete(key.toString());
    }
    params.current && newparams.set("page", params.current?.toString());
    params.pageSize && newparams.set("limit", params.pageSize?.toString());

    window.history.replaceState(
      {},
      "",
      `${window.location.pathname}?${newparams}`
    );
    return params;
  };
  const onExpand = (flag: boolean, record: any) => {
    setExpandedRowKeys((prev) => {
      if (flag) {
        return [...prev, record?.id];
      }

      if (!flag) {
        return prev.filter((id) => id !== record?.id);
      }

      return [];
    });
  };

  const getRoleList = async () => {
    let role: any;
    if (isAdmin || isSupperAdmin || isSystemAdmin) {
      role = await getRolesListApi().then(
        (res: {
          data: {
            id: any;
            title: string;
          }[];
        }) => {
          let roles: any[] = res.data;
          roles = roles?.filter((res: any) => res.id != currentUser?.roleIds[0]);
          return roles?.map((items: { id: any; title: string }) => ({
            label: items?.title.replace(/_/g, " "),
            value: items?.id,
            key: items?.id,
          }));
        }
      );
      setRoleList(role);
    }
  };

  const columns: ProColumns<API.RuleListItem>[] = [
    {
      title: "Full Name",
      width: 300,
      render: (dom, entity) => {
        return <div>{entity.firstName + " " + entity.lastName}</div>;
      },
      hideInSearch: true,
    },
    {
      title: "Email",
      dataIndex: "email",
      sorter: true,
      hideInForm: true,
      hideInSearch: true,
    },
    // for department filter
    {
      title: "Entity",
      dataIndex: "filter.department.id",
      hideInForm: false,
      hideInSearch: !canReadDepartment,
      hideInTable: !canReadDepartment,
      valueType: "select",
      request: async () => {
        if (!canReadDepartment) {
          return [];
        }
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
            setEntityList(allDepartments);
            let departments = allDepartments.map(
              (items: { id: any; name: string }) => ({
                label: items?.name,
                value: items?.id,
                key: items?.id,
              })
            );
            return [
              {
                label: "All",
                value: "",
                key: "",
              },
              ...departments,
            ];
          }
        );
      },
      colSize: 1,
      fieldProps: {
        placeholder: "Select Entity",
        value: selectedDepartmentId,
        onChange: (i: any) => {
          setSelectedDepartmentId(i);
          actionRef.current?.reload();
        },
      },
      render: (_, record) => (
        <>
          {record.departments.length > 1 ? (
            <>
              {record.departments
                .splice(0, record.departments.length - 1)
                .map((dept) => {
                  return <>{dept.name} , </>;
                })}
              {record.departments[record.departments.length - 1].name}
            </>
          ) : (
            record.departments.map((dept) => {
              return <>{dept.name.replace(/_/g, " ")} </>;
            })
          )}
        </>
      ),
    },

    // end of department filter
    {
      title: "Role", // this is for role filter
      dataIndex: "filter.roles.id",
      hideInForm: true,
      valueType: "select",
      // valueEnum: {roleList},
      fieldProps: {
        options: roleList,
        placeholder: "Select Role",
        value: parseInt(defaultRoleId) || null,
        onChange: (i: any) => {
          setDefaultRolesId(i);
          actionRef.current?.reload();
        },
      },
      render: (_, record) => (
        <>
          {(isAdmin || isSupperAdmin || isSystemAdmin) &&
            record.roles.length > 1 ? (
            <>
              {record.roles.splice(0, record.roles.length - 1).map((role) => {
                return <>{role.title} , </>;
              })}
              {record.roles[record.roles.length - 1].title}
            </>
          ) : (
            record.roles.map((role) => {
              return <>{role.title.replace(/_/g, " ")} </>;
            })
          )}
        </>
      ),
    },
    {
      title: "Status", // this is for status filter
      dataIndex: "filter.status",
      hideInForm: false,
      render: (_, entity) => {
        let statusBTNColor = "";
        let statusIcon = <ClockCircleOutlined />;
        if (entity.status == true) {
          statusBTNColor = "success";
          statusIcon = <CheckCircleOutlined />;
        } else if (entity.status == false) {
          statusBTNColor = "error";
          statusIcon = <CloseCircleOutlined />;
        }
        return (
          <Tag
            icon={statusIcon}
            color={statusBTNColor}
            style={{ textTransform: "capitalize" }}
          >
            {entity?.status == true ? "Active" : "Inactive"}
          </Tag>
        );
      },
      request: async () => {
        return [
          { label: "Inactive", value: "inactive" },
          { label: "Active", value: "active" },
        ];
      },
      valueType: "select",
      fieldProps: {
        placeholder: "Select Status",
        value: defaultStatus,
        onChange: (i: any) => {
          setDefaultStatus(i);
          actionRef.current?.reload();
        },
      },
    },
    {
      title: (
        <FormattedMessage
          id="pages.searchTable.titleOption"
          defaultMessage="Operating"
        />
      ),
      dataIndex: "option",
      valueType: "option",
      render: (_, record) => [
        <Tooltip placement="topRight" title="Update User">
          <Button
            data-testid="update"
            type="link"
            icon={<EditOutlined style={{ fontSize: "18px" }} />}
            onClick={() => {
              onEdit(record?.id);
            }}
          />
        </Tooltip>,
      ],
    },
  ];

  return (
    <ConfigProvider locale={enUS}>
      <PageContainer title={"User Management"}>
        <ProTable
          tableClassName="custom-header-table"
          locale={locale}
          actionRef={actionRef}
          scroll={{ x: true }}
          rowKey="email"
          search={{
            className: "sqUserListFilter",
            layout: "vertical",
            searchText: "Search",
            resetText: "Reset",
            optionRender: (searchConfig) => {
              return [
                <Button
                  htmlType="button"
                  style={{
                    //  marginRight: 8,
                    marginBottom: 15,
                    width: 80,
                    height: 36,
                    border: "2px solid #2c7E68",
                    fontWeight: 700,
                    borderRadius: 8,
                    color: "#2C7E68",
                  }}
                  size="middle"
                  onClick={() => {
                    history.push("/admin-panel/users?");
                    setSelectedDepartmentId("");
                    setDefaultRolesId(null);
                    setDefaultStatus(null);
                    setCurrentPage(1);
                    setPageLimit(10);
                    setSearchUser(null);
                    searchConfig?.form?.resetFields();
                    searchConfig?.form?.submit();
                    actionRef.current?.reloadAndRest?.();
                  }}
                  key="reset"
                >
                  Reset
                </Button>,
                <Button
                  htmlType="button"
                  style={{
                    float: "right",
                    marginRight: 4,
                    marginBottom: 15,
                    paddingBottom: 30,
                    color: "white",
                    fontSize: 16,
                    fontWeight: "700",
                  }}
                  type="primary"
                  size="middle"
                  key="addUser"
                  disabled={!canReadDepartment || enitityList.length <= 0}
                  onClick={() => {
                    history.push("/admin-panel/user/create");
                  }}
                >
                  <PlusOutlined width={24} height={24} /> Add New User
                </Button>,
              ];
            },
          }}
          request={async (params = {}) => {
            params = setURLRequest(params, "filter.roles.id", defaultRoleId);
            params = setURLRequest(
              params,
              "filter.departments.id",
              selectedDepartmentId
            );
            params = setURLRequest(params, "filter.status", defaultStatus);
            params = setURLRequest(params, "keyword", searchUser);
            return await getUserListApi({ params }).then((res: any) => {
              setUserListData(res);
              return res;
            });
          }}
          columns={columns}
          options={{
            setting: false,
            reloadIcon: false,
            density: false,
            search: {
              placeholder: "Search By Name/Email",
              width: 300,
              value: searchUser,
              onChange(e: any) {
                setSearchUser(e.target.value);
                actionRef.current?.reload();
              },
              allowClear: true,
              color: "#504C4C",
            },
          }}
          expandable={{
            expandRowByClick: true,
            fixed: true,
            showExpandColumn: true,
          }}
          pagination={{
            total: userListData?.meta?.totalItems,
            defaultPageSize: pageLimit,
            pageSize: pageLimit,
            pageSizeOptions: [8, 16, 32],
            showSizeChanger: true,
            current: currentPage,
            defaultCurrent: 1,
            onChange(page, pageSize) {
              setCurrentPage(page);
              setPageLimit(pageSize);
            },
            onShowSizeChange(current: number, size: number) {
              setCurrentPage(current);
              setPageLimit(size);
            },
            showTotal: (total, range) => (
              <div>{`Showing  ${range[0]}-${range[1]} of ${total} total items`}</div>
            ),
          }}
        />
      </PageContainer>
    </ConfigProvider>
  );
};

export default UserList;
