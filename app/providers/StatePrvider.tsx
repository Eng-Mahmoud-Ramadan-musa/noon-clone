"use client"
import { Provider } from "react-redux";
import { store } from "../context/store";
import { SocketProvider } from "../api/socket-Api";

export default function StateProvider({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <SocketProvider>{children}</SocketProvider>
    </Provider>
  );
}
