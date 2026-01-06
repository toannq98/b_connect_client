import { Star, MapPin, Calendar, Percent } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import BackNav from "@/components/BackNav";
import { useNavigate } from "react-router";

const recruiter = {
  id: 1,
  name: "Nguyễn Văn A",
  avatar: "https://i.pravatar.cc/150?img=1",
  averageRating: 4.95,
  totalMatches: 48,
  canceledMatches: 2,
  tags: ["Vui vẻ", "Đánh căng", "Chơi giao lưu", "Mix nam nữ"],
  history: [
    { id: 1, court: "Sân Cầu Lông Quận 7", date: "12/09/2025" },
    { id: 2, court: "Sân Phú Thọ", date: "08/09/2025" },
    { id: 3, court: "Sân Lý Thường Kiệt", date: "05/09/2025" },
  ],
};

export default function RecruiterDetail() {
  const navigate = useNavigate();
  const cancelRate = (recruiter.canceledMatches / recruiter.totalMatches) * 100;

  return (
    <div className="flex flex-col min-h-screen bg-white text-gray-900">
      <BackNav pageName="Chi tiết người tuyển" />

      {/* Header info */}
      <div className="flex flex-col items-center py-8 border-b border-gray-200">
        <img
          src={recruiter.avatar}
          alt={recruiter.name}
          className="w-24 h-24 rounded-full object-cover border border-gray-300 shadow-sm"
        />
        <h1 className="text-xl font-semibold mt-3">{recruiter.name}</h1>

        {/* Rating + total matches */}
        <div className="flex items-center gap-3 mt-2 text-gray-600">
          <span className="flex items-center gap-1">
            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
            {recruiter.averageRating.toFixed(1)} điểm TB
          </span>
          <span>•</span>
          <span>{recruiter.totalMatches} trận tổ chức</span>
        </div>

        <Button
          onClick={() => navigate(`/profile?tab=reviews`)}
          className="mt-5 bg-green-600 hover:bg-green-700 text-white rounded-lg px-4 py-2 text-sm font-medium transition-all active:scale-[0.98]"
        >
          Xem chi tiết đánh giá
        </Button>
      </div>

      {/* Tags */}
      <div className="px-5 py-4 border-b border-gray-200">
        <h2 className="text-[15px] font-semibold mb-3 text-gray-800">
          Phong cách tuyển
        </h2>
        <div className="flex flex-wrap gap-2">
          {recruiter.tags.map((tag, idx) => (
            <Badge
              key={idx}
              className="bg-green-50 text-green-700 border border-green-100 rounded-full px-3 py-1 text-[13px] font-medium"
            >
              {tag}
            </Badge>
          ))}
        </div>
      </div>

      {/* History */}
      <div className="px-5 py-4 border-b border-gray-200">
        <h2 className="text-[15px] font-semibold mb-3 text-gray-800">
          Lịch sử tổ chức gần đây
        </h2>
        <div className="space-y-3">
          {recruiter.history.map((h) => (
            <div
              key={h.id}
              className="flex items-center justify-between bg-gray-50 rounded-lg p-3 hover:bg-gray-100 transition-all"
            >
              <div className="flex items-center gap-2 text-gray-700">
                <MapPin className="w-4 h-4 text-green-600" />
                <span className="text-[14px]">{h.court}</span>
              </div>
              <div className="flex items-center gap-1 text-gray-500 text-[13px]">
                <Calendar className="w-4 h-4" />
                {h.date}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cancel rate */}
      <div className="px-5 py-5">
        <h2 className="text-[15px] font-semibold mb-3 text-gray-800">
          Tỷ lệ hủy kèo
        </h2>
        <div className="flex items-center gap-2 text-gray-700">
          <Percent className="w-4 h-4 text-red-500" />
          <span>
            {recruiter.canceledMatches}/{recruiter.totalMatches} buổi bị hủy (
            {cancelRate.toFixed(1)}%)
          </span>
        </div>
      </div>
    </div>
  );
}
