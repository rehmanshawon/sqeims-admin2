import { Col, Divider, List, Row, Skeleton } from "antd";
import { useEffect, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import { useNotifications  } from '@/context/NotificationContext';

import StyleSheet from '../pages/index.less'

interface Notification {
  id: number;
  isRead: boolean;
  logo: string;
  title: string;
  description: string;
  createdAt: string;
}

const NotificationList = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<Notification[]>([]);
  const { notifications } = useNotifications();
  function getNotifications(type: string): any {
    const filteredNotifications = data.filter((notification) => {
      const notificationDate = new Date(notification.createdAt);
      const today = new Date();
      if (type === "today") {
        return notificationDate.toDateString() === today.toDateString();
      } else {
        return notificationDate.toDateString() !== today.toDateString();
      }
    }).sort((a, b) => {
      const dateA: any = new Date(a.createdAt);
      const dateB: any = new Date(b.createdAt);
      return dateB - dateA;
    });

    return filteredNotifications;
  }

  function dateAndTimeFormat(value: string): string {
    const options = {
      year: "numeric", month: "long", day: "numeric", 
      hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true
    }
    return new Date(value).toLocaleString("en-US", options);
  }

  const loadMoreData = () => {
    if (!loading) {
      setData([...notifications]);
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMoreData();
  }, [notifications]);

  const todayNotifications = getNotifications("today");
  const earlierNotifications = getNotifications("earliar");
  
  return (
      <Row className={StyleSheet.scrollableDiv} id={StyleSheet.scrollableDiv}>
        <Col xs={20} sm={20} md={20}>
          <InfiniteScroll
            dataLength={data.length}
            next={loadMoreData}
            hasMore={data.length < 50} 
            loader={<Skeleton avatar paragraph={{ rows: 1 }} active />}
            endMessage={<Divider plain>End of notifications </Divider>}
            scrollableTarget="scrollableDiv" 
          >
            {todayNotifications.length > 0 && (
              <>
                <h1 className={StyleSheet.sectionTitle}>Today</h1>
                <List
                  style={{}}
                  dataSource={todayNotifications}
                  renderItem={(item: Notification) => (
                    <List.Item
                      key={item.id}
                      className={StyleSheet.item_list}
                    >
                      <List.Item.Meta
                        avatar={
                          <img
                            className={StyleSheet.notification_logo}
                            src='/icons/document.svg'
                            alt="Logo"
                          />
                        }
                        title={
                          <span className={item.isRead ? `${StyleSheet.notification_title} ${StyleSheet.read}` : StyleSheet.notification_title }>
                            
                            {item.title}
                          </span>
                        }
                        description={
                          <span className={item.isRead ? `${StyleSheet.notification_description} ${StyleSheet.read}` : StyleSheet.notification_description }>
                            
                            {item.description}
                          </span>
                        }
                      />
                      <div className={StyleSheet.notification_date}>
                        {dateAndTimeFormat(item.createdAt)}
                      </div>
                    </List.Item>
                  )}
                />
              <Divider style={{ border: "none" }} />
              </>
            )}

            <h1 className={StyleSheet.sectionTitle}>EARLIER</h1>
            <List
              style={{}}
              dataSource={earlierNotifications}
              renderItem={(item: Notification) => (
                <List.Item
                  key={item.id}
                  className={StyleSheet.item_list}
                >
                  <List.Item.Meta
                    avatar={
                      <img
                        className={StyleSheet.notification_logo}
                        src='/icons/document.svg'
                        alt="Logo"
                      />
                    }
                    title={

                      <span className={item.isRead ? `${StyleSheet.notification_title} ${StyleSheet.read}` : StyleSheet.notification_title } >
                        {item.title}
                      </span>
                    }
                    description={
                      <span className={item.isRead ? `${StyleSheet.notification_description} ${StyleSheet.read}` : StyleSheet.notification_description }>
                        {item.description}
                      </span>
                    }
                  />
                  <div className={StyleSheet.notification_date}>
                    {dateAndTimeFormat(item.createdAt)}
                  </div>
                </List.Item>
              )}
            />
          </InfiniteScroll>
        </Col>
      </Row>
  );
  
};

export default NotificationList;
