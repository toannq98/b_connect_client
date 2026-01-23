import { ConfirmDialog } from "@/components/ConfirmDialog";
import LoadingSpinner from "@/components/Icons/LoadingSpinner";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useRequestFriend } from "@/features/friends/tanstack/mutations/request-friend.mutation";
import { useUnfriend } from "@/features/friends/tanstack/mutations/unfriend-friend.mutation";
import { useFindFriendQuery } from "@/features/friends/tanstack/queries/find-friend.query";
import SomethingWentWrongPage from "@/pages/SomethingWentWrongPage";
import { useState } from "react";
import { useNavigate } from "react-router";

const Item = ({ onUnfriend, ...friend }: any) => {
  const navigate = useNavigate();

  const requestFriendMutation = useRequestFriend();
  // const [isFriend, setisFriend] = useState<boolean>(false);
  // const handleUnfriend = () => {
  //   unFriendMutation.mutate({ friendId: friend.id });
  // };
  const handleAddFriend = () => {
    requestFriendMutation.mutate({
      receiverId: friend.id,
      username: friend.username,
    });
  };
  return (
    <div className="relative justify-between flex gap-2 py-3 transition-all cursor-pointer shadow-custom-2 hover:shadow-custom-3 hover:z-10 border-transparent px-[16px]">
      <div className="flex items-center gap-3">
        <Avatar
          onClick={() => navigate(`/${friend.username}`)}
          className="w-10 h-10"
        >
          <AvatarImage
            className="object-cover"
            src={friend?.avatar}
            alt="@shadcn"
          />
          <AvatarFallback>N/A</AvatarFallback>
        </Avatar>
        <div>
          <h4
            onClick={() => navigate(`/${friend.username}`)}
            className="font-medium text-gray-900"
          >
            {friend.full_name}
          </h4>
        </div>
      </div>

      <div className="flex flex-row gap-2 shrink-0">
        {friend?.relationship_status === "NONE" ? (
          <button
            onClick={handleAddFriend}
            className="max-h-[38px] px-3 py-2 text-xs font-medium bg-[#00994C]/90 text-white rounded-full hover:bg-[#008d45] active:scale-[0.97] transition min-w-[73px]"
          >
            Thêm bạn
          </button>
        ) : (
          <button
            onClick={onUnfriend}
            className="max-h-[38px] px-3 py-2 text-xs font-medium bg-gray-200 rounded-full hover:bg-gray-300 active:scale-[0.97] transition min-w-[73px]"
          >
            Huỷ kết bạn
          </button>
        )}
      </div>
    </div>
  );
};

export default function FriendList() {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
  } = useFindFriendQuery();

  const unFriendMutation = useUnfriend();

  const [selectedFriend, setSelectedFriend] = useState<any>(null);
  const [openConfirm, setOpenConfirm] = useState(false);

  if (isLoading) return <LoadingSpinner />;
  if (isError) return <SomethingWentWrongPage />;
  // console.log('data', data);

  // 🔑 GỘP tất cả page thành 1 list
  const friends = data?.pages.flatMap((page: any) => page.data) ?? [];
  // console.log('requests', requests);
  return (
    <div className="flex flex-col bg-white text-gray-900">
      <ConfirmDialog
        open={openConfirm}
        onOpenChange={setOpenConfirm}
        title="Huỷ kết bạn?"
        description={`Bạn có chắc muốn huỷ kết bạn với ${selectedFriend?.full_name}?`}
        onConfirm={() => {
          selectedFriend &&
            unFriendMutation.mutate({ friendId: selectedFriend.id });
          setOpenConfirm(false);
        }}
      />
      {/* Danh sách lời mời */}
      <ScrollArea className="flex-1 min-h-1">
        <div className="flex flex-col divide-y divide-gray-100 max-h-[calc(100vh-110px)]">
          {friends.map((f) => (
            <Item
              key={f.id}
              {...f}
              onUnfriend={() => {
                setSelectedFriend(f);
                setOpenConfirm(true);
              }}
            />
          ))}
        </div>
        <div className="h-1" />
        {hasNextPage && (
          <div className="flex justify-center py-4 bg-white">
            <button
              onClick={() => fetchNextPage()}
              disabled={isFetchingNextPage || !hasNextPage}
              className="
                px-4 py-2 text-sm font-medium rounded-full transition-all
                bg-gray-100 text-gray-700 shadow-custom-2
                hover:bg-gray-200 hover:shadow-custom-3
                disabled:bg-gray-300
                disabled:text-gray-400
                disabled:shadow-none
                disabled:cursor-not-allowed
                disabled:hover:bg-gray-300
              "
            >
              {isFetchingNextPage ? "Đang tải..." : "Xem thêm"}
            </button>
          </div>
        )}
      </ScrollArea>
    </div>
  );
}
