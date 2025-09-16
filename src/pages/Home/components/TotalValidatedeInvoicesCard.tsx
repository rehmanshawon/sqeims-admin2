import CountCard from "./CountCard";

const boxStyle = {
  background: "#77E4C7",
};

const textColor = {
  color: "#27705C",
};

const TotalValidatedeInvoicesCard = ({ totalValidated, year }) => {
  let labelFirstLineText = `Total Validated e-Invoices in ${year}`;
  let labelSecondLineText = "";

  let valueTextCustomStyle, innerContainerCustomStyle, textContainerCustomStyle;
  if (totalValidated > 999) {
    textContainerCustomStyle = {
      padding: "4px",
    };
  }
  if (totalValidated > 9999) {
    labelFirstLineText = `Total Validated e-Invoices in ${year}`;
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
      valueText={totalValidated}
      icon="icons/validate.svg"
      textColor={textColor}
      innerContainerCustomStyle={innerContainerCustomStyle}
      textContainerCustomStyle={textContainerCustomStyle}
      valueTextCustomStyle={valueTextCustomStyle}
    ></CountCard>
  );
};

export default TotalValidatedeInvoicesCard;
