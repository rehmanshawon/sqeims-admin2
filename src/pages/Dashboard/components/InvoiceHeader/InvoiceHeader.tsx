import { Col } from "antd";

const boldTextStyle = {};
const InvoiceHeader: React.FC = () => {
  return (
    <>
      <Col span={8}>
        <span className="sqDashboardPageHeader">INVOICE PERFORMANCE</span>
      </Col>
      <Col span={16} style={{textAlign:'right'}}>
        <span className="sqDashboardPageSubHeader">
          This dashboard provides a top-level view of the e-invoices status
        </span>
      </Col>
      <hr />
    </>
  );
};
export default InvoiceHeader;
