import {
  CheckCircleOutlined,
  CloseCircleOutlined,
  MinusCircleOutlined,
  UnorderedListOutlined,
} from "@ant-design/icons";
import {
  ActionType,
  PageContainer,
  ProFormSelect,
} from "@ant-design/pro-components";
import { Col, ConfigProvider, Row, Tabs } from "antd";
import enUS from "antd/lib/locale/en_US";
import React, { useEffect, useRef, useState } from "react";
import InvoiceListCommon from "../Components/InvoiceListCommon";

const InvoiceTab: React.FC = () => {
  const actionRef = useRef<ActionType>();
  const [invoiceStatus, setInvoiceStatus] = useState("uuid");
  const [invoiceKey, setInvoiceKey] = useState("1");
  const [loading, setLoading] = useState(false);
  const createInvoice = async (values: any) => {};
  const getUrl = new URL(window.location.href);
  let newparams = new URLSearchParams(getUrl.search);

  const changePagiCount = (status: String) => {
    newparams.set("invoiceStatus", status.toString());
    newparams.set("page", "1");
    newparams.set("limit", "10");
    window.history.replaceState(
      {},
      "",
      `${window.location.pathname}?${newparams}`
    );
  };

  useEffect(() => {
    setLinkURL();
  }, []);

  const setLinkURL = () => {
    for (let p of newparams) {
      if (p[0] && p[0] == "invoiceStatus") {
        setInvoiceStatus(p[1]);
        if (p[1] == "all") {
          setInvoiceKey("1");
        } else if (p[1] == "successfull") {
          setInvoiceKey("2");
        } else if (p[1] == "pending") {
          setInvoiceKey("3");
        } else if (p[1] == "rejected") {
          setInvoiceKey("4");
        }
      }
    }
  };

  const onChange = (key: any) => {
    if (key == 1) {
      setInvoiceStatus("all");
      changePagiCount("all");
      setInvoiceKey("1");
    }
    //  else if (key == 2) {
    //   setInvoiceStatus("successfull");
    //   changePagiCount("successfull");
    //   setInvoiceKey("2");
    // } else if (key == 3) {
    //   setInvoiceStatus("pending");
    //   changePagiCount("pending");
    //   setInvoiceKey("3");
    // } else if (key == 4) {
    //   setInvoiceStatus("rejected");
    //   changePagiCount("rejected");
    //   setInvoiceKey("4");
    // } else {
    //   setInvoiceStatus("all");
    //   changePagiCount("all");
    //   setInvoiceKey("1");
    // }
  };

  const handleChange = (value: string) => {
    console.log(`selected ${value}`);
    setLoading(true);
    setInvoiceStatus("all");
    changePagiCount("all");
    setInvoiceKey("1");
    actionRef.current?.reloadAndRest?.();
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  };

  return (
    <ConfigProvider locale={enUS}>
      <PageContainer title={"Invoice List"}>
        <Row gutter={24}>
          <Col lg={10} md={12} sm={24}>
            <ProFormSelect
              name="supplier"
              label="Supplier"
              showSearch
              debounceTime={1000}
              allowClear={false}
              fieldProps={{
                onChange: (val, data: any) => {
                  setLoading(true);
                  setInvoiceStatus("uuid");
                  changePagiCount("uuid");
                  setInvoiceKey("1");
                  actionRef.current?.reloadAndRest?.();
                  setTimeout(() => {
                    setLoading(false);
                  }, 2000);
                },
                defaultValue: "uuid",
                style: { width: 200 },
              }}
              request={async ({ keyWords }) => {
                return [
                  {
                    label: "All",
                    value: "uuid",
                    key: "uuid",
                  },
                ];
              }}
            />
          </Col>
        </Row>

        <Tabs
          defaultActiveKey={invoiceKey}
          tabPosition={"top"}
          activeKey={invoiceKey}
          type="line"
          destroyInactiveTabPane={true}
          items={[
            {
              label: (
                <span>
                  <UnorderedListOutlined style={{ fontSize: "17px" }} />
                  All
                </span>
              ),
              // style: { marginTop: -14 },
              key: "1",
              closable: false,
              children: (
                <InvoiceListCommon
                  key={1}
                  updateUsers={createInvoice}
                  allocate={false}
                  status={"uuid"}
                  loading={loading}
                  setLoadingData={setLoading}
                />
              ),
            },
            // {
            //   label: (
            //     <span>
            //       <CheckCircleOutlined style={{ fontSize: "17px" }} />
            //       Successfull
            //     </span>
            //   ),
            //   style: { color: "#000" },
            //   key: "2",
            //   closable: false,
            //   children: (
            //     <InvoiceListCommon
            //       key={2}
            //       updateUsers={createInvoice}
            //       allocate={false}
            //       status={invoiceStatus}
            //       loading={loading}
            //       setLoadingData={setLoading}
            //     />
            //   ),
            // },
            // {
            //   label: (
            //     <span>
            //       <MinusCircleOutlined style={{ fontSize: "17px" }} />
            //       Pending
            //     </span>
            //   ),
            //   style: { color: "#000" },
            //   key: "3",
            //   closable: false,
            //   children: (
            //     <InvoiceListCommon
            //       key={3}
            //       updateUsers={createInvoice}
            //       allocate={false}
            //       status={invoiceStatus}
            //       loading={loading}
            //       setLoadingData={setLoading}
            //     />
            //   ),
            // },
            // {
            //   label: (
            //     <span>
            //       <CloseCircleOutlined style={{ fontSize: "17px" }} />
            //       Rejected
            //     </span>
            //   ),
            //   style: { color: "#000" },
            //   key: "4",
            //   closable: false,
            //   children: (
            //     <InvoiceListCommon
            //       key={4}
            //       updateUsers={createInvoice}
            //       allocate={false}
            //       status={invoiceStatus}
            //       loading={loading}
            //       setLoadingData={setLoading}
            //     />
            //   ),
            // },
          ]}
          onChange={onChange}
        />
      </PageContainer>
    </ConfigProvider>
  );
};

export default InvoiceTab;
