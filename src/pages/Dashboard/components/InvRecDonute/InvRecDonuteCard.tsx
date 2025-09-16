import { Card } from "antd";
import React, { useEffect, useState } from "react";
import styles from "../../dashboard.less";
import { getDashboardInvRecStatePIChartAPI } from "../../service";
import InvDonute from "../InvDonute";

interface ModelProps {
  param: any;
  title: string;
}
const InvRecDonuteCard: React.FC<ModelProps> = (props) => {
  let { title, param } = props;
  const [invRecdonuteData, setInvRecdonuteData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboardInvRecDonuteData(param);
  }, [param]);

  const getDashboardInvRecDonuteData = async (param: any) => {
    if (param) {
      await getDashboardInvRecStatePIChartAPI({ param }).then((res: any) => {
        if (res && res != null) {
          const resData = res.map((item: any, i = 0) => {
            return {
              value: parseInt(item.value),
              status: item.invstatus,
              total: i + parseInt(item.value),
            };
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
export default InvRecDonuteCard;
