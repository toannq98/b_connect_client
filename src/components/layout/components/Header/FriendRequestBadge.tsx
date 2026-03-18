import { useCountFriendReqeustQuery } from "@/features/friends/tanstack/queries/count-request-friend.query";

type Props = {
  children: React.ReactNode;
};

export default function FriendRequestBadge({ children }: Props) {
  const { data: requestFriendCount } = useCountFriendReqeustQuery();

  return (
    <div className="relative">
      {children}
      {typeof requestFriendCount === "number" && requestFriendCount > 0 && (
        <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] flex items-center justify-center text-[11px] font-bold text-white bg-red-500 rounded-full">
          {requestFriendCount > 99 ? "99+" : requestFriendCount}
        </span>
      )}
    </div>
  );
}
