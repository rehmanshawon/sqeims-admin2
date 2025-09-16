import { isAllowed } from "@/access";
import { IPermission } from "@/pages/MyProfile/data";
import request1 from "@/utils/request";
import {
  CheckCircleOutlined,
  ClockCircleOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import {
  ActionType,
  PageContainer,
  ProColumns,
  ProTable,
} from "@ant-design/pro-components";
import { FormattedMessage, history, useModel } from "@umijs/max";
import {
  Button,
  Form,
  Input,
  message,
  Modal,
  Tag,
  Tooltip,
  Typography,
} from "antd";
import React, { ChangeEvent, FC, useEffect, useRef, useState } from "react";
import { DepartmentDataType } from "../data";
import { getDepartmentList } from "../services";

const DepartmentList: React.FC = () => {
  const actionRef = useRef<ActionType>();
  const { initialState } = useModel("@@initialState");
  const { currentUser } = initialState || {};
  const [pageLimit, setPageLimit] = useState<any>(8);
  const [currentPage, setCurrentPage] = useState<any>(1);
  const [departmentData, setDepartmentData] = useState<any>();
  const [loading, setLoadingData] = useState<boolean>(false);
  const [filteredData, setFilteredData] = useState<any>(null);
  const [departmentId, setDepartmentId] = useState<string>("");
  const [tinVerified, setTinVerified] = useState<boolean>(false);
  const [IRBMEndorsed, setIRBMEndorsed] = useState<boolean>(false);
  const [searchDepartment, setSearchDepartment] = useState<string>("");
  const [showVerificationModal, setShowVerificationModal] =
    useState<boolean>(false);
  const [canAddDepartment, setCanAddDepartment] = useState<boolean>(false);
  const [canEditDepartment, setCanEditDepartment] = useState<boolean>(false);

  useEffect(() => {
    const canAddAccess = isAllowed(
      [{ action: "create", possession: "any", resource: "department" }],
      currentUser?.permissions as unknown as IPermission[]
    );
    setCanAddDepartment(canAddAccess);
    const canEditAccess = isAllowed(
      [{ action: "update", possession: "any", resource: "department" }],
      currentUser?.permissions as unknown as IPermission[]
    );
    setCanEditDepartment(canEditAccess);
  }, [currentUser?.permissions]);

  const onEdit = (id: any) => {
    const urlParams = new URL(window.location.href).searchParams;
    history.push(
      urlParams.get("redirect") ?? `/admin-panel/entities/edit-entity/${id}`
    );
  };

  //Start: column mapping
  const columns: ProColumns<DepartmentDataType>[] = [
    {
      title: "Entity Name",
      width: 400,
      render: (dom: any, entity: any) => {
        return (
          <Typography style={{ textTransform: "capitalize" }}>
            {entity?.name}
          </Typography>
        );
      },
    },
    {
      title: "Company Code",
      hideInSearch: true,
      width: 300,
      render: (dom: any, entity: any) => {
        return (
          <Typography style={{ textTransform: "capitalize" }}>
            {entity?.companyCode}
          </Typography>
        );
      },
    },

    {
      title: "Tax Identification Numbers(TIN)",
      width: 400,
      render: (_, entity: any) => {
        let statusBTNColor = "";
        let statusText: any;
        let statusIcon: any;

        if (entity?.isTINVerifiyed) {
          statusBTNColor = "green";
          statusText = `${entity.TIN}`;
          statusIcon = <CheckCircleOutlined />;
        } else {
          return (
            <Button
              onClick={() => {
                setShowVerificationModal(true);
                setDepartmentId(entity.id);
              }}
              style={{
                textTransform: "capitalize",
                color: "red",
                display: "flex",
                alignItems: "center",
              }}
              icon={<CheckCircleOutlined />}
            >
              {entity.TIN}
            </Button>
          );
        }

        return (
          <Tag
            icon={statusIcon}
            color={statusBTNColor}
            style={{ textTransform: "capitalize" }}
          >
            {statusText}
          </Tag>
        );
      },
      dataIndex: "filter.tinStatus",
      valueType: "select",
      request: async (params) => {
        return [
          {
            label: "Verified",
            value: "verified",
          },
          {
            label: "Not Verified",
            value: "not_verified",
          },
        ];
      },
      fieldProps: {
        placeholder: "TIN Status",
        showSearch: true,
      },
    },

    {
      title: "IRBM Endorsement",
      width: 150,
      render: (_, entity: any) => {
        let statusBTNColor = "";
        let statusText: any;
        let statusIcon: any;

        if (entity.isIRBMEndorsed) {
          statusBTNColor = "green";
          statusText = "Endorsed";
          statusIcon = <CheckCircleOutlined />;
        } else {
          return (
            <Button
              onClick={() => handleIRBMEndorsment(entity.id)}
              style={{
                textTransform: "capitalize",
                color: "red",
                display: "flex",
                alignItems: "center",
              }}
              icon={<CheckCircleOutlined />}
            >
              Not Endorsed
            </Button>
          );
        }

        return (
          <Tag
            icon={statusIcon}
            color={statusBTNColor}
            style={{ textTransform: "capitalize" }}
          >
            {statusText}
          </Tag>
        );
      },
      dataIndex: "filter.status",
      valueType: "select",
      request: async (params) => {
        return [
          {
            label: "Endorsed",
            value: "active",
          },
          {
            label: "Not Endorsed",
            value: "inactive",
          },
        ];
      },
      fieldProps: {
        placeholder: "Status",
        showSearch: true,
      },
    },
    {
      title: "Address",
      width: 600,
      hideInSearch: true,
      render: (dom: any, entity: any) => {
        return (
          <Typography style={{ textAlign: "left" }}>
            {entity?.officeAddress || "-"}
          </Typography>
        );
      },
    },
    {
      title: "Status",
      width: 150,
      render: (_, entity: any) => {
        let statusBTNColor = "";
        let statusText: any;
        let statusIcon: any;
        if (entity.status) {
          statusBTNColor = "green";
          statusText = "Active";
          statusIcon = <ClockCircleOutlined />;
        } else {
          statusBTNColor = "Red";
          statusText = "Inactive";
          statusIcon = <CheckCircleOutlined />;
        }
        return (
          <Tag
            icon={statusIcon}
            color={statusBTNColor}
            style={{ textTransform: "capitalize" }}
          >
            {statusText}
          </Tag>
        );
      },

      dataIndex: "filter.status",
      valueType: "select",
      request: async (params) => {
        return [
          {
            label: "Active",
            value: "active",
          },
          {
            label: "Inactive",
            value: "inactive",
          },
        ];
      },
      fieldProps: {
        placeholder: "Status",
        showSearch: true,
      },
    },
    {
      title: (
        <FormattedMessage
          id="pages.departmentTable.titleOption"
          defaultMessage="Operating"
        />
      ),
      dataIndex: "option",
      valueType: "option",
      render: (entity, record: any) => [
        <>
          {canEditDepartment && (
            <Tooltip placement="bottom" title="Edit entity" key="">
              <Button
                key=""
                data-testid="update"
                type="link"
                icon={
                  <img
                    alt="/iconamoon_edit.svgmg"
                    src="/icons/iconamoon_edit.svg"
                    style={{ fontSize: "18px" }}
                  />
                }
                onClick={() => {
                  onEdit(record?.id);
                }}
              />
            </Tooltip>
          )}
        </>,
      ],
    },
  ];
  //End: column mapping

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    const searchText = e.target.value.toLowerCase();
    setSearchDepartment(searchText);
    if (
      departmentData &&
      departmentData.data &&
      Array.isArray(departmentData.data)
    ) {
      const filteredData = departmentData.data.filter((item: any) =>
        item.name.toLowerCase().includes(searchText)
      );
      setFilteredData(filteredData.length > 0 ? filteredData : null);
    } else {
      setFilteredData(null);
    }
  };

  const handleIRBMEndorsment = async (id: number) => {
    try {
      const isIRBMEndorsed = await request1(`department/is-endrosed/${id}`, {
        method: "PUT",
        data: {},
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      if (isIRBMEndorsed.success) {
        setIRBMEndorsed(true);
        message.success("Successfully endorsed!");
      } else {
        setIRBMEndorsed(false);
        message.error(`Error: ${isIRBMEndorsed.message}`);
      }
    } catch (error) {
      setIRBMEndorsed(false);
      message.error("An unexpected error occurred. Please try again.");
    }
  };

  useEffect(() => {
    if (IRBMEndorsed) actionRef.current?.reload();
  }, [IRBMEndorsed]);

  useEffect(() => {
    if (tinVerified) {
      actionRef.current?.reload();
      setTinVerified(false);
    }
  }, [tinVerified]);

  const VerificationModal: FC<{
    visible: boolean;
    onClose: () => void;
    id: string;
  }> = ({ visible, onClose, id }) => {
    const [form] = Form.useForm();

    const handleSubmit = async () => {
      try {
        const values = await form.validateFields();
        const body = {
          identificationType: values.identificationType,
          identificationValue: values.identificationValue,
        };

        const tinVerified = await request1(`department/tin-verify/${id}`, {
          method: "PUT",
          data: body,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
        setTinVerified(true);
        if (tinVerified.success) message.success("TIN successfully verified!");
        else message.error(`Error: TIN verified failed!`);
        onClose();
      } catch (error) {
        message.error("An unexpected error occurred. Please try again.");
      }
    };

    return (
      <Modal
        title="Verify TIN"
        open={visible}
        onCancel={onClose}
        footer={[
          <Button key="cancel" onClick={onClose}>
            Cancel
          </Button>,
          <Button key="submit" type="primary" onClick={handleSubmit}>
            Verify
          </Button>,
        ]}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="identificationType"
            label="Identification Type"
            rules={[
              {
                required: true,
                message: "Please enter the identification type",
              },
            ]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="identificationValue"
            label="Identification Value"
            rules={[
              {
                required: true,
                message: "Please enter the identification value",
              },
            ]}
          >
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    );
  };

  return (
    <PageContainer title={"Entity Management"}>
      <ProTable
        tableClassName="custom-header-table"
        actionRef={actionRef}
        scroll={{ x: true }}
        rowKey="clientName"
        search={false}
        loading={loading}
        options={{
          setting: false,
          reloadIcon: false,
          density: false,
          fullScreen: false,
          search: {
            placeholder: "Search",
            width: 300,
            value: searchDepartment,
            onChange: handleSearch,
            allowClear: true,
          },
        }}
        toolBarRender={() => [
          <>
            {canAddDepartment && (
              <Button
                key=""
                htmlType="button"
                type="primary"
                size="middle"
                href={`/admin-panel/entities/add-entity`}
                className="custom-text-size"
              >
                <PlusOutlined />
                Add Entity
              </Button>
            )}
          </>,
        ]}
        request={async (params) => {
          return await getDepartmentList({ params }).then((res: any) => {
            setDepartmentData(res);
            setLoadingData(false);
            return res;
          });
        }}
        columns={columns}
        dataSource={filteredData !== null ? filteredData : departmentData?.data}
        pagination={{
          total: departmentData?.meta?.totalItems,
          defaultPageSize: pageLimit,
          showSizeChanger: true,
          pageSize: pageLimit,
          pageSizeOptions: [8, 16, 32],
          current: currentPage,
          defaultCurrent: 1,
          onChange(page, pageSize) {
            setCurrentPage(page);
            setPageLimit(pageSize);
          },
          showTotal: (total, range) => (
            <div>{`Showing  ${range[0]}-${range[1]} of ${total} total items`}</div>
          ),
        }}
      />
      {showVerificationModal && (
        <VerificationModal
          visible={showVerificationModal}
          onClose={() => setShowVerificationModal(false)}
          id={departmentId}
          // onUpdate={handleUpdate}
        />
      )}
    </PageContainer>
  );
};

export default DepartmentList;
