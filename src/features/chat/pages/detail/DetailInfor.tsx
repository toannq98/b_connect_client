import { useState } from "react";
import { PencilSimpleLine } from "@phosphor-icons/react";
import { ArrowLeft, BellOff, Bell, Trash2, Users, Plus } from "lucide-react";
import { useNavigate } from "react-router";
import AddMemberModal from "./AddMemberModal";
import EditModal from "./EditModal";

export default function DetailInfor() {
  const navigate = useNavigate();
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [editOpen, setEditOpen] = useState<boolean>(false);
  const [addOpen, setAddOpen] = useState<boolean>(false);

  const toggleNoti = () => setIsMuted((prev) => !prev);

  const handleEditGroupChat = () => {};

  const members = [
    {
      name: "Nông Toàn",
      role: "Admin",
      img: "https://i.pravatar.cc/150?img=2",
    },
    {
      name: "Trần Minh",
      role: "Member",
      img: "https://i.pravatar.cc/150?img=3",
    },
    { name: "Lê Anh", role: "Member", img: "https://i.pravatar.cc/150?img=4" },
    {
      name: "Nguyễn Phúc",
      role: "Member",
      img: "https://i.pravatar.cc/150?img=5",
    },
    {
      name: "Hoàng Long",
      role: "Member",
      img: "https://i.pravatar.cc/150?img=6",
    },
    {
      name: "Vũ Huyền",
      role: "Member",
      img: "https://i.pravatar.cc/150?img=7",
    },
    {
      name: "Đặng Khang",
      role: "Member",
      img: "https://i.pravatar.cc/150?img=8",
    },
    {
      name: "Phạm Quỳnh",
      role: "Member",
      img: "https://i.pravatar.cc/150?img=9",
    },
    {
      name: "Trịnh Lộc",
      role: "Member",
      img: "https://i.pravatar.cc/150?img=10",
    },
    { name: "Đỗ Vy", role: "Member", img: "https://i.pravatar.cc/150?img=11" },
  ];

  return (
    <>
      <AddMemberModal isOpen={addOpen} onClose={() => setAddOpen(false)} />
      <EditModal
        handleSave={handleEditGroupChat}
        isOpen={editOpen}
        onClose={() => setEditOpen(false)}
      />
      <div className="flex flex-col bg-white text-[15px] text-gray-900 font-sans">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 sticky top-0 bg-white">
          <button
            onClick={() => navigate(-1)}
            className="w-[34px] h-[34px] rounded-full hover:bg-custom-color-4 flex justify-center items-center"
          >
            <ArrowLeft className="w-5 h-5 text-gray-800" />
          </button>
          <button
            onClick={() => setEditOpen(true)}
            className="w-[34px] h-[34px] rounded-full hover:bg-custom-color-4 flex justify-center items-center"
          >
            <PencilSimpleLine className="w-5 h-5 text-gray-800" />
          </button>
        </div>

        {/* Profile */}
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-[#b51b54] flex items-center justify-center text-white text-2xl font-medium">
            N
          </div>
          <div className="mt-3 font-semibold text-[15px]">Nong Toan</div>
          <div className="text-gray-500 text-[13px]">Level: TBY</div>

          <button
            onClick={toggleNoti}
            className={`mt-5 rounded-xl px-10 py-3 flex items-center justify-center gap-2 transition
            ${
              isMuted
                ? "bg-red-100 text-red-700 hover:bg-red-200"
                : "bg-gray-100 text-gray-800 hover:bg-gray-200"
            }`}
          >
            {isMuted ? (
              <>
                <BellOff className="w-5 h-5" />
                <span className="font-medium">Unmute</span>
              </>
            ) : (
              <>
                <Bell className="w-5 h-5" />
                <span className="font-medium">Mute</span>
              </>
            )}
          </button>
        </div>

        {/* Chat settings */}
        <div className="mt-10 px-4">
          <div className="text-[13px] font-semibold text-gray-700 mb-2">
            Chat settings
          </div>

          <div className="bg-gray-50 rounded-xl overflow-hidden divide-y divide-secondary-border">
            <button className="w-full flex items-center justify-between px-4 py-3 hover:bg-gray-100 transition">
              <div className="flex items-center gap-3 text-gray-800">
                <Users className="w-5 h-5 text-gray-600" />
                <span>Xem thành viên</span>
              </div>
            </button>

            <button className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 transition">
              <Trash2 className="w-5 h-5" />
              <span>Xoá đoạn chát / Rời nhóm</span>
            </button>
          </div>
        </div>

        {/* Members */}
        <div className="mt-10 px-4 mb-6">
          <div className="text-[13px] font-semibold text-gray-700 mb-2">
            Members
          </div>

          <div className="bg-gray-50 rounded-xl overflow-hidden divide-y divide-gray-200">
            <button
              onClick={() => setAddOpen(true)}
              className="w-full flex items-center justify-between px-4 py-3 hover:bg-gray-100 transition"
            >
              <div className="flex items-center gap-3 text-gray-800">
                <Plus className="w-5 h-5 text-gray-600" />
                <span>Add members</span>
              </div>
            </button>

            {members.map((m, i) => (
              <button
                key={i}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-100 transition"
              >
                <img
                  alt={m.name}
                  className="w-[28px] h-[28px] rounded-full"
                  src={m.img}
                />
                <span className="flex-1 text-left">{m.name}</span>
                {m.role === "Admin" && (
                  <span className="font-semibold text-[12px] text-gray-600">
                    Admin
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
