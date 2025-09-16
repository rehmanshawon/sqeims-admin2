import {
  CheckCircleOutlined,
  ClockCircleOutlined,
  EditOutlined,
  EyeOutlined,
} from "@ant-design/icons";
import type { ActionType, ProColumns } from "@ant-design/pro-components";
import { PageContainer, ProTable } from "@ant-design/pro-components";
import { FormattedMessage, history } from "@umijs/max";
import { Button, ConfigProvider, Tag, Tooltip, Typography } from "antd";
import enUS from "antd/lib/locale/en_US";
import { useEffect, useRef, useState } from "react";
import PartyViewComponent from "../Components/PartyViewComponent";
import { PartyDataType } from "../data";
import { getPartyList } from "../services";

const PartList: React.FC = () => {
  const getUrl = new URL(window.location.href);
  let newparams = new URLSearchParams(getUrl.search);

  const actionRef = useRef<ActionType>();
  const [partyData, setPartyData] = useState<any>();
  const [selectedDetailsRow, setSelectedDetailsRow] =
    useState<PartyDataType | null>(null);
  const [showUpdateEmployee, setShowUpdateEmployee] = useState<boolean>(false);
  const [showUpdateDetails, setShowDetailsDetails] = useState<boolean>(false);
  const [done, setDone] = useState<boolean>(false);
  const [loading, setLoadingData] = useState<boolean>(false);
  const [invoiceStatus, setInvoiceStatus] = useState(status);
  const [showJSONObject, setShowJSONObject] = useState<boolean>(false);

  //filter
  const [currentPage, setCurrentPage] = useState<any>(1);
  const [pageLimit, setPageLimit] = useState<any>(10);

  useEffect(() => {
    setLinkURL();
  }, []);

  const setLinkURL = () => {
    for (let p of newparams) {
      switch (p[0]) {
        case "page":
          setCurrentPage(p[1] ? parseInt(p[1]) : 1);
          break;
        case "limit":
          setPageLimit(p[1] ? parseInt(p[1]) : 10);
          break;
        case "invoiceStatus":
          setInvoiceStatus(p[1]);
          break;
        default:
          window.history.replaceState({}, "", `${window.location.pathname}?`);
        // code block
      }
    }
  };

  const waitTime = (time: number) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(true);
        actionRef.current?.reload();
      }, time);
    });
  };

  const handleDone = () => {
    setDone(false);
    setShowJSONObject(false);
    setShowUpdateEmployee(false);
    setShowDetailsDetails(false);
    setSelectedDetailsRow(null);
    setLoadingData(false);
    waitTime(1000);
  };

  const handleSubmit = async (values: Record<string, any>) => {
    setDone(true);
  };

  const onEdit = (id: any) => {
    const urlParams = new URL(window.location.href).searchParams;
    history.push(urlParams.get("redirect") || `/administrator/party/edit-party/${id}`);
  };

  const columns: ProColumns<PartyDataType>[] = [
    {
      title: "ID",
      width: 550,
      search: false,
      hideInSearch: true,
      render: (dom, entity: any, index) => {
        return entity.uuid;
      },
    },
    {
      title: "Name",
      //   hideInSearch: true,
      width: 600,
      render: (dom, entity) => {
        return (
          <Typography style={{ textTransform: "capitalize" }}>
            {entity?.partyName}
          </Typography>
        );
      },
      dataIndex: "filter.name",
      valueType: "select",
      request: async (params) => {
        return await getPartyList({ params }).then(
          (res: { data: { uuid: string | number; partyName: string }[] }) => {
            return res.data.map(
              (items: { uuid: string | number; partyName: string }) => ({
                label: items.partyName,
                value: items.partyName,
                key: items.uuid,
              })
            );
          }
        );
      },
      fieldProps: {
        placeholder: "Name",
        showSearch: true,
      },
      //   sorter: (a: any, b: any) => a.partyName - b.partyName,
    },
    {
      title: "Category",
      // hideInSearch: true,
      hideInSearch: true,
      width: 300,
      render: (dom, entity) => {
        return (
          <Typography style={{ textTransform: "capitalize" }}>
            {entity?.partyCategory}
          </Typography>
        );
      },
    },
    {
      title: "Type",
      width: 600,
      render: (dom, entity) => {
        return (
          <Typography
            style={{ textAlign: "left", textTransform: "capitalize" }}
          >
            {entity?.partyIdentificationType}
          </Typography>
        );
      },
      dataIndex: "filter.type",
      valueType: "select",
      request: async (params) => {
        return [
          {
            label: "Supplier",
            value: "supplier",
          },
        ];
      },
      fieldProps: {
        placeholder: "Type",
        showSearch: true,
      },
    },
    {
      title: "Email",
      width: 700,
      hideInSearch: true,
      render: (dom, entity) => {
        return (
          <Typography style={{ textAlign: "left" }}>
            {entity?.partyEmail || "-"}
          </Typography>
        );
      },
    },
    {
      title: "Status",
      width: 300,
      render: (_, entity: any) => {
        let statusBTNColor = "";
        let statusText = "-";
        let statusIcon = <ClockCircleOutlined />;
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
          id="pages.searchTable.titleOption"
          defaultMessage="Operating"
        />
      ),
      dataIndex: "option",
      valueType: "option",
      render: (entity, record: any) => [
        <Tooltip placement="topRight" title="View Party details">
          <Button
            data-testid="details"
            type="link"
            icon={<EyeOutlined style={{ fontSize: "18px" }} />}
            onClick={() => {
              setShowDetailsDetails(true);
              setSelectedDetailsRow(record);
              setLoadingData(false);
            }}
          />
        </Tooltip>,
        <Tooltip placement="bottom" title="Edit Party">
          <Button
            data-testid="update"
            type="link"
            icon={<EditOutlined style={{ fontSize: "18px" }} />}
            onClick={() => {
              onEdit(record?.uuid);
            }}
          />
        </Tooltip>,
      ],
    },
  ];

  return (
    <ConfigProvider locale={enUS}>
      <PageContainer 
       title={"Party List"}
      >
        <ProTable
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
            search: false,
            reload: false,
          }}
          request={async (params) => {
            return await getPartyList({ params }).then((res: any) => {
              setPartyData(res);
              setLoadingData(false);
              return res;
            });
          }}
          columns={columns}
          pagination={{
            total: partyData?.meta?.totalItems,
            defaultPageSize: pageLimit,
            showSizeChanger: true,
            pageSize: pageLimit,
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
        {selectedDetailsRow && showUpdateDetails && (
          <PartyViewComponent
            record={selectedDetailsRow}
            show={showUpdateDetails}
            close={() => setShowDetailsDetails(false)}
            done={done}
            onDone={handleDone}
            onSubmit={handleSubmit}
          />
        )}
      </PageContainer>
    </ConfigProvider>
  );
};

export default PartList;
