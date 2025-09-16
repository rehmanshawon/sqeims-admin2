import { io, Socket } from "socket.io-client";
import secureLocalStorage from 'react-secure-storage'; 
import request1 from "@/utils/request";
import { getBaseUrl } from "@/utils/helper";


class NotificationService {
  private socket: Socket | null = null;

  connect(authToken: any) {
    this.socket = io(getBaseUrl(), {
      transportOptions: {
        polling: {
          extraHeaders: { Authorization: `${authToken}` }
        }
      }
    });

    this.socket.on('connect', () => {
      console.log('Connecteds to server');
      this.socket?.emit("get-notification-count");
    });

    this.socket.on('disconnect', () => {
      console.log('Disconnected from server');
    });
  }

  subscribeToNotificationsCount(callback: (count: any) => void) {
    if (!this.socket) {
      console.error('Socket.IO not connected.');
      return;
    }

    this.socket.on("notification-count", callback);
  }

  // getNotificationsList
  async getNotificationsList(params?: any, notificaitonstaus?: any) {
  const authToken = secureLocalStorage.getItem("accessToken");
    let URL = `in-app-notification`;
    const data = await request1(URL, {
      method: "GET",
      headers: {
        Authorization: "Bearer" + " " + authToken,
      },
    });
    return data;
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
    }
  }

}




export const notificationService = new NotificationService();
