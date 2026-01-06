import type { ModalProps } from "@/components/Modal";
import Modal from "@/components/Modal";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Check, Plus, Search } from "lucide-react";
import { useMemo, useState } from "react";

const friends = [
  { id: "1", name: "Lan Phạm", avatar: "https://i.pravatar.cc/150?img=1" },
  { id: "2", name: "Hải Trần", avatar: "https://i.pravatar.cc/150?img=2" },
  { id: "3", name: "Quân Lê", avatar: "https://i.pravatar.cc/150?img=3" },
  { id: "4", name: "Thảo Nguyễn", avatar: "https://i.pravatar.cc/150?img=4" },
  { id: "5", name: "Minh Anh", avatar: "https://i.pravatar.cc/150?img=5" },
  { id: "6", name: "Trung Kiên", avatar: "https://i.pravatar.cc/150?img=6" },
  { id: "7", name: "Linh Đỗ", avatar: "https://i.pravatar.cc/150?img=7" },
];

interface AddMemberModalProps extends ModalProps {
  onAddMembers?: (ids: string[]) => void;
}

const AddMemberModal: React.FC<AddMemberModalProps> = ({
  isOpen,
  onClose,
  onAddMembers,
}) => {
  const friendMap = useMemo(
    () => Object.fromEntries(friends.map((f) => [f.id, f])),
    []
  );

  const [selected, setSelected] = useState<string[]>([]);
  const [search, setSearch] = useState("");

  const toggleFriend = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [id, ...prev]
    );
  };

  const filteredFriends = friends.filter((f) =>
    f.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddMembers = () => {
    if (selected.length > 0) {
      onAddMembers?.(selected);
    }
    onClose();
  };

  return (
    <Modal title="Add members" isOpen={isOpen} onClose={onClose}>
      <div className="mx-[-24px] flex flex-col max-h-[80vh]">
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

        {/* Selected avatars */}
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
              onClick={handleAddMembers}
              className="mt-2 w-[36px] h-[36px] flex justify-center items-center rounded-full text-sm font-medium text-white bg-primary transition-all shadow-sm"
            >
              <Plus size={18} />
            </button>
          </div>
        )}
      </div>
    </Modal>
  );
};

export default AddMemberModal;
