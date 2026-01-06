import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { useDispatch } from "react-redux";
import { login } from "../slice/auth-slice";
import LoadingSpinner from "@/components/Icons/LoadingSpinner";

const GoogleCallbackPage: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const accessToken = params.get("accessToken");
    const refreshToken = params.get("refreshToken");

    if (!accessToken || !refreshToken) {
      navigate("/"); // nếu thiếu token → về trang chủ
      return;
    }

    // ✅ Lưu cookie
    Cookies.set("access_token", accessToken, { expires: 1, sameSite: "Lax" });
    Cookies.set("refresh_token", refreshToken, { expires: 7, sameSite: "Lax" });

    dispatch(login());
    navigate("/");
  }, [navigate]);

  return (
    <div className="flex items-center justify-center h-screen">
      <LoadingSpinner />
    </div>
  );
};

export default GoogleCallbackPage;
