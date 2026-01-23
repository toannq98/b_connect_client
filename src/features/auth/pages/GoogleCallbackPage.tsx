import LoadingSpinner from "@/components/Icons/LoadingSpinner";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { tokenService } from "../services/token.service";
import { login } from "../slice/auth-slice";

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
    tokenService.setToken(accessToken, refreshToken);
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
