import LoadingSpinner from "@/components/Icons/LoadingSpinner";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useAcceptFriend } from "@/features/friends/tanstack/mutations/accpect-friend.mutation";
import { useRejectFriend } from "@/features/friends/tanstack/mutations/reject-friend.mutation";
import { useFindFriendReqeustQuery } from "@/features/friends/tanstack/queries/find-request-friend.query";
import SomethingWentWrongPage from "@/pages/SomethingWentWrongPage";
import { useNavigate } from "react-router";

const ResquestItem = (req: any) => {
  const navigate = useNavigate();
  const accpectFriend = useAcceptFriend();
  const rejectFriend = useRejectFriend();
  const { user, status } = req;
  // const [confirm, setConfirm] = useState<"accept" | "reject" | null>(null);
  const handleAcceptFriend = () => {
    accpectFriend.mutate({ senderId: user.id });
  };

  const handleRejectFriend = () => {
    rejectFriend.mutate({ senderId: user.id });
  };
  // console.log("status", status);

  return (
    <div className="relative justify-between flex gap-2 py-3 transition-all cursor-pointer shadow-custom-2 hover:shadow-custom-3 hover:z-10 border-transparent px-[16px]">
      <div className="flex items-center gap-3">
        <Avatar
          onClick={() => navigate(`/${user.username}`)}
          className="w-10 h-10"
        >
          <AvatarImage
            className="object-cover"
            src={user?.avatar}
            alt="@shadcn"
          />
          <AvatarFallback>N/A</AvatarFallback>
        </Avatar>
        <div>
          <h4
            onClick={() => navigate(`/${user.username}`)}
            className="font-medium text-gray-900"
          >
            {user.full_name}
          </h4>
        </div>
      </div>
      <div className="flex flex-row gap-2 shrink-0">
        {status === "ACCEPTED" ? (
          <button className="opacity-[0.5] cursor-not-allowed px-3 py-2 text-xs max-h-[36px] font-medium bg-gray-200 rounded-full hover:bg-gray-300 active:scale-[0.97] transition min-w-[73px]">
            Đã chấp nhận
          </button>
        ) : status === "REJECTED" ? (
          <button className="opacity-[0.5] cursor-not-allowed px-3 py-2 text-xs max-h-[36px] font-medium bg-gray-200 rounded-full hover:bg-gray-300 active:scale-[0.97] transition min-w-[73px]">
            Đã xoá yêu cầu
          </button>
        ) : (
          <>
            <button
              onClick={handleAcceptFriend}
              className="px-3 py-2 text-xs max-h-[36px] font-medium bg-[#00994C]/90 text-white rounded-full hover:bg-[#008d45] active:scale-[0.97] transition min-w-[73px]"
            >
              Xác nhận
            </button>
            <button
              onClick={handleRejectFriend}
              className="px-3 py-2 text-xs max-h-[36px] font-medium bg-gray-200 rounded-full hover:bg-gray-300 active:scale-[0.97] transition min-w-[73px]"
            >
              Xoá
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default function FriendRequests() {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
  } = useFindFriendReqeustQuery();

  // console.log('isLoading', isLoading);

  if (isLoading) return <LoadingSpinner />;
  if (isError) return <SomethingWentWrongPage />;
  // console.log('data', data);

  // 🔑 GỘP tất cả page thành 1 list
  const requests = data?.pages.flatMap((page: any) => page.data) ?? [];
  // console.log('requests', requests);

  return (
    <div className="flex flex-col bg-white text-gray-900">
      {/* Danh sách lời mời */}
      <ScrollArea className="flex-1 min-h-1">
        <div className="flex flex-col divide-y divide-gray-100 max-h-[calc(100vh-110px)]">
          {requests?.map((req: any) => {
            return <ResquestItem key={req.request_id} {...req} />;
          })}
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
