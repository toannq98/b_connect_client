import BackNav from "@/components/BackNav";
import NewChatIcon from "@/components/Icons/NewChat";
import { ScrollArea } from "@/components/ui/scroll-area";
import clsx from "clsx";
import { Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CreateChatModal } from "../../components/CreateChatModal";
import {
  connectChatSocket,
  disconnectChatSocket,
} from "@/lib/socket/socket.manager";

export default function MessagesPage() {
  const [openModal, setOpenModal] = useState(false);
  const navigate = useNavigate();

  const messages = [
    {
      id: "1",
      name: "Minh Nguyễn",
      lastMessage: "Hôm qua đánh cầu căng thật 🥳",
      time: "2h ago",
      avatar: "https://i.pravatar.cc/150?img=12",
      unread: true,
      group: false,
      online: true,
    },
    {
      id: "2",
      name: "Tú Phạm",
      lastMessage: "Ok mai gặp nhé!",
      time: "1d ago",
      avatar: "https://i.pravatar.cc/150?img=8",
      unread: false,
      group: false,
      online: false,
    },
    {
      id: "3",
      name: "Nhóm Cầu Lông T7",
      lastMessage: "Ai mang cầu nhé?",
      time: "3h ago",
      avatar: "https://i.pravatar.cc/150?img=9",
      unread: false,
      group: true,
      online: false,
    },
    {
      id: "4",
      name: "Hà My",
      lastMessage: "Gửi ảnh đi 😄",
      time: "3d ago",
      avatar: "https://i.pravatar.cc/150?img=10",
      unread: true,
      group: false,
      online: true,
    },
  ];

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "unread" | "groups">("all");

  const filteredMessages = useMemo(() => {
    let list = messages.filter((m) =>
      m.name.toLowerCase().includes(search.toLowerCase()),
    );
    if (filter === "unread") list = list.filter((m) => m.unread);
    if (filter === "groups") list = list.filter((m) => m.group);
    return list;
  }, [messages, search, filter]);

  const handleMarkAsRead = (id: string) => {
    const msg = messages.find((m) => m.id === id);
    if (msg && msg.unread) msg.unread = false;
  };

  useEffect(() => {
    connectChatSocket();

    return () => {
      disconnectChatSocket();
    };
  }, []);

  return (
    <>
      <BackNav
        pageName="Chats"
        rightBtn={
          <button onClick={() => setOpenModal(true)} className="">
            <NewChatIcon />
          </button>
        }
      />
      <div className="flex flex-col bg-white">
        {/* Header */}
        {/* <div className="flex items-center justify-between px-[16px] py-4 bg-white/90 backdrop-blur-sm border-b border-secondary-border">
          <h1 className="text-[20px] font-semibold text-gray-800 tracking-tight">
            Chat
          </h1>
          <button
            onClick={() => setOpenModal(true)}
            className="flex items-center justify-center bg-[#00994C] hover:bg-[#008040] text-white w-[40px] h-[40px] rounded-full shadow-sm transition-all"
          >
            <Plus size={20} strokeWidth={3} />
          </button>
        </div> */}

        {/* SEARCH + FILTER */}
        <div className="px-[16px] py-4 bg-white border-b border-secondary-border">
          <div className="relative mb-4 shrink-0">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
              <Search size={17} strokeWidth={2} />
            </div>
            <input
              type="text"
              placeholder="Search friends..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 text-[15px] rounded-full border border-gray-200 focus:ring-2 focus:ring-[#00994C]/20 focus:border-[#00994C] transition-all placeholder:text-gray-400 hover:bg-gray-50"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {[
              { key: "all", label: "All" },
              { key: "unread", label: "Unread" },
              { key: "groups", label: "Groups" },
            ].map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key as any)}
                className={clsx(
                  "px-4 py-1.5 rounded-full text-sm font-medium transition-all border border-gray-200 whitespace-nowrap",
                  filter === f.key
                    ? "bg-primary text-white border-primary"
                    : "bg-white text-gray-600 hover:bg-gray-100",
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* === CONTENT === */}
        <ScrollArea className="min-h-0">
          <div className="pb-1 max-h-[calc(100vh-180px)]">
            {filteredMessages.map((msg) => (
              <div
                key={msg.id}
                onClick={() => {
                  handleMarkAsRead(msg.id);
                  navigate(`/chats/${msg.id}`);
                }}
                className={clsx(
                  "relative flex items-center gap-4 py-3 px-[16px] transition-all cursor-pointer border-b shadow-custom-2 hover:shadow-custom-3 hover:z-10 border-transparent",
                  msg.unread ? "" : "bg-[#f2f6fc]",
                )}
              >
                <div className="relative shrink-0">
                  <img
                    src={msg.avatar}
                    alt={msg.name}
                    className={clsx(
                      "w-12 h-12 rounded-full object-cover transition-all",
                      msg.unread && "ring-2 ring-[#00994C]/40",
                    )}
                  />

                  {/* === ONLINE/OFFLINE DOT === */}
                  <span
                    className={clsx(
                      "absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-white shadow-sm",
                      msg.online ? "bg-[#2ECC71]" : "bg-gray-400",
                    )}
                  ></span>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center">
                    <h3
                      className={clsx(
                        "truncate",
                        msg.unread
                          ? "text-gray-900 font-semibold"
                          : "text-gray-800 font-medium",
                      )}
                    >
                      {msg.name}
                    </h3>
                    <span
                      className={clsx(
                        "text-xs",
                        msg.unread ? "text-[#00994C]" : "text-gray-400",
                      )}
                    >
                      {msg.time}
                    </span>
                  </div>
                  <p
                    className={clsx(
                      "text-sm truncate",
                      msg.unread
                        ? "text-gray-800 font-medium"
                        : "text-gray-500 font-normal",
                    )}
                  >
                    {msg.lastMessage}
                  </p>
                </div>
              </div>
            ))}
            <div className="h-1 block" />
          </div>
        </ScrollArea>

        {/* Modal */}
        <CreateChatModal open={openModal} onClose={() => setOpenModal(false)} />
      </div>
    </>
  );
}
