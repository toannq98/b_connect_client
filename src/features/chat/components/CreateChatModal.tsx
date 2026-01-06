import Modal from "@/components/Modal";
import { Search, Check, Users, SendHorizontal } from "lucide-react";
import { useEffect, useState, useMemo } from "react";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { useNavigate } from "react-router";

export function CreateChatModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const navigate = useNavigate();
  const friends = [
    { id: "1", name: "Lan Phạm", avatar: "https://i.pravatar.cc/150?img=1" },
    { id: "2", name: "Hải Trần", avatar: "https://i.pravatar.cc/150?img=2" },
    { id: "3", name: "Quân Lê", avatar: "https://i.pravatar.cc/150?img=3" },
    { id: "4", name: "Thảo Nguyễn", avatar: "https://i.pravatar.cc/150?img=4" },
    { id: "5", name: "Minh Anh", avatar: "https://i.pravatar.cc/150?img=5" },
    { id: "6", name: "Trung Kiên", avatar: "https://i.pravatar.cc/150?img=6" },
    { id: "7", name: "Linh Đỗ", avatar: "https://i.pravatar.cc/150?img=7" },
    { id: "8", name: "Quân Lê", avatar: "https://i.pravatar.cc/150?img=3" },
    { id: "9", name: "Thảo Nguyễn", avatar: "https://i.pravatar.cc/150?img=4" },
    { id: "10", name: "Minh Anh", avatar: "https://i.pravatar.cc/150?img=5" },
    { id: "11", name: "Trung Kiên", avatar: "https://i.pravatar.cc/150?img=6" },
    { id: "12", name: "Linh Đỗ", avatar: "https://i.pravatar.cc/150?img=7" },
  ];

  // map id -> friend để tránh find lặp
  const friendMap = useMemo(
    () => Object.fromEntries(friends.map((f) => [f.id, f])),
    [friends]
  );

  const [selected, setSelected] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [groupName, setGroupName] = useState("");
  const [isCustomGroupName, setIsCustomGroupName] = useState(false);

  const toggleFriend = (id: string) => {
    setSelected((prev) => {
      if (prev.includes(id)) {
        // bỏ chọn
        return prev.filter((x) => x !== id);
      } else {
        // thêm vào **đầu** để user mới luôn đứng trước
        return [id, ...prev];
      }
    });
  };

  // cập nhật groupName theo thứ tự selected (mới chọn đứng trước)
  useEffect(() => {
    if (selected.length >= 2 && !isCustomGroupName) {
      const selectedFriends = selected
        .map((id) => friendMap[id])
        .filter(Boolean);
      const names = selectedFriends.map((f) => f.name.split(" ")[0]);
      const preview =
        names.length <= 3
          ? names.join(", ")
          : `${names[0]}, ${names[1]} và ${names.length - 2} người khác`;
      setGroupName(preview);
    } else if (selected.length < 2) {
      setGroupName("");
      setIsCustomGroupName(false);
    }
  }, [selected, isCustomGroupName, friendMap]);

  const filteredFriends = friends.filter((f) =>
    f.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleStartChat = () => {
    if (selected.length === 1) {
      console.log("🧍 Chat cá nhân:", selected[0]);
      navigate(`/chats/${selected[0]}`);
    } else if (selected.length >= 2) {
      console.log("👥 Tạo nhóm:", { groupName, members: selected });
      navigate(`/chats/${selected[0]}`, {
        state: {
          groupName,
        },
      });
    }
    onClose();
  };

  return (
    <Modal isOpen={open} onClose={onClose} title="New message">
      <div className="mx-[-24px] flex flex-col max-h-[80vh]">
        {/* Group name input */}
        {selected.length >= 2 && (
          <div className="mx-[24px]">
            <div className="relative mt-2 mb-4">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 ">
                <Users size={18} strokeWidth={2.2} />
              </div>
              <input
                type="text"
                placeholder="Group name..."
                value={groupName}
                onChange={(e) => {
                  setGroupName(e.target.value);
                  setIsCustomGroupName(true);
                }}
                className="w-full pl-11 pr-4 py-2.5 text-[15px] rounded-full border border-border-filed focus:ring-2 focus:ring-[#00994C]/20 focus:border-[#00994C] transition-all placeholder:text-gray-400 hover:bg-gray-50"
              />
            </div>
          </div>
        )}

        {/* Search */}
        <div className="relative mb-4 shrink-0 mx-[24px]">
          <div className="absolute left-4 top-1/2 -translate-y-1/2">
            <Search size={17} strokeWidth={2} />
          </div>
          <input
            type="text"
            placeholder="Search friends..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 text-[15px] rounded-full border border-border-filed focus:ring-2 focus:ring-[#00994C]/20 focus:border-[#00994C] transition-all placeholder:text-gray-400 hover:bg-gray-50"
          />
        </div>

        {/* Friends list */}
        <ScrollArea className="flex-1 min-h-0 px-[24px]">
          <div className="space-y-3 pb-2 max-h-[300px]">
            {filteredFriends.map((f) => {
              const isSelected = selected.includes(f.id);
              return (
                <div
                  key={f.id}
                  onClick={() => toggleFriend(f.id)}
                  className="flex items-center justify-between p-3 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={f.avatar}
                      alt={f.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <span className="font-medium text-gray-700">{f.name}</span>
                  </div>

                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFriend(f.id);
                    }}
                    className={`w-5 h-5 flex items-center justify-center rounded-full border transition-all ${
                      isSelected
                        ? "border-[#00994C] bg-[#00994C]"
                        : "border-gray-300 bg-white"
                    }`}
                  >
                    {isSelected && (
                      <Check
                        size={14}
                        className="text-white pointer-events-none"
                        strokeWidth={3}
                      />
                    )}
                  </div>
                </div>
              );
            })}
            <div className="h-1" />
          </div>
        </ScrollArea>

        {/* Selected avatars: render theo thứ tự `selected` (mới nhất trước) */}
        {selected.length > 0 && (
          <div className="flex items-center gap-[7px] px-[24px]">
            <ScrollArea className="mt-3 shrink-0 w-[calc(100%-43px)]">
              <div className="flex items-center gap-3 py-1.5 min-w-full flex-nowrap w-max">
                {selected.map((id) => {
                  const f = friendMap[id];
                  if (!f) return null;
                  return (
                    <div
                      key={id}
                      className="relative shrink-0 flex flex-col items-center"
                      onClick={() => toggleFriend(id)}
                    >
                      <img
                        src={f.avatar}
                        alt={f.name}
                        className="w-11 h-11 rounded-full border border-gray-200 shadow-sm object-cover"
                      />
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFriend(id);
                        }}
                        className="absolute -top-1 -right-1 bg-gray-800 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center"
                      >
                        ×
                      </button>
                    </div>
                  );
                })}
              </div>
              <ScrollBar orientation="horizontal" />
            </ScrollArea>

            <button
              onClick={handleStartChat}
              className="mt-2 w-[36px] h-[36px] flex justify-center items-center rounded-full text-sm font-medium text-white bg-primary transition-all shadow-sm"
            >
              <SendHorizontal size={18} />
            </button>
          </div>
        )}
      </div>
    </Modal>
  );
}
