import { useState, useRef } from "react";
import { Search } from "lucide-react";
import CloseIcon from "@/components/Icons/Close";

const mockUsers = [
  { id: "u1", name: "Nguyễn Văn A" },
  { id: "u2", name: "Trần Thị B" },
  { id: "u3", name: "Lê Văn C" },
];

const SearchBar: React.FC = () => {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClear = () => {
    setQuery("");
    inputRef.current?.focus();
  };

  const filteredUsers =
    query.trim().length > 0
      ? mockUsers.filter((u) =>
          u.name.toLowerCase().includes(query.toLowerCase())
        )
      : [];

  return (
    <div className="relative w-full max-w-[680px]">
      {/* Input */}
      <div
        className={`flex items-center h-[44px] px-3 border rounded-4xl bg-white gap-1 ${
          open ? "ring-2 ring-primary" : "border-main-border"
        }`}
      >
        <Search className="w-4 h-4 text-gray-400" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setOpen(true)}
          onBlur={(e) => {
            // nếu blur mà không click vào popup thì đóng
            if (!e.relatedTarget) {
              setTimeout(() => setOpen(false), 150);
            }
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

      {/* Popup */}
      {open && (
        <div
          className="absolute min-h-[100px] top-full left-0 mt-2 w-full bg-white border border-gray-200 rounded-xl shadow-lg p-3 z-50"
          tabIndex={-1}
        >
          {query.trim().length === 0 ? (
            <p className="text-gray-500 text-sm">
              Tìm kiếm theo tên người dùng
            </p>
          ) : filteredUsers.length === 0 ? (
            <p className="text-gray-500 text-sm">Không tìm thấy</p>
          ) : (
            <ul className="space-y-2">
              {filteredUsers.map((user) => (
                <li
                  key={user.id}
                  tabIndex={0}
                  className="p-2 rounded-md hover:bg-gray-100 cursor-pointer text-sm"
                >
                  {user.name}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
