const boldTextStyle = {
  fontSize: "16px",
  fontWeight: "700",
};

const WelcomeText = ({ userName, style }) => (
  <div style={style}>
    Hi {userName},
    <br />
    <br />
    <span style={boldTextStyle}>Welcome to SMARTeIS portal</span>
    <br />
    In this portal, we facilitate e-invoices validation by IRBM
  </div>
);

export default WelcomeText;
