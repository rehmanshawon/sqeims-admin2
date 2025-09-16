import { useNotifications } from "@/context/NotificationContext";
import { BellOutlined } from "@ant-design/icons";
import { Button, Dropdown, Menu, Typography } from "antd";
import react, { useEffect, useState } from "react";
import { Link } from "umi";
import StyleSheet from "./index.less";

interface Notification {
  id: number;
  isRead: boolean;
  logo?: string;
  title: string;
  description: string;
  createdAt?: string;
}

const NotificationDropdown: react.FC = () => {
  let { notifications } = useNotifications();
  const [dropDownNotification, setDropDownNotification] = useState<
    Notification[]
  >([]);
  const hasNewNotifications = dropDownNotification.some(
    (notif) => !notif.isRead
  );

  dropDownNotification.sort((a, b) => {
    const dateA: any = new Date(a.createdAt);
    const dateB: any = new Date(b.createdAt);
    return dateB - dateA;
  });

  useEffect(() => {
    notifications = notifications.slice(0, 6);
    return setDropDownNotification(notifications);
  }, [notifications]);

  const menu = (
    <Menu className={StyleSheet.notification_menu}>
      <Menu.Item key="header">
        <div className={StyleSheet.header_section}>
          <span className={StyleSheet.notification_header}>NOTIFICATIONS</span>
          <Button className={StyleSheet.mark_all_read} type="link">
            Mark all as read
          </Button>
          <div id={StyleSheet.triangle_up}></div>
        </div>
      </Menu.Item>

      {dropDownNotification.map((item) => (
        <Menu.Item
          key={item.id}
          className={item.isRead ? StyleSheet.item_old : StyleSheet.item_new}
          style={{ margin: "-5px" }}
        >
          <div className={StyleSheet.notification_item_content}>
            <Typography.Text className={StyleSheet.notification_drop_title}>
              {item.title}
            </Typography.Text>
            <Typography.Text className={StyleSheet.notification_drop_date}>
              {item?.createdAt && "2024-04-22T10:00:00"}
            </Typography.Text>
          </div>
        </Menu.Item>
      ))}

      <Menu.Item
        key="see-all"
        className={StyleSheet.see_all_item}
        style={{ margin: "-5px" }}
      >
        <Link to="/notifications" className={StyleSheet.see_all_link}>
          See all notifications
        </Link>
      </Menu.Item>
    </Menu>
  );

  return (
    <Dropdown overlay={menu} trigger={["click"]}>
      <Button
        icon={<BellOutlined src="/icons/notification.svg" />}
        className={StyleSheet.bell_icon}
      >
        {hasNewNotifications && <span className={StyleSheet.bell_notify} />}
      </Button>
    </Dropdown>
  );
};

export default NotificationDropdown;
