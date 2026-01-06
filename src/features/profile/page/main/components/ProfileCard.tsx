import React, { useState } from "react";
import { useNavigate } from "react-router";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { EnvelopeSimple } from "@phosphor-icons/react";

const isMyProFile = false;
// const isFriend = true;

const ProfileCard: React.FC = () => {
  const [isFriend, setIsFriend] = useState<boolean>(false);
  const navigate = useNavigate();

  return (
    <div className="max-w-[600px] mx-auto overflow-hidden bg-white">
      {/* Cover */}
      <div className="relative h-40 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center">
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/20" />

        {/* Equipment info */}
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-3 text-white text-sm font-medium">
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm hover:bg-white/20 transition">
            <span className="text-yellow-300 text-base">🏸</span>
            <span>Vợt: Chưa cập nhật</span>
          </div>
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm hover:bg-white/20 transition">
            <span className="text-emerald-300 text-base">👟</span>
            <span>Giày: Yonex 65Z3</span>
          </div>
        </div>
      </div>

      {/* Avatar + Buttons */}
      <div className="relative px-4 pb-4">
        <div className="flex justify-between items-center">
          {/* Avatar */}
          <div className="relative -mt-12">
            <img
              src="https://ui-avatars.com/api/?name=Nong+Toan&background=be185d&color=fff"
              alt="avatar"
              className="w-24 h-24 rounded-full border-4 border-white shadow-md"
            />
          </div>

          {isMyProFile ? (
            <button
              onClick={() => navigate("/edit-profile")}
              className="border border-gray-300 text-sm px-4 py-1.5 rounded-full hover:bg-gray-100 font-semibold transition flex items-center gap-2"
            >
              ✏️ Edit profile
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button className="border border-gray-300 w-[33.6px] h-[33.6px] rounded-full hover:bg-gray-100 font-semibold transition flex items-center justify-center gap-2">
                <EnvelopeSimple className="text-[22px]" />
              </button>
              {!isFriend ? (
                <button
                  onClick={() => setIsFriend(true)}
                  className="border border-gray-300 text-sm px-4 py-1.5 rounded-full hover:bg-gray-100 font-semibold transition flex items-center gap-2"
                >
                  🤝 Thêm bạn
                </button>
              ) : (
                <Popover>
                  <PopoverTrigger asChild>
                    <button className="border border-gray-300 text-sm px-4 py-1.5 rounded-full hover:bg-gray-100 font-semibold transition flex items-center gap-2">
                      👬 Bạn bè ▾
                    </button>
                  </PopoverTrigger>
                  <PopoverContent
                    align="end"
                    className="w-40 p-2 border border-gray-200 rounded-lg shadow-md bg-white"
                  >
                    <button
                      onClick={() => setIsFriend(false)}
                      className="w-full text-left text-sm px-3 py-2 rounded-md hover:bg-red-50 text-red-600 transition"
                    >
                      ❌ Huỷ kết bạn
                    </button>
                  </PopoverContent>
                </Popover>
              )}
            </div>
          )}
        </div>

        {/* Name + Handle */}
        <div className="mt-2">
          <h2 className="text-lg font-bold text-gray-800">Nong Toan</h2>
          <span className="text-sm text-gray-500 block">Level: TBY</span>
        </div>
        {/* 👇 Thêm đoạn này */}
        <div className="flex items-center gap-4 mt-1 text-sm text-gray-600">
          <span className="text-sm">
            Giao lưu: <span className="font-bold">12</span>
          </span>
          <span className="text-sm">
            Đăng tuyển: <span className="font-bold">8</span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
