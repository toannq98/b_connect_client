import React, { useState } from "react";
import { useNavigate } from "react-router";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { EnvelopeSimple } from "@phosphor-icons/react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { levelsMapping } from "@/constants/mappings";
import { useCancelFriend } from "@/features/friends/tanstack/mutations/cancel-friend.mutation";
import { useRequestFriend } from "@/features/friends/tanstack/mutations/request-friend.mutation";
import { RelationshipStatus } from "@/features/friends/types/relationship-status.type";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { useUnfriend } from "@/features/friends/tanstack/mutations/unfriend-friend.mutation";

// const isMyProFile = false;
// const isFriend = true;

interface ProfileCardProps {
  profile: any;
  isMyProfile: boolean;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ profile, isMyProfile }) => {
  const cancelFriendMutation = useCancelFriend();
  const requestFriendMutation = useRequestFriend();
  const unFriendMutation = useUnfriend();
  const [openConfirm, setOpenConfirm] = useState(false);

  const navigate = useNavigate();

  const handleCancelRequest = () => {
    cancelFriendMutation.mutate({
      receiverId: profile.id,
      username: profile.username,
    });
  };

  const handleAddRequestFriend = () => {
    requestFriendMutation.mutate({
      receiverId: profile.id,
      username: profile.username,
    });
  };

  const handleUnfriend = () => {};

  const renderRightButton = () => {
    if (isMyProfile) {
      return (
        <button
          onClick={() => navigate("/edit-profile")}
          className="border border-gray-300 text-sm px-4 py-1.5 rounded-full hover:bg-gray-100 font-semibold transition flex items-center gap-2"
        >
          Sửa thông tin
        </button>
      );
    }

    const status: RelationshipStatus = profile?.relationship_status;

    return (
      <div className="flex items-center gap-2">
        {/* Action button */}
        {status === "NONE" && (
          <button
            onClick={handleAddRequestFriend}
            className="border border-gray-300 text-sm px-4 py-1.5 rounded-full hover:bg-gray-100 font-semibold transition"
          >
            Thêm bạn
          </button>
        )}

        {status === "SENT" && (
          <button
            onClick={handleCancelRequest}
            className="border border-gray-300 text-sm px-4 py-1.5 rounded-full hover:bg-gray-100 font-semibold transition"
          >
            Huỷ yêu cầu
          </button>
        )}

        {status === "COOLDOWN" && (
          <button
            // onClick={handleReceivedRequest}
            disabled
            className="cursor-default opacity-50 border border-gray-300 text-sm px-4 py-1.5 rounded-full font-semibold"
          >
            Thêm bạn
          </button>
        )}

        {status === "FRIENDS" && (
          <Popover>
            <PopoverTrigger asChild>
              <button className="border border-gray-300 text-sm px-4 py-1.5 rounded-full hover:bg-gray-100 font-semibold transition">
                Bạn bè ▾
              </button>
            </PopoverTrigger>

            <PopoverContent
              align="end"
              className="w-40 p-2 border border-gray-200 rounded-lg shadow-md bg-white"
            >
              <button
                onClick={() => setOpenConfirm(true)}
                className="w-full text-left text-sm px-3 py-2 rounded-md hover:bg-gray-100 transition"
              >
                Huỷ kết bạn
              </button>
            </PopoverContent>
          </Popover>
        )}

        {status === "RECEIVED" && (
          <Popover>
            <PopoverTrigger asChild>
              <button className="border border-gray-300 text-sm px-4 py-1.5 rounded-full hover:bg-gray-100 font-semibold transition">
                Phản hồi
              </button>
            </PopoverTrigger>

            <PopoverContent
              align="end"
              className="w-40 p-2 border border-gray-200 rounded-lg shadow-md bg-white"
            >
              <button
                onClick={() => {}}
                className="w-full text-left text-sm px-3 py-2 rounded-md transition hover:bg-gray-100"
              >
                Xác nhận
              </button>
              <button
                onClick={() => {}}
                className="w-full text-left text-sm px-3 py-2 rounded-md transition hover:bg-gray-100"
              >
                Xoá lời mời
              </button>
            </PopoverContent>
          </Popover>
        )}
        {/* Message button */}
        <button className="border border-gray-300 w-[33.6px] h-[33.6px] rounded-full hover:bg-gray-100 flex items-center justify-center">
          <EnvelopeSimple className="text-[22px]" />
        </button>
      </div>
    );
  };

  return (
    <div className="max-w-[600px] mx-auto overflow-hidden bg-white">
      {/* Cover */}
      <div className="relative h-40 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center">
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/20" />

        {/* Equipment info */}
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-3 text-white text-sm font-medium">
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm hover:bg-white/20 transition">
            <span className="text-yellow-300 text-base">🏸</span>
            <span>Vợt: {profile?.racket_type ?? "N/A"}</span>
          </div>
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm hover:bg-white/20 transition">
            <span className="text-emerald-300 text-base">👟</span>
            <span>Giày: {profile?.shoe_type ?? "N/A"}</span>
          </div>
        </div>
      </div>

      {/* Avatar + Buttons */}
      <div className="relative px-4 pb-4">
        <div className="flex justify-between items-center">
          {/* Avatar */}
          <div className="relative -mt-12">
            <Avatar className="w-24 h-24">
              <AvatarImage
                className="object-cover"
                src={profile?.avatar}
                alt="@shadcn"
              />
              <AvatarFallback>N/A</AvatarFallback>
            </Avatar>
          </div>

          {renderRightButton()}
        </div>

        {/* Name + Handle */}
        <div className="mt-2">
          <h2 className="text-lg font-bold text-gray-800">
            {profile?.full_name ?? "N/A"}
          </h2>
          <span className="text-sm text-gray-500 block">
            Level: {levelsMapping[profile?.level]}
          </span>
        </div>
        {/* 👇 Thêm đoạn này */}
        <div className="flex items-center gap-4 mt-1 text-sm text-gray-600">
          <span className="text-sm">
            Giao lưu: <span className="font-bold">12</span>
          </span>
          <span className="text-sm">
            Đăng tuyển: <span className="font-bold">8</span>
          </span>
        </div>
      </div>
      <ConfirmDialog
        open={openConfirm}
        onOpenChange={setOpenConfirm}
        title="Huỷ kết bạn?"
        description={`Bạn có chắc muốn huỷ kết bạn với ${profile?.full_name}?`}
        onConfirm={() => {
          unFriendMutation.mutate({ friendId: profile.id });
          setOpenConfirm(false);
        }}
      />
    </div>
  );
};

export default ProfileCard;
