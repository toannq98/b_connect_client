"use client";

import { RatingStars } from "@/components/RatingStars";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ChevronDown, ChevronUp, Star } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import clsx from "clsx";

interface Review {
  id: string;
  name: string;
  gender: "Nam" | "Nữ";
  content: string;
  rating: number;
  tags?: string[];
}

const fakeReviews: Review[] = [
  {
    id: "r1",
    name: "Nguyễn Văn A",
    gender: "Nam",
    content:
      "Trận đấu rất vui, mọi người hòa đồng. Sẽ tiếp tục tham gia lần sau!",
    rating: 5,
  },
  {
    id: "r2",
    name: "Trần Thị B",
    gender: "Nữ",
    content: "Sân đẹp, bạn tổ chức thân thiện. Nhưng hơi thiếu nước uống 😅",
    rating: 4,
  },
  ...Array.from({ length: 10 }).map(
    (_, i): Review => ({
      id: `rx${i}`,
      name: `Người chơi ${i + 1}`,
      gender: (i % 2 === 0 ? "Nam" : "Nữ") as "Nam" | "Nữ",
      content: "Review mẫu cho test scroll",
      rating: (i % 5) + 1,
    })
  ),
];

// Danh sách tag phong cách trận
const TAG_OPTIONS = [
  "Vui vẻ",
  "Đánh căng",
  "Mix nam nữ",
  "Tổ chức chuyên nghiệp",
  "Thân thiện",
  "Đúng trình",
  "Đúng giờ",
  "Không drama",
  "Sôi động",
  "Fair-play",
];

export default function PostReviews({
  reviews = fakeReviews,
}: {
  reviews?: Review[];
}) {
  const { t } = useTranslation();
  const [reviewList, setReviewList] = useState<Review[]>(reviews);

  // state review mới
  const [newContent, setNewContent] = useState("");
  const [newRating, setNewRating] = useState(0);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const [showAll, setShowAll] = useState(false);

  const handleToggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = () => {
    if (!newContent || newRating === 0) return;

    const newReview: Review = {
      id: `r${Date.now()}`,
      name: "Bạn mới",
      gender: "Nam",
      content: newContent,
      rating: newRating,
      tags: selectedTags, // gửi lên backend
    };

    // 🔹 TODO: gửi newReview đến backend
    console.log("Submit review:", newReview);

    setReviewList([newReview, ...reviewList]);
    setNewContent("");
    setNewRating(0);
    setSelectedTags([]);
    setShowAll(false);
  };

  const displayedReviews = showAll ? reviewList : reviewList.slice(0, 3);

  return (
    <div className="px-[16px]">
      <div className="px-8 py-3 pt-0 border-b border-gray-200 mb-4 mx-[-16px]">
        <Textarea
          value={newContent}
          onChange={(e) => setNewContent(e.target.value)}
          placeholder={t("post.write_placeholder_reviews")}
          className="!py-[16px] w-full shadow-none resize-none border-0 focus-visible:ring-0 p-0 !text-[20px] leading-[24px] placeholder-gray-500"
        />

        {/* Rating & Tag chọn */}
        <div className="border-t border-gray-200 pt-3 mt-3 space-y-3">
          {/* Rating chọn sao */}
          <div className="flex gap-1 text-gray-400">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`w-5 h-5 cursor-pointer transition-colors ${
                  star <= newRating
                    ? "text-yellow-400 fill-yellow-400"
                    : "hover:text-yellow-300"
                }`}
                onClick={() => setNewRating(star)}
              />
            ))}
          </div>

          {/* Tag phong cách */}
          <div className="flex flex-wrap gap-2">
            {TAG_OPTIONS.map((tag) => {
              const active = selectedTags.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => handleToggleTag(tag)}
                  className={clsx(
                    "px-3 py-[4px] text-[13px] rounded-full border transition-all",
                    active
                      ? "bg-green-50 border-green-500 text-green-700 font-medium"
                      : "border-gray-300 text-gray-600 hover:border-green-400 hover:text-green-600"
                  )}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end pt-3">
          <Button
            onClick={handleSubmit}
            disabled={!newContent || newRating === 0}
            className="rounded-full bg-green-600 hover:bg-green-700 text-white font-semibold text-[15px] px-5 h-[38px] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {t("post.submit_review")}
          </Button>
        </div>
      </div>

      {/* Toggle xem tất cả */}
      {reviewList.length > 3 && (
        <div className="flex justify-center">
          <Button
            variant="ghost"
            size="sm"
            className="text-blue-600 hover:text-blue-800 flex items-center gap-1"
            onClick={() => setShowAll(!showAll)}
          >
            {showAll ? (
              <>
                {t("post.collapse")} <ChevronUp className="w-4 h-4" />
              </>
            ) : (
              <>
                {t("post.view_all")} ({reviewList.length}){" "}
                <ChevronDown className="w-4 h-4" />
              </>
            )}
          </Button>
        </div>
      )}

      {/* Danh sách review */}
      <div className="pb-[50px] transition-all mx-[-16px]">
        {displayedReviews.map((review) => (
          <div
            key={review.id}
            className="border-b border-gray-200 py-4 px-[16px]"
          >
            <div className="flex items-start gap-3">
              <img
                src="https://i.pravatar.cc/150?img=2"
                alt="avt"
                className="w-[40px] h-[40px] rounded-full"
              />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium text-gray-900">{review.name}</h4>
                  <span className="text-gray-400 text-xs sm:text-sm">
                    1 ngày trước
                  </span>
                </div>

                <div className="my-1">
                  <RatingStars rating={review.rating} />
                </div>

                <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                  {review.content}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
