import {
  CheckCircleOutlined,
  ClockCircleOutlined,
  CloseCircleOutlined,
  EditOutlined,
} from "@ant-design/icons";
import type { ActionType, ProColumns } from "@ant-design/pro-components";
import { PageContainer, ProTable } from "@ant-design/pro-components";
import { FormattedMessage, history, useAccess, useIntl } from "@umijs/max";
import { Button, ConfigProvider, Tag, Tooltip } from "antd";
import enUS from "antd/lib/locale/en_US";
import React, { useRef, useState } from "react";
import { PermissionDataType } from "../data";
import { getPermissionListApi } from "../services";


const PermissionList: React.FC = () => {
  const [showDetail, setShowDetail] = useState<boolean>(false);

  const actionRef = useRef<ActionType>();
  const [permissionData, setPermissionData] = useState<any>();
  const [buttonShow, setButtonShow] = useState<boolean>(false);

  const access = useAccess();

  // useEffect(() => {
  //   const isVisible = access.canHaveAccess([
  //     appSettings?.CAN_CREATE_DEPARATMENT_ANY,
  //   ]);
  //   setButtonShow(isVisible);
  // }, [buttonShow]);

  const onEdit = (id: string | number) => {
    const urlParams = new URL(window.location.href).searchParams;
    history.push(urlParams.get("redirect") || `/administrator/user/permission/edit/${id}`);
  };

  const intl = useIntl();

  const columns: ProColumns<PermissionDataType>[] = [
    {
      title: "Title",
      dataIndex: "title",
      render: (dom, entity) => {
        return <div>{dom}</div>;
      },
    },
    {
      title: "Resource",
      dataIndex: "resource",
      render: (dom, entity) => {
        return <div style={{ textTransform: "capitalize" }}>{dom}</div>;
      },
    },
    {
      title: "Possession",
      dataIndex: "possession",
      render: (dom, entity) => {
        return <div style={{ textTransform: "capitalize" }}>{dom}</div>;
      },
    },

    {
      title: "Action",
      dataIndex: "action",
      render: (dom, entity) => {
        return <div style={{ textTransform: "capitalize" }}>{dom}</div>;
      },
    },

    {
      title: "Status",
      hideInForm: true,
      render: (_, entity) => {
        let statusBTNColor = "";
        let statusIcon = <ClockCircleOutlined />;
        if (entity?.permissionStatus == "active") {
          statusBTNColor = "success";
          statusIcon = <CheckCircleOutlined />;
        } else if (entity.permissionStatus == "inactive") {
          statusBTNColor = "error";
          statusIcon = <CloseCircleOutlined />;
        }
        return (
          <Tag
            icon={statusIcon}
            color={statusBTNColor}
            style={{ textTransform: "capitalize" }}
          >
            {entity?.permissionStatus == "active" ? "Active" : "Inactive"}
          </Tag>
        );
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
        <Tooltip placement="topRight" title="Edit department">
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
      <PageContainer>
        <ProTable
          actionRef={actionRef}
          scroll={{ x: true }}
          rowKey="fullName"
          search={false}
          options={{
            search: {
              placeholder: "Search by permission",
            },
          }}
          toolBarRender={() => [
            <Button
              type="primary"
              href={`/administrator/user/add-permission`}
              //   onClick={() => }
              // disabled={!buttonShow}
            >
              Add Permission
            </Button>,
          ]}
          request={async (params = {}) => {
            return await getPermissionListApi({ params }).then((res: any) => {
              setPermissionData(res);
              return res;
            });
          }}
          columns={columns}
          pagination={{
            total: permissionData?.meta?.totalItems,
            defaultPageSize: 10,
            showSizeChanger: true,
            defaultCurrent: 1,
            showTotal: (total, range) => (
              <div>{`Showing  ${range[0]}-${range[1]} of ${total} total items`}</div>
            ),
          }}
        />
      </PageContainer>
    </ConfigProvider>
  );
};

export default PermissionList;
