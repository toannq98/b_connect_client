import { useNavigate } from "react-router-dom";
import NavbarTop from "./components/NavbarTop";
import PostList from "@/features/posts/pages/list";
import { useTranslation } from "react-i18next";
import { useAppSelector } from "@/store/hook";
import { useScrollDirection } from "@/hooks/useScrollDirection";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { FunnelPlus, Plus } from "lucide-react";
import { useState } from "react";
import SideDrawer from "@/components/SideDrawer";
import FilterSort from "@/features/posts/pages/list/components/FilterSort";
import { useMeQuery } from "@/features/user/tanstack/queries/me.query";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import { useProfile } from "@/features/user/hook/useProfile";

type ProfileSummary = {
  username: string;
  avatar?: string;
  fullName?: string;
};

const Homepage: React.FC = () => {
  const { t } = useTranslation();
  const { data: profile } = useMeQuery<ProfileSummary>({
    select: (u) => ({
      username: u.username,
      avatar: u.avatar ?? undefined,
      fullName: u.full_name ?? undefined,
    }),
  });
  const isLogin = useAppSelector((s) => s.auth.isLogin);
  const isMobile = useMediaQuery();
  const navigate = useNavigate();
  const showNavbar = useScrollDirection();
  const [openFilter, setOpenFilter] = useState<boolean>(false);

  return (
    <div>
      {/* Navbar */}
      {isMobile ? (
        <div
          className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ${
            showNavbar ? "translate-y-0" : "-translate-y-full"
          }`}
        >
          <NavbarTop />
        </div>
      ) : (
        <NavbarTop />
      )}

      {/* Nội dung */}
      <div className="pt-[60px] sm:pt-0">
        {isLogin && (
          <div className="p-4 border-b border-secondary-border flex gap-2 items-center">
            <Avatar className="w-10 h-10">
              <AvatarImage
                className="object-cover"
                src={profile?.avatar}
                alt="@shadcn"
              />
              <AvatarFallback>N/A</AvatarFallback>
            </Avatar>

            <div
              onClick={() => navigate("/post/create")}
              className="flex-1 cursor-pointer h-10 bg-[#f0f2f5] flex justify-start px-4 items-center rounded-4xl hover:bg-[#e4e6e9] text-[#65686C] font-medium"
            >
              {t("post.recruit_today")}
            </div>
            <div
              onClick={() => setOpenFilter(true)}
              className="lg:hidden w-[40px] flex justify-center cursor-pointer"
            >
              <FunnelPlus />
            </div>
          </div>
        )}
        <PostList />
        {/* Create post button */}
        {isLogin && (
          <div
            onClick={() => navigate("/post/create")}
            className={`${
              showNavbar ? "opacity-100" : "opacity-30"
            } sm:hidden fixed bottom-[70px] right-[30px] z-10 w-[50px] h-[50px] rounded-full bg-custom-color-5 shadow-custom-1 flex items-center justify-center mt-2 xl:hidden mx-auto`}
          >
            <Plus color="#fff" strokeWidth={3} />
          </div>
        )}
      </div>
      <SideDrawer open={openFilter} onClose={() => setOpenFilter(false)}>
        <FilterSort />
      </SideDrawer>
    </div>
  );
};

export default Homepage;
