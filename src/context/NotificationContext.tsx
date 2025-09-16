import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { notificationService } from '@/services/notification/notificationService';
import secureLocalStorage from "react-secure-storage";
import { notificationsMockData } from '@/pages/Notification/mockData';

interface Notification {
    id: number;
    isRead: boolean;
    logo: string;
    title: string;
    description: string;
    createdAt: string;
}

interface NotificationContextType {
  notifications: Notification[];
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider: React.FC = ({ children }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    const authToken = secureLocalStorage.getItem("accessToken");
    notificationService.connect(authToken);
    notificationService.subscribeToNotificationsCount((counts: any) => {
   
        const { read, unread } = counts;
        const totalSum = read + unread;
        
        if (count === 0 || (count > 0 && count < totalSum)) {
            setCount(totalSum);

              notificationService.getNotificationsList()
                .then(response => {
                    // Extract data from the response
                    let data = response?.data;
                    if(data.length < 1) {
                      data = notificationsMockData;
                    }
                    // Update state with notifications data
                    setNotifications(data);
              })
              .catch(error => {
                    // Handle errors
                    console.error('Error fetching notifications:', error);
              });

        }

    });

    return () => {
      notificationService.disconnect();
    };

  }, []);

  // Wrap the creation of context value in useMemo
  const contextValue = useMemo(() => ({ notifications }), [notifications]);

  return (
    <NotificationContext.Provider value={contextValue }>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('NotificationProvider Not Worked');
  }
  return context;
};
