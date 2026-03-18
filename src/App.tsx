import { useEffect } from "react";
import { Fragment } from "react/jsx-runtime";
import { tokenService } from "./features/auth/services/token.service";
import {
  connectNotificationSocket,
  disconnectNotificationSocket,
} from "./lib/socket/socket.manager";
import MainPage from "./pages/MainPage";
import StartPage from "./pages/StartPage";
import { useAppSelector } from "./store/hook";
import { notificationSocket } from "./features/notifications/socket/notification.socket";

const App: React.FC = () => {
  const isLogin = useAppSelector((state) => state.auth.isLogin);
  const token = tokenService.getAccessToken();

  useEffect(() => {
    if (!token) return;
    const { userId } = tokenService.deCodeToken(token);

    connectNotificationSocket(token);
    notificationSocket.emit("notification:join", { userId });

    return () => {
      disconnectNotificationSocket();
    };
  }, [token]);

  return <Fragment>{isLogin ? <MainPage /> : <StartPage />}</Fragment>;
};

export default App;
