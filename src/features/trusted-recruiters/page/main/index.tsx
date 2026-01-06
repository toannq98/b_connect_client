import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { ChevronRight, Star } from "lucide-react";
import clsx from "clsx";
import BackNav from "@/components/BackNav";
import { HwPagination } from "@/components/Pagination";
import { useNavigate } from "react-router";

interface Recruiter {
  id: number;
  name: string;
  avatar: string;
  averageRating: number;
  totalMatches: number;
}

const recruiters: Recruiter[] = [
  {
    id: 1,
    name: "Nguyễn Văn A",
    avatar: "https://i.pravatar.cc/100?img=1",
    averageRating: 4.95,
    totalMatches: 48,
  },
  {
    id: 2,
    name: "Lê Thị B",
    avatar: "https://i.pravatar.cc/100?img=2",
    averageRating: 4.92,
    totalMatches: 36,
  },
  {
    id: 3,
    name: "Phạm Văn C",
    avatar: "https://i.pravatar.cc/100?img=3",
    averageRating: 4.9,
    totalMatches: 52,
  },
  {
    id: 4,
    name: "Trần Thị D",
    avatar: "https://i.pravatar.cc/100?img=4",
    averageRating: 4.89,
    totalMatches: 29,
  },
  {
    id: 5,
    name: "Đỗ Văn E",
    avatar: "https://i.pravatar.cc/100?img=5",
    averageRating: 4.87,
    totalMatches: 44,
  },
  {
    id: 6,
    name: "Nguyễn Thị F",
    avatar: "https://i.pravatar.cc/100?img=6",
    averageRating: 4.86,
    totalMatches: 39,
  },
  {
    id: 7,
    name: "Lý Văn G",
    avatar: "https://i.pravatar.cc/100?img=7",
    averageRating: 4.85,
    totalMatches: 42,
  },
  {
    id: 8,
    name: "Đặng Thị H",
    avatar: "https://i.pravatar.cc/100?img=8",
    averageRating: 4.84,
    totalMatches: 35,
  },
  {
    id: 9,
    name: "Trương Văn I",
    avatar: "https://i.pravatar.cc/100?img=9",
    averageRating: 4.83,
    totalMatches: 40,
  },
  {
    id: 10,
    name: "Phan Thị K",
    avatar: "https://i.pravatar.cc/100?img=10",
    averageRating: 4.81,
    totalMatches: 28,
  },
];

export default function TrustedRecruiters() {
  const navigate = useNavigate();
  return (
    <>
      <BackNav pageName="Người tuyển uy tín" />
      <div className="flex flex-col bg-white border-gray-200">
        <div className="p-5 border-b border-secondary-border">
          <h2 className="text-xl font-semibold text-gray-900">
            Danh sách người tuyển uy tín
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Danh sách những người tổ chức có đánh giá cao nhất (từ 4.8⭐ trở
            lên)
          </p>
        </div>

        {/* <ScrollArea className="flex-1"> */}
        <div className="flex flex-col">
          {recruiters.map((r) => (
            <div
              key={r.id}
              className={clsx(
                "relative flex items-center justify-between gap-4 py-3 px-[16px] transition-all cursor-pointer border-b shadow-custom-2 hover:shadow-custom-3 hover:z-10 border-transparent bg-white"
              )}
            >
              {/* Avatar + Info */}
              <div className="flex items-center gap-3">
                <img
                  src={r.avatar}
                  alt={r.name}
                  className="w-12 h-12 rounded-full object-cover border border-gray-200"
                />
                <div>
                  <p className="text-[15px] font-semibold text-gray-900 leading-snug">
                    {r.name}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                    <span className="flex items-center gap-1">
                      <Star
                        className="w-4 h-4 text-yellow-500 fill-yellow-500"
                        strokeWidth={0}
                      />
                      {r.averageRating.toFixed(1)}
                    </span>
                    <span>•</span>
                    <span>{r.totalMatches} trận</span>
                  </div>
                </div>
              </div>

              {/* Action */}
              <Button
                onClick={() => navigate(`/trusted-recruiters/1`)}
                variant="ghost"
                className="text-[13px] px-2 py-1 text-gray-600 hover:text-green-600 flex items-center gap-1 transition-colors"
              >
                Xem chi tiết
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <HwPagination total={100} pageSize={10} />
        </div>
        {/* </ScrollArea> */}
      </div>
    </>
  );
}
