import { useUnreadCount } from "@/features/notifications/tanstack/queries/unread-count";

type Props = {
  children: React.ReactNode;
};

export default function NotificationBadge({ children }: Props) {
  const { data: notificationCount } = useUnreadCount();
  console.log('notificationCount', notificationCount);
  

  return (
    <div className="relative">
      {children}
      {typeof notificationCount === "number" && notificationCount > 0 && (
        <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] flex items-center justify-center text-[11px] font-bold text-white bg-red-500 rounded-full">
          {notificationCount > 99 ? "99+" : notificationCount}
        </span>
      )}
    </div>
  );
}
