import { decimalSeparatorInThousand } from "@/utils/separator";
import type { ActionType, ProColumns } from "@ant-design/pro-components";
import { ProTable } from "@ant-design/pro-components";
import { ConfigProvider, Table, Typography } from "antd";
import enUS from "antd/lib/locale/en_US";
import { FC, useEffect, useRef, useState } from "react";
const { Text } = Typography;

interface ModelProps {
  record?: any;
}

const ProductViewComponent: FC<ModelProps> = (props) => {
  const { record } = props;

  const actionRef = useRef<ActionType>();
  const [movementData, setMovementData] = useState<any>();

  useEffect(() => {
    setMovementData(record);
  }, [record]);

  const columns: ProColumns<any>[] = [
    {
      title: "Product Tariff Code",
      align: "center",
      hideInSearch: true,
      width: 200,
      render: (_dom: any, entity: any) => {
        return (
          <div style={{ textTransform: "capitalize", textAlign: "center" }}>
            {entity?.productTariffCode || "-"}
          </div>
        );
      },
    },

    {
      title: "Product Description",
      align: "center",
      width: 300,
      render: (_dom: any, entity: any) => {
        return (
          <div style={{ textTransform: "capitalize", textAlign: "center" }}>
            {entity?.productDescription || "-"}
          </div>
        );
      },
    },

    {
      title: "Measurement",
      align: "center",
      width: 100,
      render: (entity: any) => {
        return (
          <div style={{ textTransform: "capitalize" }}>
            {entity?.measurement || "-"}
          </div>
        );
      },
    },

    {
      title: "Quantity",
      align: "center",
      width: 100,
      render: (entity: any) => {
        return (
          <div style={{ textTransform: "capitalize", textAlign: "center" }}>
            {(entity?.quantity && parseInt(entity?.quantity).toFixed(2)) || "-"}
          </div>
        );
      },
    },

    {
      title: "Unit Price",
      align: "right",
      width: 100,
      render: (entity: any) => {
        return (
          <div style={{ textTransform: "capitalize", textAlign: "center" }}>
            {decimalSeparatorInThousand(entity?.unitPrice, 2)}
          </div>
        );
      },
    },

    {
      title: "Sub Total",
      align: "right",
      width: 200,
      render: (entity: any) => {
        return (
          <div style={{ textTransform: "capitalize", textAlign: "center" }}>
            {decimalSeparatorInThousand(
              entity?.quantity * entity?.unitPrice,
              2
            )}
          </div>
        );
      },
    },

    {
      title: "Discount Rate",
      align: "center",
      width: 100,
      render: (entity: any) => {
        return (
          <div style={{ textTransform: "capitalize", textAlign: "center" }}>
            {decimalSeparatorInThousand(entity?.discountRate, 2)}
          </div>
        );
      },
    },
    {
      title: "Discount Amount",
      align: "right",
      width: 100,
      render: (entity: any) => {
        return (
          <div style={{ textTransform: "capitalize", textAlign: "center" }}>
            {decimalSeparatorInThousand(entity?.discountAmount, 2)}
          </div>
        );
      },
    },
    {
      title: "Tax Type",
      align: "center",
      width: 100,
      render: (entity: any) => {
        return (
          <div style={{ textTransform: "capitalize", textAlign: "center" }}>
            {entity?.taxType}
          </div>
        );
      },
    },
    {
      title: "Tax Rate(%)",
      align: "right",
      width: 100,
      render: (entity: any) => {
        return (
          <div style={{ textTransform: "capitalize", textAlign: "center" }}>
            {decimalSeparatorInThousand(entity?.taxRate, 2)}
          </div>
        );
      },
    },
    {
      title: "Tax Amount",
      align: "right",
      width: 100,
      render: (entity: any) => {
        return (
          <div style={{ textTransform: "capitalize", textAlign: "center" }}>
            {(entity?.taxAmount &&
              decimalSeparatorInThousand(entity?.taxAmount, 2)) ||
              "-"}
          </div>
        );
      },
    },
    {
      title: "Details Tax Exemption",
      align: "center",
      width: 150,
      render: (entity: any) => {
        return (
          <div style={{ textTransform: "capitalize", textAlign: "center" }}>
            {entity?.detailsOfTaxExemtion}
          </div>
        );
      },
    },
    {
      title: "Total Exclusive SST",
      align: "right",
      ellipsis: true,
      dataIndex: "totalExclusiveSST",
      render: (entity: any) => {
        return (
          <Typography
            style={{ textAlign: "right", textTransform: "capitalize" }}
          >
            {decimalSeparatorInThousand(entity, 2) || "-"}
          </Typography>
        );
      },
    },
    {
      title: "SST Amount",
      align: "right",
      ellipsis: true,
      dataIndex: "sstAmount",
      render: (entity: any) => {
        return (
          <Typography
            style={{ textAlign: "right", textTransform: "capitalize" }}
          >
            {decimalSeparatorInThousand(entity, 2) || "-"}
          </Typography>
        );
      },
    },
    {
      title: "Total Inclusive SST",
      align: "right",
      dataIndex: "totalInclusiveSST",
      ellipsis: true,
      render: (entity: any) => {
        return (
          <Typography
            style={{ textAlign: "right", textTransform: "capitalize" }}
          >
            {decimalSeparatorInThousand(entity, 2) || "-"}
          </Typography>
        );
      },
    },
  ];

  return (
    <ConfigProvider locale={enUS}>
      <ProTable
        actionRef={actionRef}
        scroll={{ x: true }}
        // rowKey="clientName"
        search={false}
        dataSource={movementData}
        columns={columns}
        // style={{ border: "1px solid #000" }}
        options={
          {
            // search: {
            // setting: false,
            // reloadIcon: false,
            // density: false,
          }
        }
        pagination={{
          defaultPageSize: 10,
          showSizeChanger: true,
          defaultCurrent: 1,
          showTotal: (total, range) => (
            <div>{`Showing  ${range[0]}-${range[1]} of ${total} total items`}</div>
          ),
        }}
        summary={(pageData) => {
          let totalExclusivesst: any = 0.0;
          let sstamount = 0.0;
          let totalInclusivesst = 0.0;

          pageData.forEach(
            ({ totalExclusiveSST, sstAmount, totalInclusiveSST }) => {
              console.log(totalExclusiveSST);
              totalExclusivesst =
                parseFloat(totalExclusivesst) + parseFloat(totalExclusiveSST);
              sstamount += parseFloat(sstAmount);
              totalInclusivesst += parseFloat(totalInclusiveSST);
            }
          );

          return (
            <>
              <Table.Summary.Row style={{ marginTop: 20, textAlign: "right" }}>
                <Table.Summary.Cell index={7} colSpan={12}>
                  Total
                </Table.Summary.Cell>
                <Table.Summary.Cell index={10}>
                  <Text style={{ textAlign: "right", width: 600 }}>
                    {decimalSeparatorInThousand(totalExclusivesst, 2) || "0.00"}
                  </Text>
                </Table.Summary.Cell>
                <Table.Summary.Cell index={11}>
                  <Text style={{ textAlign: "right" }}>
                    {sstamount > 0
                      ? decimalSeparatorInThousand(sstamount, 2)
                      : "0.00"}
                  </Text>
                </Table.Summary.Cell>
                <Table.Summary.Cell index={12}>
                  <Text style={{ textAlign: "right" }}>
                    {decimalSeparatorInThousand(totalInclusivesst, 2) || "0.00"}
                  </Text>
                </Table.Summary.Cell>
              </Table.Summary.Row>
            </>
          );
        }}
      />
    </ConfigProvider>
  );
};

export default ProductViewComponent;
