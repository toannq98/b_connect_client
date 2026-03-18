import LanguageSwitcher from "@/components/LanguageSwitcher";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { logoutUser } from "@/features/auth/tanstack";
import { useMeQuery } from "@/features/user/tanstack/queries/me.query";
import { useAppSelector } from "@/store/hook";
import { DotsThree } from "@phosphor-icons/react";

type ProfileSummary = {
  username: string;
  avatar?: string;
  fullName?: string;
};

export default function HeaderProfile() {
  const isLogin = useAppSelector((state) => state.auth.isLogin);

  const { data: profile } = useMeQuery<ProfileSummary>({
    staleTime: 1000 * 60 * 10, // 10 phút (me ít thay đổi)
    select: (u) => ({
      username: u.username,
      avatar: u.avatar ?? undefined,
      fullName: u.full_name ?? undefined,
    }),
  });

  const handleLogout = () => logoutUser();

  if (!isLogin) {
    return (
      <div className="my-[12px] h-[64px] flex justify-center items-center">
        <LanguageSwitcher />
      </div>
    );
  }

  return (
    <div className="my-[12px]">
      <Popover>
        <PopoverTrigger asChild>
          <button className="flex items-center justify-between mx-auto w-fit xl:w-full p-3 hover:bg-gray-100 rounded-4xl">
            <div className="flex items-center gap-2">
              <Avatar className="w-10 h-10">
                <AvatarImage
                  className="object-cover"
                  src={profile?.avatar}
                  alt="@shadcn"
                />
                <AvatarFallback>N/A</AvatarFallback>
              </Avatar>

              <div className="hidden xl:block text-left">
                <p className="text-sm font-semibold">{profile?.fullName ?? "N/A"}</p>
                <p className="text-xs text-gray-500">@{profile?.username ?? "N/A"}</p>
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
            Log out @{profile?.username ?? ""}
          </button>
        </PopoverContent>
      </Popover>
    </div>
  );
}
