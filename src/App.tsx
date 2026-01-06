import { Fragment } from "react/jsx-runtime";
import MainPage from "./pages/MainPage";
import StartPage from "./pages/StartPage";
import { useAppSelector } from "./store/hook";

const App: React.FC = () => {
  const isLogin = useAppSelector((state) => state.auth.isLogin);
  return <Fragment>{isLogin ? <MainPage /> : <StartPage />}</Fragment>;
};

export default App;
