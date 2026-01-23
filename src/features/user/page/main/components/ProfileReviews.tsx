import { HwPagination } from "@/components/Pagination";
import { RatingStars } from "@/components/RatingStars";
import { Button } from "@/components/ui/button";
import { usePageParam } from "@/hooks/usePageParam";
import { cn } from "@/lib/utils";
import { Star } from "lucide-react";
import { useMemo, useState } from "react";

interface Review {
  id: string;
  username: string;
  avatar?: string;
  rating: number;
  content: string;
  createdAt: string;
}

interface TagStat {
  tag: string;
  count: number;
}

const mockReviews: Review[] = [
  {
    id: "1",
    username: "Nguyễn Văn A",
    avatar: "https://i.pravatar.cc/150?img=1",
    rating: 5,
    content: "Chủ sân thân thiện, tổ chức chuyên nghiệp!",
    createdAt: "2 ngày trước",
  },
  {
    id: "2",
    username: "Lê Thị B",
    avatar: "https://i.pravatar.cc/150?img=2",
    rating: 4,
    content: "Buổi chơi vui, nhưng sân hơi trơn một chút.",
    createdAt: "3 ngày trước",
  },
  {
    id: "3",
    username: "Trần Văn C",
    avatar: "https://i.pravatar.cc/150?img=3",
    rating: 3,
    content: "Ổn, nhưng cần sắp xếp thời gian hợp lý hơn.",
    createdAt: "1 tuần trước",
  },
];

const mockTagStats: TagStat[] = [
  { tag: "Vui vẻ", count: 12 },
  { tag: "Đánh căng", count: 8 },
  { tag: "Mix nam nữ", count: 6 },
  { tag: "Thân thiện", count: 10 },
  { tag: "Không drama", count: 4 },
  { tag: "Đúng giờ", count: 9 },
  { tag: "Fair-play", count: 7 },
];

export default function ProfileReviews() {
  const { page } = usePageParam();
  const [filter, setFilter] = useState<number | "all">("all");

  const average = useMemo(
    () =>
      mockReviews.length > 0
        ? mockReviews.reduce((s, r) => s + r.rating, 0) / mockReviews.length
        : 0,
    []
  );

  const filteredReviews =
    filter === "all"
      ? mockReviews
      : mockReviews.filter((r) => r.rating === filter);

  const filters = ["all", 5, 4, 3, 2, 1] as const;

  return (
    <div className="pb-10">
      {/* Tổng quan đánh giá */}
      <div className="flex flex-col gap-3 pb-4 px-[16px] border-b border-secondary-border">
        {/* Điểm trung bình */}
        <div className="flex items-center gap-2">
          <span className="text-3xl font-semibold text-gray-900">
            {average.toFixed(1)}
          </span>
          <RatingStars rating={average} size={30} strokeWidth={1} gap={4} />
          <span className="text-gray-500 text-sm ml-1">/ 5 sao</span>
        </div>

        {/* Bộ lọc sao */}
        <div className="flex flex-wrap gap-2 mt-2">
          {filters.map((f) => (
            <Button
              key={f}
              size="sm"
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-full px-4 text-sm transition",
                filter === f
                  ? "bg-green-600 text-white hover:bg-green-700"
                  : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
              )}
            >
              {f === "all" ? (
                "Tất cả"
              ) : (
                <>
                  {f} <Star className="text-yellow-400 fill-yellow-400" />
                </>
              )}
            </Button>
          ))}
        </div>
      </div>

      {/* 🏷️ Thống kê tag phong cách */}
      <div className="px-[16px] py-4 border-b border-secondary-border bg-white">
        <div className="flex flex-wrap gap-2">
          {mockTagStats.map((t) => (
            <div
              key={t.tag}
              className="flex items-center gap-2 px-3 py-[6px] bg-gray-50 border border-gray-200 rounded-full text-gray-800 text-sm hover:bg-green-50 transition"
            >
              <span className="font-medium">{t.tag}</span>
              <span className="text-xs text-gray-500">({t.count})</span>
            </div>
          ))}
        </div>
      </div>

      {/* Danh sách review */}
      <div>
        {filteredReviews.length > 0 ? (
          filteredReviews.map((review) => (
            <div
              key={review.id}
              className="flex items-start gap-3 py-4 px-[16px] bg-white border-b border-secondary-border"
            >
              <img
                src={review.avatar}
                alt="avt"
                className="w-[40px] h-[40px] rounded-full"
              />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium text-gray-900">
                    {review.username}
                  </h4>
                  <span className="text-gray-400 text-xs sm:text-sm">
                    {review.createdAt}
                  </span>
                </div>

                <div className="mt-1">
                  <RatingStars rating={review.rating} />
                </div>

                <p className="mt-2 text-gray-700 text-sm leading-relaxed">
                  {review.content}
                </p>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center text-gray-400 py-10">
            Chưa có đánh giá nào.
          </div>
        )}
      </div>

      {/* Pagination */}
      <div className="mt-6">
        <HwPagination total={100} pageSize={10} />
      </div>
    </div>
  );
}
