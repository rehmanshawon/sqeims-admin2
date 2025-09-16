import { Column } from "@ant-design/plots";
import { each, groupBy } from "@antv/util";

const InvRecStackedBar = (props: { recBarData: any; color: any }) => {
  const { recBarData, color } = props;
  const data = recBarData;
  const annotations: any[] = [];

  let max = 0;
  each(groupBy(data, "type"), (values, k) => {
    const value = values.reduce((a: any, b: any) => a + b.value, 0);
    max = max > value ? max : value;
    annotations.push({
      type: "text",
      position: [k, value],
      content: `${value}`,
      style: {
        height: "19px",
        textAlign: "center",
        fontSize: 11,
        fill: "#504C4C",
        fontWeight: 700,
      },
      offsetY: -10,
    });
  });
  const config = {
    data,
    isStack: true,
    xField: "type",
    yField: "value",
    yAxis: {
      min: 0,
      max: max * 2,
      label: false,
      grid: { line: { style: { lineWidth: 0 } } },
    },
    xAxis: {
      label: {
        formatter: function (value: string) {
          if (value.length > 15) {
            const words: string[] = value.split(" ");
            const firstWord: string = words[0] + "\n";
            const remainingWords: string[] = words.slice(1);
            const combined: string =
              remainingWords.length > 1
                ? remainingWords.map((word) => word[0].toUpperCase()).join("")
                : remainingWords.join(" ");
            return firstWord + combined;
          }
          return value;
        },
        style: {
          textAlign: "center",
          fontStyle: "normal",
          fontSize: 12,
          fontWeight: 700,
          height: "19px",
          fill: "#504C4C",
          lineDash: [10, 10],
        },
        autoHide: false,
        layout: "fixedOverlap",
      },
      grid: {
        line: { style: { lineWidth: 0 } },
        width: 10,
      },
    },
    seriesField: "status",
    color: color,
    label: false,
    minColumnWidth: 80,
    maxColumnWidth: 80,
    annotations,
    legend: {
      position: "top",
      layout: "horizontal",
      itemSpacing: 0,
      itemName: {
        style: {
          height: "19px",
          fontSize: 11,
          fill: "#504C4C",
          fontWeight: 700,
        },
      },
    },
  };

  return <Column {...config} style={{ height: "220px" }} />;
};

export default InvRecStackedBar;
