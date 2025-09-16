const containerStyle = {
  width: "100%",
  height: "100%",
  paddingLeft: "10px",
  paddingRight: "10px",
  paddingTop: "10px",
  paddingBottom: "10px",
  borderRadius: "8px",
  flexDirection: "column",
  justifyContent: "center",
  display: "inline-flex",
};

const innerContainerStyle = {
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
};

const secondLineContainerStyle = {
  justifyContent: "space-between",
  alignItems: "center",
  display: "inline-flex",
  paddingTop: "10px",
};

const iconStyle = {
  marginRight: "8px",
};

const textContainerStyle = {
  padding: "1px",
  alignSelf: "center",
  textAlign: "center",
};

const labelTextStyle = {
  fontWeight: "700",
  lineHeight: "20px",
  fontSize: "12px",
};

const valueTextStyle = {
  fontSize: "30px",
  fontWeight: "700",
  lineHeight: "38px",
};

const CountCard = ({
  boxStyle,
  labelFirstLineText,
  labelSecondLineText = "",
  valueText,
  icon,
  textColor,
  innerContainerCustomStyle = {},
  textContainerCustomStyle = {},
  valueTextCustomStyle = {},
}) => (
  <div style={{ ...containerStyle, ...boxStyle }}>
    <div
      style={{
        ...innerContainerStyle,
        ...textColor,
        ...innerContainerCustomStyle,
      }}
    >
      <div style={{ ...textContainerStyle, ...textContainerCustomStyle }}>
        <div style={labelTextStyle}>
          {labelFirstLineText}
          {labelSecondLineText && <br />}
          <span style={{ whiteSpace: "nowrap" }}>{labelSecondLineText}</span>
        </div>
      </div>
      <div style={secondLineContainerStyle}>
        <img src={icon} alt="icon" style={iconStyle} />
        <div
          style={{
            ...valueTextStyle,
            ...valueTextCustomStyle,
            whiteSpace: "nowrap",
          }}
        >
          {valueText}
        </div>
      </div>
    </div>
  </div>
);

export default CountCard;
