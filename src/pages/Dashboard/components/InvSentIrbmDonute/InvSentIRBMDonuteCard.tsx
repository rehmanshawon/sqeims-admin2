import { Card } from "antd";
import React, { useEffect, useState } from "react";
import styles from "../../dashboard.less";
import { getDashboardIRBMInvStatePIChartAPI } from "../../service";
import InvDonute from "../InvDonute";

interface ModelProps {
  param: any;
  title: string;
}
const InvSentIRBMDonuteCard: React.FC<ModelProps> = (props) => {
  const { title, param } = props;

  const [invRecdonuteData, setInvRecdonuteData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboardInvRecDonuteData(param);
  }, [param]);

  const getDashboardInvRecDonuteData = async (param: any) => {
    if (param) {
      await getDashboardIRBMInvStatePIChartAPI({ param }).then((res: any) => {
        if (res && res != null) {
          const resData = res.map((item: any) => {
            return { value: parseInt(item.value), status: item.invstatus };
          });
          setInvRecdonuteData(resData);
          setLoading(false);
        }
      });
    }
  };

  return (
    <Card
      className="SQInvRecCard"
      title={title}
      headStyle={{
        fontWeight: "700",
        border: "0px",
        textAlign: "center",
        color: "#504C4C",
      }}
      bodyStyle={{ paddingTop: "0px" }}
    >
      {invRecdonuteData.length > 0 ? (
        !loading && (
          <InvDonute
            recDonuteData={invRecdonuteData}
            color={(data: any) => {
              switch (data.status) {
                case "Validated":
                  return "#5AC2A6";
                case "Submitted":
                  return "#FFC93D";
                case "Invalid":
                  return "#F6514D";
                case "Rejected":
                  return "#888888";
                case "Cancelled":
                  return "#504c4c";
                case "Accepted":
                  return "#744299";
              }
              return "#A83232";
            }}
          />
        )
      ) : (
        <div className={styles.SQInvRecCardDiv}>
          <div className={styles.SQInvRecCardDivChild}>No data found</div>
          <div>Try refreshing the page or change the filter</div>
        </div>
      )}
    </Card>
  );
};
export default InvSentIRBMDonuteCard;
