import CountCard from "./CountCard";

const boxStyle = {
  border: "3px solid #77E4C7",
};

const labelFirstLineText = "Success Rate";

const textColor = {
  color: "#27705C",
};

const SuccessRateCard = ({ successRate }) => (
  <CountCard
    boxStyle={boxStyle}
    labelFirstLineText={labelFirstLineText}
    valueText={`${successRate}%`}
    icon="icons/successrate.svg"
    textColor={textColor}
  ></CountCard>
);

export default SuccessRateCard;
