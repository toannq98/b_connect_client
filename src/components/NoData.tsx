interface NoDataProps {
  title?: string;
  description?: string;
  icon?: string;
  actionLabel?: string;
  onAction?: () => void;
}

const NoData = ({
  title = "Không có dữ liệu",
  description = "Hiện tại chưa có dữ liệu để hiển thị.",
  icon = "📭",
  actionLabel,
  onAction,
}: NoDataProps) => {
  return (
    <div className="w-full flex flex-col items-center justify-center py-16 px-6 text-center">
      {/* Icon */}
      <div className="relative mb-4">
        <div className="text-[64px] select-none">{icon}</div>
        <div className="absolute inset-0 flex items-center justify-center text-gray-200 text-[72px] blur-sm">
          ∅
        </div>
      </div>

      {/* Title */}
      <h3 className="text-lg font-semibold text-gray-800 mb-1">
        {title}
      </h3>

      {/* Description */}
      <p className="text-sm text-gray-500 max-w-sm">
        {description}
      </p>

      {/* Action */}
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="mt-5 px-5 py-2 rounded-full border border-gray-300 text-gray-700 text-sm font-medium hover:bg-gray-100 transition"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
};

export default NoData;
