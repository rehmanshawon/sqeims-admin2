import { PageContainer } from "@ant-design/pro-components";
import { Card } from "antd";
import React, { useState } from "react";
import InvoiceList from "../components/InvoiceListComponent";
import WelcomeHeader from "../components/WelcomeHeader";

const Home: React.FC = () => {
  const [loading, setLoading] = useState(false);

  return (
    <PageContainer
      header={{
        title: false,
        className: "sqPageHeader",
      }}
      content={<WelcomeHeader />}
    >
      <Card size="small" style={{ padding: "10px" }}>
        <InvoiceList
          key={1}
          allocate={false}
          status={"uuid"}
          loading={loading}
          setLoadingData={setLoading}
        />
      </Card>
    </PageContainer>
  );
};

export default Home;
