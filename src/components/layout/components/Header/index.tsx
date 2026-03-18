import LogoZS from "@/components/Icons/Logo";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useScrollDirection } from "@/hooks/useScrollDirection";
import {
  BellSimple,
  ChatCircleDots,
  EnvelopeSimple,
  House,
  HouseLine,
  Info,
  MagnifyingGlass,
  Ranking,
  ShieldCheck,
  UserCircle,
  Users,
  Bell,
} from "@phosphor-icons/react";
import { Plus } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { NavLink, useNavigate } from "react-router-dom";
import NotificationBadge from "./NotificationBadge";
import FriendRequestBadge from "./FriendRequestBadge";
import HeaderProfile from "./HeaderProfile";
import { useMeQuery } from "@/features/user/tanstack/queries/me.query";

// import HeaderProfile from "./HeaderProfile";
// import FriendRequestBadge from "./FriendRequestBadge";
// import NotificationBadge from "./NotificationBadge";

interface HeaderProps {
  shouldHideBottomNav: boolean;
}

const Header: React.FC<HeaderProps> = ({ shouldHideBottomNav }) => {
  const { t } = useTranslation();
  const showNavbar = useScrollDirection();
  const navigate = useNavigate();

  const { data: me } = useMeQuery<any>({
    staleTime: 1000 * 60 * 10,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    refetchOnMount: false,
    select: (u) => ({
      username: u.username,
    }),
  });

  const [messageCount] = useState(5);

  const menuItems = [
    { label: t("menu_left.home"), icon: HouseLine, path: "/" },
    { label: t("menu_left.search"), icon: MagnifyingGlass, path: "/search" },
    {
      label: t("menu_left.profile"),
      icon: UserCircle,
      path: `/${me?.username}`,
    }, // tuỳ bạn
    {
      label: t("menu_left.notifications"),
      icon: BellSimple,
      path: "/notifications",
      badgeType: "notifications" as const,
    },
    {
      label: t("Chats"),
      icon: EnvelopeSimple,
      path: "/chats",
      badgeCount: messageCount,
    },
    {
      label: t("Bạn bè"),
      icon: Users,
      path: "/friends",
      badgeType: "friendRequests" as const,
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
    { key: "home", icon: House, path: "/", onAction: () => navigate("/") },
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
              {menuItems.map(
                ({ label, icon: Icon, path, badgeCount, badgeType }) => (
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
                    {({ isActive }) => {
                      const iconNode = (
                        <Icon
                          size={28}
                          weight={isActive ? "fill" : "regular"}
                          className="text-[#0f1419]"
                        />
                      );

                      // badge static
                      const withStaticBadge = (
                        <div className="relative">
                          {iconNode}
                          {typeof badgeCount === "number" && badgeCount > 0 && (
                            <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] flex items-center justify-center text-[11px] font-bold text-white bg-red-500 rounded-full">
                              {badgeCount > 99 ? "99+" : badgeCount}
                            </span>
                          )}
                        </div>
                      );

                      let finalIcon = withStaticBadge;

                      // badge dynamic (react-query separated)
                      if (badgeType === "notifications") {
                        finalIcon = (
                          <NotificationBadge>{iconNode}</NotificationBadge>
                        );
                      }

                      if (badgeType === "friendRequests") {
                        finalIcon = (
                          <FriendRequestBadge>{iconNode}</FriendRequestBadge>
                        );
                      }

                      return (
                        <>
                          {finalIcon}
                          <span className="hidden xl:block">{label}</span>
                        </>
                      );
                    }}
                  </NavLink>
                ),
              )}
            </nav>
          </div>

          {/* Create post */}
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
            <HeaderProfile />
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
