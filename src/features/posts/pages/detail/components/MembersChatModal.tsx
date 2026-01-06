import Modal, { type ModalProps } from "@/components/Modal";
import { useState } from "react";

interface EditModalProps extends ModalProps {}
const MembersChatModal: React.FC<EditModalProps> = ({ isOpen, onClose }) => {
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
      <Modal isOpen={isOpen} onClose={onClose} title="Danh sách thành viên">
        <div>
          <div className="text-[13px] font-semibold text-gray-700 mb-2">
            Members
          </div>

          <div className="bg-gray-50 rounded-xl overflow-hidden divide-y divide-gray-200">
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
      </Modal>
    </>
  );
};
export default MembersChatModal;
