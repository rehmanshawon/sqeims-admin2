import { Card } from "antd";
import React, { useEffect, useState } from "react";
import styles from "../../dashboard.less";
import { getDashboardInvRecStateStackChartAPI } from "../../service";
import InvRecStackedBar from "../InvRecStackedBar";
interface ModelProps {
  param: any;
  title: string;
}
const InvRecStackBarCard: React.FC<ModelProps> = (props) => {
  const { title, param } = props;

  const [invRecStackBarData, setInvRecStackBarData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboardInvRecStackBarData(param);
  }, [param]);

  const getDashboardInvRecStackBarData = async (param: any) => {
    if (param) {
      await getDashboardInvRecStateStackChartAPI({ param }).then((res: any) => {
        if (res && res != null) {
          const resData = res.map((item: any) => {
            return {
              status: item.status,
              value: parseInt(item.value),
              type: item.type,
            };
          });
          setInvRecStackBarData(resData);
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
      {invRecStackBarData.length > 0 ? (
        !loading && (
          <InvRecStackedBar
            recBarData={invRecStackBarData}
            color={(data: any) => {
              switch (data.status) {
                case "Passed":
                  return "#4FA5FF";
                case "Failed":
                  return "#FF9900";
              }
              return "#4FA5FF";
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
export default InvRecStackBarCard;
