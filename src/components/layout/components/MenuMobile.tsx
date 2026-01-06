import LogoZS from "@/components/Icons/Logo";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { logout } from "@/features/auth/slice/auth-slice";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import {
  BellSimple,
  HouseLine,
  Info,
  MagnifyingGlass,
  ShieldCheck,
  UserCircle,
  UsersThree,
} from "@phosphor-icons/react";
import { LogOut } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { NavLink, useNavigate } from "react-router";

const notificationsCount = 5;
const MenuMobile: React.FC = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const isLogin = useAppSelector((state) => state.auth.isLogin);
  const isMobile = useMediaQuery();
  const [mounted, setMounted] = useState(false);

  // ✅ Đánh dấu đã mount để tránh redirect sớm
  useEffect(() => {
    setMounted(true);
  }, []);

  // ✅ Khi đã mount, nếu không phải mobile thì redirect
  useEffect(() => {
    if (mounted && !isMobile) {
      navigate("/");
    }
  }, [mounted, isMobile, navigate]);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  const menuItems = [
    { label: t("menu_left.home"), icon: HouseLine, path: "/" },
    { label: t("menu_left.search"), icon: MagnifyingGlass, path: "/search" },
    { label: t("menu_left.profile"), icon: UserCircle, path: "/profile" },
    {
      label: t("menu_left.notifications"),
      icon: BellSimple,
      path: "/notifications",
      hasBadge: true,
    },
    {
      label: t("menu_left.active_members"),
      icon: UsersThree,
      path: "/player-ranking",
    },
    {
      label: t("menu_left.trusted_recruiters"),
      icon: ShieldCheck,
      path: "/trusted-recruiters",
    },
    { label: t("menu_left.about"), icon: Info, path: "/about" },
  ];
  return (
    <aside className="w-full flex top-0 h-full  flex-col justify-between">
      <div className="overflow-y-auto h-full flex flex-col px-[16px]">
        {/* Logo + Menu */}
        <div>
          {/* Logo */}
          <div className="py-4 flex justify-between items-center">
            <LogoZS />
            <LanguageSwitcher />
          </div>
          {isLogin && (
            <div
              // onClick={() => navigate("/profile")}
              className="flex items-center justify-between mx-auto w-full p-3 bg-gray-100 rounded-4xl"
            >
              <div className="flex items-center gap-2">
                <img
                  className="w-10 h-10 flex items-center justify-center rounded-full"
                  alt="avt"
                  src="https://i.pravatar.cc/150?img=12"
                ></img>
                <div className="text-left">
                  <p className="text-sm font-semibold">Nong Toan</p>
                  <p className="text-xs text-gray-500">LV: TBY</p>
                </div>
              </div>
              <div onClick={handleLogout} className="flex gap-2 pr-1">
                <LogOut /> Đăng xuất
              </div>
            </div>
          )}

          {/* Menu items */}
          <nav className="flex flex-col">
            {menuItems.map(({ label, icon: Icon, path, hasBadge }) => (
              <NavLink
                key={label}
                to={path}
                className={({ isActive }) =>
                  `flex items-center gap-3 p-3 rounded-full mx-auto w-full text-[18px] hover:bg-gray-100 justify-start ${
                    isActive
                      ? "font-bold text-[#0f1419] hover:text-[#0f1419]"
                      : "text-[#0f1419] hover:text-[#0f1419] font-normal"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div className="relative">
                      <Icon
                        size={28}
                        weight="duotone"
                        className={isActive ? "text-black" : "text-gray-500"}
                      />
                      {hasBadge && notificationsCount > 0 && (
                        <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] flex items-center justify-center text-[11px] font-bold text-white bg-red-500 rounded-full">
                          {notificationsCount > 99 ? "99+" : notificationsCount}
                        </span>
                      )}
                    </div>
                    <span>{label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Post button */}
        <div className="mt-4 w-full max-w-[200px]">
          <button
            onClick={() => navigate("/post/create")}
            className="bg-primary w-full text-[17px] font-bold text-white h-[50px] rounded-full hover:bg-[#248959]"
          >
            {t("post.create_post")}
          </button>
        </div>
      </div>
    </aside>
  );
};

export default MenuMobile;
