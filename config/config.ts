// https://umijs.org/config/
import { defineConfig } from '@umijs/max';
import { join } from 'path';
import defaultSettings from './defaultSettings';
import proxy from './proxy';
import routes from './routes';
import localEnv  from './local'

const { REACT_APP_ENV  } = process.env;

export default defineConfig({
  /**
   * @name Enable hash mode
   * @description Let the product after build include hash suffix. Typically used for incremental releases and to avoid browser load caches.
   * @doc https://umijs.org/docs/api/config#hash
   */
  hash: true,

  esbuildMinifyIIFE: true,
  
  define: {
    AAD_CLIENT_ID: '',
    AAD_AUTHORITY: '',
    AAD_URI: '',
    AAD_API_SCOPE: '',
    API_BASE_URL: localEnv.api_base_path,
    // API_BASE_URL: 'http://localhost:3001',
    POWERBI_URL: '',
    UPLOAD_FILE_SIZE: 10,
    PAGINATION_SIZE: 10,
    ENABLE_AZURE_LOGIN: localEnv.enable_azure_login,
    CLIENT_ID: localEnv.azure_app_client_id,
    TENANT_ID: localEnv.azure_app_tenant_id,
    REDIRECT_URI: localEnv.azure_app_redirect_uri,
    ENABLE_SAML_LOGIN: localEnv.enable_saml_login,
    IRBM_BASE_URL: localEnv.irbm_base_url,
    IRBM_VALIDATION_CHECK_URL: localEnv.irbm_validation_check_url
  },
  /**
   * @name 兼容性设置
   * @description Setting ie11 is not necessarily perfectly compatible, you need to check all dependencies you use
   * @doc https://umijs.org/docs/api/config#targets
   */
  targets: {
    // ie: 11,
  },
  /**
   * @name 路由的配置，不在路由中引入的文件不会编译
   * @description 只支持 path，component，routes，redirect，wrappers，title 的配置
   * @doc https://umijs.org/docs/guides/routes
   */
  // umi routes: https://umijs.org/docs/routing
  routes,
  /**
   * @name 主题的配置
   * @description Although it is called a theme, it is actually just a variable setting of less
   * @doc antd theme settings for https://ant.design/docs/react/customize-theme-cn
   * @doc umi's theme configuration https://umijs.org/docs/api/config#theme
   */
  theme: {
    // If you don't want configProvide to dynamically set the theme, you need to set this to default
    // Only when set to variable can you use configProvide to dynamically set the main color
    'root-entry-name': 'variable',
    components: {
      Collapse: {
        /* here is your component tokens */
        headerBg:'777777'
      },
    },
  },
  /**
   * @name moment Internationalization configuration for
   * @description If there is no requirement for internationalization, the js package size can be reduced after opening
   * @doc https://umijs.org/docs/api/config#ignoremomentlocale
   */
  ignoreMomentLocale: true,
  /**
   * @name proxy configuration
   * @description You can let your local server proxy to your server, so that you can access the data of the server
   * @see It should be noted that the following agents can only be used during local development, and cannot be used after build。
   * @doc Agent introduction https://umijs.org/docs/guides/proxy
   * @doc proxy configuration https://umijs.org/docs/api/config#proxy
   */
  proxy: proxy[REACT_APP_ENV as keyof typeof proxy],
  /**
   * @name Fast Hot Update Configuration
   * @description A nice hot update component that can be retained when updating state
   */
  
  fastRefresh: true,
  //==============The following are the plugin configurations of max===============
  /**
   * @name dataflow plugin
   * @@doc https://umijs.org/docs/max/data-flow
   */
  model: {},
  /**
   * A global initial data stream that can be used to share data between plugins
   * @description It can be used to store some global data, such as user information, or some global state. The global initial state is created at the beginning of the entire Umi project.
   * @doc https://umijs.org/docs/max/data-flow#%E5%85%A8%E5%B1%80%E5%88%9D%E5%A7%8B%E7%8A%B6%E6%80%81
   */
  initialState: {},
  /**
   * @name layout plug-in
   * @doc https://umijs.org/docs/max/layout-menu
   */
  title: 'SQ eInvoice Management System',
  layout: {
    locale: true,
    ...defaultSettings,
  },
  /**
   * @name moment2dayjs plug-in
   * @description Replace moment in the project with dayjs
   * @doc https://umijs.org/docs/max/moment2dayjs
   */
  moment2dayjs: {
    preset: 'antd',
    plugins: ['duration'],
  },
  /**
   * @name Internationalization plugin
   * @doc https://umijs.org/docs/max/i18n
   */
  locale: {
    default : 'en-US',
    antd: true,
    // default true, when it is true, will use `navigator.language` overwrite default
    baseNavigator: true,
  },
  /**
   * @name antd plug-in
   * @description 内置了 babel import plug-in
   * @doc https://umijs.org/docs/max/antd#antd
   */
  antd: {},
  /**
   * @name Network request configuration
   * @description It provides a unified network request and error handling scheme based on the useRequest of axios and ahooks.
   * @doc https://umijs.org/docs/max/request
   */
  request: {},
  /**
   * @name 权限插件
   * @description Permission plugin based on initialState, initialState must be opened first
   * @doc https://umijs.org/docs/max/access
   */
  access: {},
  /**
   * @name <head> extra in script
   * @description 配置 <head> extra in script
   */
  headScripts: [
    // Solve the problem of white screen on first load
    { src: '/scripts/loading.js', async: true },
  ],
  //================ pro plugin configuration =================
  presets: ['umi-presets-pro'],
  favicons: ['/favicon.ico']
  
  // openAPI: [
  //   {
  //     requestLibPath: "import { request } from '@umijs/max'",
  //     // or use the online version
  //     // schemaPath: "https://gw.alipayobjects.com/os/antfincdn/M%24jrzTTYJN/oneapi.json"
  //     schemaPath: join(__dirname, 'oneapi.json'),
  //     mock: false,
  //   },
  //   {
  //     requestLibPath: "import { request } from '@umijs/max'",
  //     schemaPath: 'https://gw.alipayobjects.com/os/antfincdn/CA1dOm%2631B/openapi.json',
  //     projectName: 'swagger',
  //   },
  // ],
  // mfsu: {
  //   strategy: 'normal',
  // },
  // requestRecord: {},
});
