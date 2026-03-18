import BackNav from "@/components/BackNav";
import LoadingSpinner from "@/components/Icons/LoadingSpinner";
import { InfiniteList } from "@/components/InfiniteList";
import Tabs, { type TabItem } from "@/components/Tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import SomethingWentWrongPage from "@/pages/SomethingWentWrongPage";
import { formatFromNow } from "@/utils/format-date";
import clsx from "clsx";
import { useState } from "react";
import { useFindNotificationQuery } from "../../tanstack/queries/find-notification.query";
import { useNavigate } from "react-router";

export type NotificationType =
  | "FRIEND_REQUEST"
  | "MATCH_JOIN_REQUEST"
  | "MATCH_JOIN_RESPONSE"
  | "MATCH_REVIEW"
  | "GENERAL"
  | "MATCH_PLAYER_JOINED" // ✅ user đã tham gia trận cầu của host
  | "MATCH_PLAYER_LEFT"; // ✅ user đã rời trận cầu của host

export interface NotificationItem {
  id: string;
  type: NotificationType;
  message: string;
  senderName?: string;
  matchName?: string;
  isRead: boolean;
  createdAt: string;
}

export const notifications: NotificationItem[] = [
  {
    id: "1",
    type: "FRIEND_REQUEST",
    senderName: "Nguyễn Văn A",
    message: "đã gửi cho bạn lời mời kết bạn",
    isRead: false,
    createdAt: "2025-10-14T07:30:00Z",
  },
  {
    id: "2",
    type: "MATCH_JOIN_REQUEST",
    senderName: "Lê Hữu B",
    matchName: "Trận cầu sáng chủ nhật",
    message: "muốn tham gia trận cầu của bạn",
    isRead: false,
    createdAt: "2025-10-14T06:10:00Z",
  },
  {
    id: "3",
    type: "MATCH_JOIN_RESPONSE",
    senderName: "Trần Minh C",
    matchName: "Trận cầu chiều thứ 7",
    message: "Host đã xác nhận yêu cầu tham gia của bạn",
    isRead: true,
    createdAt: "2025-10-13T13:45:00Z",
  },
  {
    id: "4",
    type: "MATCH_REVIEW",
    senderName: "Phạm Đức D",
    matchName: "Trận cầu buổi tối",
    message: "đã đánh giá trận cầu của bạn ⭐⭐⭐⭐☆",
    isRead: false,
    createdAt: "2025-10-13T10:30:00Z",
  },
  {
    id: "5",
    type: "GENERAL",
    message: "Ứng dụng sẽ bảo trì lúc 22:00 tối nay.",
    isRead: true,
    createdAt: "2025-10-12T09:00:00Z",
  },
  {
    id: "6",
    type: "MATCH_PLAYER_JOINED",
    senderName: "Nguyễn Văn E",
    matchName: "Trận cầu chiều thứ 3",
    message: "đã tham gia trận cầu của bạn",
    isRead: false,
    createdAt: "2025-10-14T08:00:00Z",
  },
  {
    id: "7",
    type: "MATCH_PLAYER_LEFT",
    senderName: "Lê Hữu F",
    matchName: "Trận cầu buổi sáng",
    message: "đã rời khỏi trận cầu của bạn",
    isRead: true,
    createdAt: "2025-10-14T09:20:00Z",
  },
];

const tabItems: TabItem[] = [
  {
    key: "all",
    label: "Tất cả",
  },
  {
    key: "host",
    label: "Chủ phòng",
  },
  {
    key: "player",
    label: "Người chơi",
  },
];

// const formatDate = (date: string) => {
//   return new Date(date).toLocaleString("vi-VN", {
//     hour: "2-digit",
//     minute: "2-digit",
//     day: "2-digit",
//     month: "2-digit",
//   });
// };

const NotiItem = (item: any) => {
  const navigate = useNavigate();

  const [actionStatus, setActionStatus] = useState<
    "accepted" | "rejected" | null
  >(null);

  const handleAction = (item: any, action: "accept" | "cancel") => {
    console.log(`${action} request of`, item);
    setActionStatus(action === "accept" ? "accepted" : "rejected");
  };

  return (
    <div
      key={item.id}
      className={clsx(
        "relative flex flex-col gap-2 py-3 px-[16px] transition-all cursor-pointer border-b shadow-custom-2 hover:shadow-custom-3 hover:z-10 border-transparent",
        item.isRead ? "bg-[#f2f6fc]" : "bg-white",
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0 pr-3">
          <div
            className={clsx(
              "text-[15px] leading-snug",
              item.is_read
                ? "text-gray-700 font-medium"
                : "text-gray-900 font-semibold",
            )}
          >
            {item?.actor && (
              <div className="flex items-center gap-2">
                <Avatar
                  onClick={() => navigate(`/${item?.actor?.username}`)}
                  className="w-10 h-10"
                >
                  <AvatarImage
                    className="object-cover"
                    src={item?.actor?.avatar}
                    alt="@shadcn"
                  />
                  <AvatarFallback>N/A</AvatarFallback>
                </Avatar>
                <span className="flex-1 line-clamp-2">
                  <span
                    onClick={() => navigate(`/${item?.actor?.username}`)}
                    className="font-semibold text-gray-900"
                  >
                    {item?.actor?.full_name}
                  </span>{" "}
                  <span className="font-normal text-gray-600 ">
                    {item.content}
                  </span>
                </span>
                <div className="text-xs text-gray-400 w-[50px] text-right">
                  {formatFromNow(item.created_at)}
                </div>
              </div>
            )}
          </div>

          {/* ✅ Hiển thị trạng thái phản hồi */}
          {actionStatus && (
            <p className="mt-1 text-sm font-normal text-gray-500">
              {item.type === "FRIEND_REQUEST" &&
                (actionStatus === "accepted"
                  ? "✅ Bạn đã chấp nhận lời mời kết bạn"
                  : "❌ Bạn đã xoá yêu cầu kết bạn")}
              {item.type === "MATCH_JOIN_REQUEST" &&
                (actionStatus === "accepted"
                  ? "✅ Bạn đã chấp nhận yêu cầu tham gia trận cầu"
                  : "❌ Bạn đã xoá yêu cầu tham gia trận cầu")}
            </p>
          )}
        </div>

        {/* Nút hành động chỉ hiển thị khi chưa có trạng thái */}
        {!actionStatus &&
          (item.type === "FRIEND_REQUEST" ||
            item.type === "MATCH_JOIN_REQUEST") && (
            <div className="flex flex-col gap-1 shrink-0">
              <button
                onClick={() => handleAction(item, "accept")}
                className="px-2.5 py-1 text-xs font-medium bg-[#00994C]/90 text-white rounded-sm hover:bg-[#008d45] active:scale-[0.97] transition"
              >
                Xác nhận
              </button>
              <button
                onClick={() => handleAction(item, "cancel")}
                className="px-2.5 py-1 text-xs font-medium bg-gray-200 rounded-sm hover:bg-gray-300 active:scale-[0.97] transition"
              >
                Xoá
              </button>
            </div>
          )}
      </div>
    </div>
  );
};

const Notifications: React.FC = () => {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
  } = useFindNotificationQuery();

  if (isLoading) return <LoadingSpinner />;
  if (isError) return <SomethingWentWrongPage />;

  // console.log("data", data);
  const notifications =
    data?.pages
      .flatMap((page: any) => page.data)
      ?.filter((item: any) => item.hasAction === true) ?? [];
  // console.log("notifications", notifications);

  return (
    <>
      <BackNav pageName="Notifications" />
      <Tabs items={tabItems} />
      {/* <ScrollArea className="min-h-0 ">
        <div className="pb-1 max-h-[calc(100vh-105px)]">
          {notifications.map((item) => (
            <NotiItem key={item.id} {...item} />
          ))}
          <div className="h-1 block" />
        </div>
      </ScrollArea> */}
      <InfiniteList
        items={notifications}
        hasMore={!!hasNextPage}
        isLoading={isFetchingNextPage}
        onLoadMore={fetchNextPage}
        getKey={(item) => item.id}
        renderItem={(item) => <NotiItem {...item} />}
        emptyText="Bạn chưa có thông báo nào"
        endText="Hết thông báo rồi 👋"
      />
    </>
  );
};

export default Notifications;
