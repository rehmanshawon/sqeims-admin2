import appSettings from "@/utils/appSettings";
import { EditOutlined } from "@ant-design/icons";
import {
  ActionType,
  PageContainer,
  ProColumns,
  ProFormInstance,
  ProTable,
} from "@ant-design/pro-components";
import { FormattedMessage, history, useAccess } from "@umijs/max";
import { Button, ConfigProvider, Tooltip } from "antd";
import enUS from "antd/lib/locale/en_US";
import { FC, useEffect, useRef, useState } from "react";
import AddRole from "../component/AddRole";
import { RolesDataType } from "../data";
import { getRolesListApi } from "../services";

const RoleList: FC = () => {
  const actionRef = useRef<ActionType>();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [buttonShow, setButtonShow] = useState<boolean>(false);
  const formRef = useRef<ProFormInstance>();

  const access = useAccess();

  useEffect(() => {
    const isVisible = access.canHaveAccess([appSettings?.CAN_CREATE_ROLE_ANY]);
    setButtonShow(isVisible);
  }, [buttonShow]);

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = (value: any) => {
    setIsModalOpen(false);
    formRef?.current?.setFieldsValue({
      title: null,
      roleStatus: null,
    });
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    formRef?.current?.setFieldsValue({
      title: null,
      roleStatus: null,
    });
  };

  const onEdit = (id?: string | number) => {
    const urlParams = new URL(window.location.href).searchParams;
    history.push(urlParams.get("redirect") || `/administrator/user/role/edit/${id}`);
  };

  const columns: ProColumns<RolesDataType>[] = [
    {
      title: "Role Name",
      dataIndex: "title",
      width: 500,
      render: (dom, entity) => {
        return <div>{dom}</div>;
      },
    },
    {
      title: "Role Status",
      // dataIndex: "roleStatus",
      width: 300,
      render: (dom, entity) => {
        return (
          <div style={{ textTransform: "capitalize" }}>
            {entity?.roleStatus}
          </div>
        );
      },
    },
    {
      title: "Superior",
      //dataIndex: "parentId",
      width: 200,
      render: (dom, entity) => {
        return (
          <div style={{ textTransform: "capitalize" }}>
            {entity?.parent?.title}
          </div>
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
        <Tooltip placement="topRight" title="Edit Role">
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
          rowKey="clientName"
          search={false}
          request={getRolesListApi}
          columns={columns}
          toolBarRender={() => [
            <AddRole
              updatedRole={() => {
                return window.location.reload();
              }}
            />,
          ]}
          pagination={{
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
export default RoleList;