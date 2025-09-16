const { REACT_APP_ENV } = process.env;
const localEnv = {
  api_base_path:
    REACT_APP_ENV === "dev"
      ? "https://sqeims.skill-quotient.com"
      : "https://sqeims.skill-quotient.com",
};
export default localEnv;
