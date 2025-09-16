import { Tabs } from "antd";
import { FC, useRef, useState } from "react";

import { ActionType, ModalForm } from "@ant-design/pro-components";
import { getInvoiceDetailByIdApi } from "../../service";
import AuditLogsViewComponent from "../../../Home/components/invoice/AuditLogsViewComponent";
import BasicInvoiceViewComponent from "./BasicInvoiceViewComponent";
interface ModalProps {
  // loading: boolean;
  record: any;
  show: boolean;
  done: boolean;
  close: any;
  type: string;
  onSubmit: (value: any) => void;
  onDone: () => void;
}

const InvoiceViewComponent: FC<ModalProps> = (props) => {
  const {
    record,
    show,
    close,
    children,
    done,
    type,
    onDone,
    // userManagement = { selectedUserForUpdate }
  } = props;

  const [loading, setLoading] = useState<boolean>(true);
  const [buttonShow, setButtonShow] = useState<boolean>(true);
  const [invoiceDetails, setInvoiceDetails] = useState<any>({});
  const actionRef = useRef<ActionType>();

  const waitTime = (time: number) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(true);
        actionRef?.current?.reload();
      }, time);
    });
  };

  const getModalContent = () => {
    return (
      <Tabs
        tabPosition={"top"}
        items={[
          {
            label: `Basic`,
            style: { color: "#000" },
            key: "1",
            children: <BasicInvoiceViewComponent record={invoiceDetails} />,
          },
          // {
          //   label: `Products`,
          //   style: { color: "#000" },
          //   key: "2",
          //   children: (
          //     <ProductViewComponent record={invoiceDetails.invoiceDetail} />
          //   ),
          // },
          {
            label: `Audit logs`,
            style: { color: "#000" },
            key: "3",
            children: (
              <AuditLogsViewComponent record={invoiceDetails.auditTrails} />
            ),
          },
        ]}
      />
    );
  };

  return (
    <ModalForm
      visible={show}
      title="View Invoice Details"
      width={1200}
      onFinish={async () => {
        onDone();
      }}
      initialValues={invoiceDetails}
      trigger={<>{children}</>}
      request={async () => {
        return await getInvoiceDetailByIdApi(record?.uuid).then((res: any) => {
          setInvoiceDetails(res);
          setLoading(false);
          return res;
        });
      }}
      submitter={{
        resetButtonProps: {
          style: {
            display: "none",
          },
        },
        submitButtonProps: {
          // type: "primary",
          style: {
            display: "none",
          },
        },
        searchConfig: {
          // submitText: "Ok",
          resetText: "Cancel",
        },
      }}
      modalProps={{
        onCancel: () => {
          close();
        },
        confirmLoading: loading,
        destroyOnClose: true,
        bodyStyle: done ? { padding: "72px 0" } : {},
      }}
    >
      {getModalContent()}
    </ModalForm>
  );
};

export default InvoiceViewComponent;
