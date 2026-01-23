import LogoZS from "@/components/Icons/Logo";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { logoutUser } from "@/features/auth/tanstack";
import { useMeQuery } from "@/features/user/tanstack/queries/me.query";
import { useScrollDirection } from "@/hooks/useScrollDirection";
import { useAppSelector } from "@/store/hook";
import {
  Bell,
  BellSimple,
  ChatCircleDots,
  DotsThree,
  EnvelopeSimple,
  House,
  HouseLine,
  Info,
  MagnifyingGlass,
  Ranking,
  ShieldCheck,
  UserCircle,
  Users,
} from "@phosphor-icons/react";
import { Plus } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { NavLink, useNavigate } from "react-router-dom";
import LanguageSwitcher from "../../LanguageSwitcher";
import { useCountFriendReqeustQuery } from "@/features/friends/tanstack/queries/count-request-friend.query";

interface HeaderProps {
  shouldHideBottomNav: boolean;
}

type ProfileSummary = {
  username: string;
  avatar?: string;
  fullName?: string;
};

const Header: React.FC<HeaderProps> = ({ shouldHideBottomNav }) => {
  const { t } = useTranslation();
  const { data: requestFriendCount } = useCountFriendReqeustQuery();

  const { data: profile } = useMeQuery<ProfileSummary>({
    select: (u) => ({
      username: u.username,
      avatar: u.avatar ?? undefined,
      fullName: u.full_name ?? undefined,
    }),
  });

  // console.log("username", username);

  const showNavbar = useScrollDirection();
  // const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const isLogin = useAppSelector((state) => state.auth.isLogin);
  const [notificationsCount, setNotificationsCount] = useState(3);
  const [messageCount, setMessageCount] = useState(5);
  // const [friendRequestCount, setFriendRequestCount] = useState(2); // ✅ mới thêm

  const handleLogout = () => {
    logoutUser();
  };

  const menuItems = [
    { label: t("menu_left.home"), icon: HouseLine, path: "/" },
    { label: t("menu_left.search"), icon: MagnifyingGlass, path: "/search" },
    {
      label: t("menu_left.profile"),
      icon: UserCircle,
      path: `/${profile?.username}`,
    },
    {
      label: t("menu_left.notifications"),
      icon: BellSimple,
      path: "/notifications",
      badgeCount: notificationsCount,
    },
    {
      label: t("Chats"),
      icon: EnvelopeSimple,
      path: "/chats",
      badgeCount: messageCount,
    },
    {
      label: t("Bạn bè"), // ✅ Lời mời kết bạn
      icon: Users,
      path: "/friends",
      badgeCount: requestFriendCount,
    },
    {
      label: t("menu_left.active_members"),
      icon: Ranking,
      path: "/player-ranking",
    },
    {
      label: t("menu_left.trusted_recruiters"),
      icon: ShieldCheck,
      path: "/trusted-recruiters",
    },
    { label: t("menu_left.about"), icon: Info, path: "/about" },
  ];

  const navItems = [
    {
      key: "home",
      icon: House,
      path: "/",
      onAction: () => navigate("/"),
    },
    {
      key: "search",
      icon: MagnifyingGlass,
      path: "/search",
      onAction: () => navigate("/search"),
    },
    {
      key: "notifications",
      icon: Bell,
      path: "/notifications",
      onAction: () => navigate("/notifications"),
    },
    {
      key: "chats",
      icon: ChatCircleDots,
      path: "/chats",
      onAction: () => navigate("/chats"),
    },
    {
      key: "menu",
      icon: UserCircle,
      path: "/menu-mobile",
      onAction: () => navigate("/menu-mobile"),
    },
  ];

  return (
    <>
      {/* Sidebar (desktop) */}
      <aside className="hidden fixed w-[88px] xl:w-[275px] sm:flex top-0 h-full flex-col justify-between">
        <div className="overflow-y-auto h-full flex flex-col px-[8px]">
          <div>
            <div className="p-2">
              <LogoZS />
            </div>

            <nav className="flex flex-col">
              {menuItems.map(({ label, icon: Icon, path, badgeCount }) => (
                <NavLink
                  key={label}
                  to={path}
                  className={({ isActive }) =>
                    `flex items-center gap-3 p-3 rounded-full mx-auto w-fit xl:w-full text-[18px] hover:bg-gray-100 justify-center xl:justify-start ${
                      isActive
                        ? "font-bold text-[#0f1419]"
                        : "text-[#0f1419] font-normal"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <div className="relative">
                        <Icon
                          size={28}
                          weight={isActive ? "fill" : "regular"}
                          className="text-[#0f1419]"
                        />
                        {typeof badgeCount === "number" && badgeCount > 0 && (
                          <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] flex items-center justify-center text-[11px] font-bold text-white bg-red-500 rounded-full">
                            {badgeCount > 99 ? "99+" : badgeCount}
                          </span>
                        )}
                      </div>
                      <span className="hidden xl:block">{label}</span>
                    </>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>

          {/* Nút tạo bài đăng */}
          <div className="mt-4 w-[90%] hidden xl:block">
            <button
              onClick={() => navigate("/post/create")}
              className="bg-primary w-full text-[17px] font-bold text-white h-[50px] rounded-full hover:bg-[#248959]"
            >
              {t("post.create_post")}
            </button>
          </div>

          <div
            onClick={() => navigate("/post/create")}
            className="w-[50px] h-[50px] rounded-full bg-primary flex items-center justify-center shadow mt-2 xl:hidden mx-auto"
          >
            <Plus color="#fff" strokeWidth={3} />
          </div>

          {/* Profile */}
          <div className="mt-auto">
            {isLogin ? (
              <div className="my-[12px]">
                <Popover>
                  <PopoverTrigger asChild>
                    <button className="flex items-center justify-between mx-auto w-fit xl:w-full p-3 hover:bg-gray-100 rounded-4xl">
                      <div className="flex items-center gap-2">
                        {/* <img
                          className="w-10 h-10 rounded-full"
                          alt="avt"
                          src="https://i.pravatar.cc/150?img=12"
                        /> */}
                        <Avatar className="w-10 h-10">
                          <AvatarImage
                            className="object-cover"
                            src={profile?.avatar}
                            alt="@shadcn"
                          />
                          <AvatarFallback>N/A</AvatarFallback>
                        </Avatar>
                        <div className="hidden xl:block text-left">
                          <p className="text-sm font-semibold">
                            {profile?.fullName ?? "N/A"}
                          </p>
                          <p className="text-xs text-gray-500">
                            @{profile?.username ?? "N/A"}
                          </p>
                        </div>
                      </div>
                      <DotsThree
                        size={22}
                        weight="bold"
                        className="text-gray-500 hidden xl:block"
                      />
                    </button>
                  </PopoverTrigger>
                  <PopoverContent align="start" className="w-[259px] py-3 px-0">
                    <div className="px-4 py-2">
                      <LanguageSwitcher />
                    </div>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                    >
                      Log out @nongtoan98
                    </button>
                  </PopoverContent>
                </Popover>
              </div>
            ) : (
              <div className="my-[12px] h-[64px] flex justify-center items-center">
                <LanguageSwitcher />
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Bottom Nav (mobile) */}
      {!shouldHideBottomNav && (
        <div className="block sm:hidden">
          <nav
            className={`fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-secondary-border shadow-lg ${
              showNavbar ? "opacity-100" : "opacity-30"
            }`}
          >
            <nav className="flex justify-around items-center h-[50px]">
              {navItems.map(({ key, path, icon: Icon, onAction }) => (
                <NavLink
                  key={key}
                  to={path}
                  onClick={() => onAction()}
                  className="flex flex-col items-center justify-center cursor-pointer flex-1"
                >
                  {({ isActive }) => (
                    <Icon
                      size={30}
                      weight={isActive ? "fill" : "regular"}
                      className="text-[#0f1419]"
                    />
                  )}
                </NavLink>
              ))}
            </nav>
          </nav>
          <div className="h-14" />
        </div>
      )}
    </>
  );
};

export default Header;
