import { Pie } from "@ant-design/plots";
import styles from '../dashboard.less'

const InvDonute = (props: { recDonuteData: any; color: any }) => {
  const { recDonuteData, color } = props;
  const value = recDonuteData.reduce((a: any, b: any) => a + b.value, 0);

  const config = {
    appendPadding: 10,
    data: recDonuteData,
    angleField: "value",
    colorField: "status",
    color: color,
    radius: 1,
    innerRadius: 0.6,
    showTitle: true,
    label: false,
    legend: {
      offsetX: -12, 
      itemName: {
        style: {
          height: "19px",
          fontSize: 11,
          fill: "#504C4C",
          fontWeight: 700,
        },
      },
    },
    interactions: [
      {
        type: "element-selected",
      },
      {
        type: "element-active",
      },
    ],
    statistic: {
      title: false,
      content: {
        customHtml: () => (
          <>
            <span className={styles.invDonuteSpan1}>
              Total
            </span>
            <div className={styles.invDonuteSpan2}>{value}</div>
          </>
        ),
      },
    },
  };
  return <Pie {...config} style={{ height: "200px" }}  />;
};

export default InvDonute;
