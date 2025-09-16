import { Settings as LayoutSettings } from "@ant-design/pro-components";

/**
 * @name
 */
const navTheme = "light";

const Settings: LayoutSettings & {
  pwa?: boolean;
  logo?: string;
  secondaryColor?: string;
} = {
  navTheme: navTheme,
  colorPrimary: "#237964",
  logo: "/smarteis-logo.png",
  layout: "mix",
  contentWidth: "Fluid",
  secondaryColor: "#1a5c4b",
  fixedHeader: false,
  fixSiderbar: true,
  colorWeak: false,
  title: "",
  pwa: false,
  iconfontUrl: "",
};

export default Settings;
