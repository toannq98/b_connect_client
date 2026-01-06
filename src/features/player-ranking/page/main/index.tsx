import React, { useState } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Crown } from "lucide-react";
import BackNav from "@/components/BackNav";
import clsx from "clsx";

interface Player {
  id: number;
  name: string;
  matches: number;
  avatar: string;
}

const players: Player[] = [
  {
    id: 1,
    name: "Minh Quân",
    matches: 98,
    avatar: "https://i.pravatar.cc/150?img=1",
  },
  {
    id: 2,
    name: "Ngọc Anh",
    matches: 85,
    avatar: "https://i.pravatar.cc/150?img=2",
  },
  {
    id: 3,
    name: "Tuấn Hưng",
    matches: 77,
    avatar: "https://i.pravatar.cc/150?img=3",
  },
  ...Array.from({ length: 47 }).map((_, i) => ({
    id: i + 4,
    name: `Thành viên ${i + 4}`,
    matches: Math.floor(Math.random() * 50) + 10,
    avatar: `https://i.pravatar.cc/150?img=${(i % 70) + 1}`,
  })),
];

const PlayerRankingPage: React.FC = () => {
  const [visibleCount, setVisibleCount] = useState(7);
  const top3 = players.slice(0, 3);
  const others = players.slice(3, visibleCount + 3); // hiển thị theo visibleCount
  const remaining = players.length - (visibleCount + 3); // số còn lại

  const handleViewMore = () => {
    setVisibleCount(players.length - 3); // hiển thị full 50 (trừ top3)
  };

  return (
    <>
      <BackNav pageName="Thành viên năng động" />
      <div className="flex flex-col items-center bg-white text-gray-900 font-sans py-[16px]">
        <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-center">
          🏆 Bảng Xếp Hạng Năng Động
        </h1>

        {/* TOP 3 */}
        <div className="flex justify-center items-end gap-4 sm:gap-8 w-full max-w-4xl mb-8">
          {/* Top 2 */}
          <div className="flex flex-col items-center w-1/4 sm:w-1/5">
            <div className="relative">
              <img
                src={top3[1].avatar}
                alt={top3[1].name}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-4 border-gray-300 shadow-md"
              />
              <div className="absolute -top-2 -right-2 bg-gray-300 text-white rounded-full px-2 py-1 text-xs font-bold">
                #2
              </div>
            </div>
            <p className="mt-2 text-sm sm:text-base font-medium">
              {top3[1].name}
            </p>
            <p className="text-xs sm:text-sm text-gray-500">
              {top3[1].matches} trận
            </p>
          </div>

          {/* Top 1 */}
          <div className="flex flex-col items-center w-1/3 sm:w-1/4">
            <div className="relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Crown className="w-8 h-8 sm:w-10 sm:h-10 text-yellow-400" />
              </div>
              <img
                src={top3[0].avatar}
                alt={top3[0].name}
                className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border-4 border-yellow-400 shadow-lg"
              />
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-yellow-400 text-white rounded-full px-3 py-1 text-sm font-bold">
                #1
              </div>
            </div>
            <p className="mt-3 text-base sm:text-lg font-semibold">
              {top3[0].name}
            </p>
            <p className="text-xs sm:text-sm text-gray-500">
              {top3[0].matches} trận
            </p>
          </div>

          {/* Top 3 */}
          <div className="flex flex-col items-center w-1/4 sm:w-1/5">
            <div className="relative">
              <img
                src={top3[2].avatar}
                alt={top3[2].name}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 border-amber-600 shadow-sm"
              />
              <div className="absolute -top-2 -right-2 bg-amber-600 text-white rounded-full px-2 py-1 text-xs font-bold">
                #3
              </div>
            </div>
            <p className="mt-2 text-sm sm:text-base font-medium">
              {top3[2].name}
            </p>
            <p className="text-xs sm:text-sm text-gray-500">
              {top3[2].matches} trận
            </p>
          </div>
        </div>

        <ScrollArea className="w-full">
          <div className="divide-y divide-gray-100">
            {others.map((player, i) => (
              <div
                key={player.id}
                className={clsx(
                  "relative flex items-center justify-between gap-4 py-3 px-[16px] transition-all cursor-pointer border-b shadow-custom-2 hover:shadow-custom-3 hover:z-10 border-transparent bg-white"
                )}
              >
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-gray-400 w-6">
                    #{i + 4}
                  </span>
                  <img
                    src={player.avatar}
                    alt={player.name}
                    className="w-10 h-10 rounded-full"
                  />
                  <div>
                    <p className="font-medium text-gray-900">{player.name}</p>
                    <p className="text-xs text-gray-500">
                      {player.matches} trận
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Nút xem thêm */}
          {remaining > 0 && (
            <div className="flex justify-center py-4 bg-white">
              <button
                onClick={handleViewMore}
                className="px-4 py-2 text-sm font-medium bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full shadow-custom-2 hover:shadow-custom-3 transition-all"
              >
                Xem thêm ({remaining})
              </button>
            </div>
          )}
        </ScrollArea>
      </div>
    </>
  );
};

export default PlayerRankingPage;
