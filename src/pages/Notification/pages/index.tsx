import { PageContainer } from "@ant-design/pro-components";
import { NotificationProvider  } from '@/context/NotificationContext';
import NotificationList from "../component/NotificationList";
import { ConfigProvider } from "antd";
import enUS from "antd/es/calendar/locale/en_US";


const NotificationPage = () => {

  return (
    <ConfigProvider locale={enUS}>
        <NotificationProvider>
          <PageContainer>
              <NotificationList />
          </PageContainer>
        </NotificationProvider>
    </ConfigProvider>
  );
};

export default NotificationPage;
