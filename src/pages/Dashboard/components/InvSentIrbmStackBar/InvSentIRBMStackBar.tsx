import { Card } from "antd";
import React, { useEffect, useState } from "react";
import styles from "../../dashboard.less";
import { getDashboardIRBMInvStateStackChartAPI } from "../../service";
import InvRecStackedBar from "../InvRecStackedBar";

interface ModelProps {
  param: any;
  title: string;
}
const InvSentIRBMStackBar: React.FC<ModelProps> = (props) => {
  const { title, param } = props;

  const [invRecStackBarData, setInvRecStackBarData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboardInvRecStackBarData(param);
  }, [param]);

  const getDashboardInvRecStackBarData = async (param: any) => {
    if (param) {
      await getDashboardIRBMInvStateStackChartAPI({ param }).then(
        (res: any) => {
          if (res && res != null) {
            const resData = res.map((item: any) => {
              return {
                status: item.invstatus,
                value: parseInt(item.value),
                type: item.invtype,
              };
            });
            console.log("resData", resData);

            setInvRecStackBarData(resData);
            setLoading(false);
          }
        }
      );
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
      {invRecStackBarData.length > 0 ? (
        !loading && (
          <InvRecStackedBar
            recBarData={invRecStackBarData}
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
            //color={["#F6514D", "#FFC93D", "#5AC2A6"]}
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
export default InvSentIRBMStackBar;
