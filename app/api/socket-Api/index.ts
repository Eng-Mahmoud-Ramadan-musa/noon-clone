import { useSocket, SocketProvider } from "./socket-client";

export { useSocket, SocketProvider };

export const socketEvents = {
  // Chat events
  SEND_MESSAGE: "send_message",
  RECEIVE_MESSAGE: "receive_message",
  JOIN_CHAT: "join_chat",
  LEAVE_CHAT: "leave_chat",
  TYPING: "typing",
  STOP_TYPING: "stop_typing",
  
  // Notification events
  NEW_NOTIFICATION: "new_notification",
  READ_NOTIFICATION: "read_notification",
  
  // Order events
  ORDER_STATUS_CHANGED: "order_status_changed",
  NEW_ORDER: "new_order",
  
  // Product events
  PRODUCT_STOCK_CHANGED: "product_stock_changed",
};