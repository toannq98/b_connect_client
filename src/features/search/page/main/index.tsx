import { useRef, useState } from "react";
import { Search } from "lucide-react";
import CloseIcon from "@/components/Icons/Close";
import BackNav from "@/components/BackNav";
import { ScrollArea } from "@/components/ui/scroll-area";

const friends = [
  { id: "1", name: "Lan Phạm", avatar: "https://i.pravatar.cc/150?img=1" },
  { id: "2", name: "Hải Trần", avatar: "https://i.pravatar.cc/150?img=2" },
  { id: "3", name: "Quân Lê", avatar: "https://i.pravatar.cc/150?img=3" },
  { id: "4", name: "Thảo Nguyễn", avatar: "https://i.pravatar.cc/150?img=4" },
  { id: "5", name: "Minh Anh", avatar: "https://i.pravatar.cc/150?img=5" },
  { id: "6", name: "Trung Kiên", avatar: "https://i.pravatar.cc/150?img=6" },
  { id: "7", name: "Linh Đỗ", avatar: "https://i.pravatar.cc/150?img=7" },
];

const SearchPage: React.FC = () => {
  const [query, setQuery] = useState<string>("");
  const inputRef = useRef<HTMLInputElement>(null);
  const handleClear = () => {
    setQuery("");
    inputRef.current?.focus();
  };
  return (
    <>
      <BackNav pageName="Search" />
      {/* Input */}
      <div className="p-4 border-b border-secondary-border">
        <div
          className={`flex items-center h-[44px] px-3 border rounded-4xl bg-white gap-1 border-main-border`}
        >
          <Search className="w-4 h-4 text-gray-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            // onFocus={() => setOpen(true)}
            onBlur={(e) => {
              // nếu blur mà không click vào popup thì đóng
              // if (!e.relatedTarget) {
              //   setTimeout(() => setOpen(false), 150);
              // }
            }}
            placeholder="Tìm kiếm..."
            className="flex-1 bg-transparent outline-none text-sm w-full"
          />
          {query.length > 0 && (
            <button
              type="button"
              className="w-[22px] h-[22px] flex items-center justify-center text-gray-400 hover:text-black"
              onClick={handleClear}
            >
              <CloseIcon className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
      <ScrollArea className="min-h-0 ">
        <div className="pb-1 max-h-[calc(100vh-130px)]">
          {friends.map((f) => {
            return (
              <div
                key={f.id}
                className="relative flex items-center justify-between p-3 bg-white border-transparent shadow-custom-2 hover:shadow-custom-3 hover:z-10 transition-all cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={f.avatar}
                    alt={f.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <span className="font-medium text-gray-700">{f.name}</span>
                </div>
              </div>
            );
          })}
          <div className="h-1" />
        </div>
      </ScrollArea>
    </>
  );
};

export default SearchPage;
