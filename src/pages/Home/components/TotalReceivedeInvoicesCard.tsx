import CountCard from "./CountCard";

const boxStyle = {
  background: "#D6C2E5",
};

const textColor = {
  color: "#744299",
};

const TotalReceivedeInvoicesCard = ({ totalReceived, year }) => {
  let labelFirstLineText = `Total Received e-Invoices in ${year}`;
  let labelSecondLineText = "";

  let valueTextCustomStyle, innerContainerCustomStyle, textContainerCustomStyle;
  if (totalReceived > 999) {
    textContainerCustomStyle = {
      padding: "4px",
    };
  }
  if (totalReceived > 9999) {
    labelFirstLineText = `Total Received e-Invoices in ${year}`;
    labelSecondLineText = "";
    innerContainerCustomStyle = {
      flexDirection: "column",
    };
    textContainerCustomStyle = {
      padding: "0px",
    };
    valueTextCustomStyle = {
      fontSize: "25px",
    };
  }

  return (
    <CountCard
      boxStyle={boxStyle}
      labelFirstLineText={labelFirstLineText}
      labelSecondLineText={labelSecondLineText}
      valueText={totalReceived}
      icon="icons/receive.svg"
      textColor={textColor}
      innerContainerCustomStyle={innerContainerCustomStyle}
      textContainerCustomStyle={textContainerCustomStyle}
      valueTextCustomStyle={valueTextCustomStyle}
    ></CountCard>
  );
};

export default TotalReceivedeInvoicesCard;
