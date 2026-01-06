import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";
import ArrowUpIcon from "@components/Icons/ArrowUp";
import data from "@emoji-mart/data";
import Picker from "@emoji-mart/react";
import { DotsThree } from "@phosphor-icons/react";
import { Bell, BellOff, CircleX, Edit, Smile, Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { MenuItem } from "../../list/components/PostHeader";
import EditChatModal from "./EditChatModal";
import MembersChatModal from "./MembersChatModal";

interface Message {
  id: number;
  text: string;
  sender: string;
  name: string;
  avatar: string;
}

export default function ChatDetailPage() {
  const { chatId } = useParams();
  const navigate = useNavigate();
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [openEditChat, setOpenEditChat] = useState<boolean>(false);
  const [openMembersChat, setOpenMembersChat] = useState<boolean>(false);

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Chào anh em 😄",
      sender: "alice",
      name: "Alice",
      avatar: "https://i.pravatar.cc/150?img=32",
    },
    {
      id: 2,
      text: "Tôi là Alice",
      sender: "alice",
      name: "Alice",
      avatar: "https://i.pravatar.cc/150?img=32",
    },
    {
      id: 3,
      text: "Hi!",
      sender: "violet",
      name: "Violet",
      avatar: "https://i.pravatar.cc/150?img=15",
    },
    {
      id: 4,
      text: "Chào cả nhóm 😄",
      sender: "hana",
      name: "Hana",
      avatar: "https://i.pravatar.cc/150?img=36",
    },
    {
      id: 5,
      text: "Hello mọi người!",
      sender: "me",
      name: "Tôi",
      avatar: "https://i.pravatar.cc/150?img=5",
    },
    {
      id: 6,
      text: "Hôm nay họp lúc 8h nhé!",
      sender: "bob",
      name: "Bob",
      avatar: "https://i.pravatar.cc/150?img=8",
    },
  ]);

  const [showEmoji, setShowEmoji] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const [inputHeight, setInputHeight] = useState(31);
  const pickerRef = useRef<HTMLDivElement | null>(null);

  // ref to the ScrollArea wrapper so we can query the viewport element inside (shadcn)
  const scrollAreaWrapperRef = useRef<HTMLDivElement | null>(null);
  const scrollViewportRef = useRef<HTMLElement | null>(null);

  const [showScrollDown, setShowScrollDown] = useState(false);

  const toggleNoti = () => setIsMuted((prev) => !prev);

  const moreMenuItems: MenuItem[] = [
    {
      icon: Edit,
      label: "Đổi tên nhóm",
      onAction: () => setOpenEditChat(true),
    },
    {
      icon: Users,
      label: "Danh sách thành viên",
      onAction: () => setOpenMembersChat(true),
    },
    {
      icon: isMuted ? BellOff : Bell,
      label: isMuted ? "Tắt thông báo" : "Bật thông báo",
      onAction: toggleNoti,
    },
  ];

  const avatars = Array.from(
    new Map(
      messages.filter((m) => m.sender !== "me").map((m) => [m.sender, m.avatar])
    ).values()
  );

  // auto scroll to bottom when messages change (new message)
  useEffect(() => {
    // small timeout to ensure DOM updated
    const t = setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      // when new message arrives, hide the "go to bottom" button
      setShowScrollDown(false);
    }, 50);
    return () => clearTimeout(t);
  }, [messages]);

  // auto resize textarea
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "31px";
      const newHeight = Math.min(textarea.scrollHeight, 120);
      textarea.style.height = newHeight + "px";
      setInputHeight(newHeight + 32);
    }
  }, [message]);

  // click outside emoji
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target as Node)) {
        setShowEmoji(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Attach scroll listener to shadcn ScrollArea viewport
  useEffect(() => {
    const wrapper = scrollAreaWrapperRef.current;
    if (!wrapper) return;

    // ✅ query đúng theo Radix data-attribute
    const viewport = wrapper.querySelector<HTMLElement>(
      "[data-radix-scroll-area-viewport]"
    );
    if (!viewport) return;

    scrollViewportRef.current = viewport;

    const handleScroll = () => {
      const el = scrollViewportRef.current;
      if (!el) return;
      const { scrollTop, scrollHeight, clientHeight } = el;
      const isAtBottom = scrollTop + clientHeight >= scrollHeight - 20;
      setShowScrollDown(!isAtBottom);
    };

    // chạy 1 lần để xác định trạng thái ban đầu
    handleScroll();

    viewport.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      // ✅ cleanup đúng chuẩn
      viewport.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      scrollViewportRef.current = null;
    };
  }, []);

  const handleSend = () => {
    if (!message.trim()) return;
    const newMsg: Message = {
      id: Date.now(),
      text: message,
      sender: "me",
      name: "Tôi",
      avatar: "https://i.pravatar.cc/150?img=5",
    };
    setMessages((prev) => [...prev, newMsg]);
    setMessage("");
    setShowEmoji(false);
  };

  const handleEmojiSelect = (emoji: any) => {
    setMessage((prev) => prev + emoji.native);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const scrollToBottom = () => {
    const viewport = scrollViewportRef.current;
    if (viewport) {
      viewport.scrollTo({
        top: viewport.scrollHeight,
        behavior: "instant",
      });
    } else {
      messagesEndRef.current?.scrollIntoView({ behavior: "instant" });
    }
    setShowScrollDown(false);
  };

  return (
    <>
      <EditChatModal
        isOpen={openEditChat}
        onClose={() => setOpenEditChat(false)}
      />
      <MembersChatModal
        isOpen={openMembersChat}
        onClose={() => setOpenMembersChat(false)}
      />
      <div className="flex flex-col h-[calc(100vh-200px)] bg-white relative">
        {/* HEADER */}
        <div className="absolute top-0 left-0 right-0 mx-[16px] flex items-center z-20 pointer-events-none">
          <div className="pointer-events-auto flex items-center justify-between gap-2 px-[16px] h-[64px] backdrop-blur-[2x] bg-white/65 border border-field rounded-full w-[100%] max-w-2xl">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-4">
                  {avatars.slice(0, 3).map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      className="w-8 h-8 rounded-full border-2 border-white"
                    />
                  ))}
                  {avatars.length > 3 && (
                    <div className="w-8 h-8 rounded-full bg-gray-300 border-2 border-white flex items-center justify-center text-xs font-semibold text-gray-700">
                      +{avatars.length - 3}
                    </div>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-[15px] text-gray-900 truncate max-w-[150px]">
                    Nhóm cầu lông
                  </p>
                  <p className="text-[13px] text-gray-500 truncate max-w-[120px]">
                    {avatars.length + 1} thành viên
                  </p>
                </div>
              </div>
            </div>
            <Popover>
              <PopoverTrigger asChild>
                <div className="w-[34px] h-[34px] rounded-full hover:bg-custom-color-4 flex justify-center items-center cursor-pointer">
                  <DotsThree size={22} weight="bold" />
                </div>
              </PopoverTrigger>
              <PopoverContent align="end" className="w-60 p-2">
                {moreMenuItems.map((item: MenuItem) => (
                  <button
                    key={item.label}
                    onClick={item.onAction}
                    className="w-full flex items-center gap-2 text-left px-3 py-2 rounded hover:bg-gray-100"
                  >
                    <item.icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                ))}
              </PopoverContent>
            </Popover>
          </div>
        </div>

        {/* KHU CHAT */}
        <div className="flex-1 min-h-0 bg-transparent relative">
          {/* wrapper để query viewport bên trong ScrollArea */}
          <div ref={scrollAreaWrapperRef} className="h-full">
            <ScrollArea className="h-full px-[16px]">
              {/* nội dung chat: dùng 1 container có overflow trong viewport của scrollArea */}
              <div className="max-w-2xl mx-auto pt-[70px]">
                {messages.map((m, i) => {
                  const prev = messages[i - 1];
                  const next = messages[i + 1];
                  const isSameSenderPrev = prev && prev.sender === m.sender;
                  const isSameSenderNext = next && next.sender === m.sender;

                  const isFirstOfGroup = !isSameSenderPrev;
                  const isLastOfGroup = !isSameSenderNext;

                  return (
                    <div
                      key={m.id}
                      className={`flex ${
                        m.sender === "me" ? "justify-end" : "justify-start"
                      }`}
                    >
                      <div
                        className={`w-full flex items-end gap-2 ${
                          m.sender === "me" ? "flex-row-reverse" : ""
                        }`}
                      >
                        {m.sender !== "me" && isFirstOfGroup && (
                          <img
                            src={m.avatar}
                            className="w-8 h-8 rounded-full mb-[2px]"
                          />
                        )}
                        <div
                          className={`flex flex-col w-full ${
                            !isSameSenderPrev ? "mt-3" : "mt-0.5"
                          } ${isSameSenderNext ? "mb-0.5" : "mb-3"}`}
                        >
                          {isFirstOfGroup && m.sender !== "me" && (
                            <p className="text-xs text-gray-500 ml-1 mb-1">
                              {m.name}
                            </p>
                          )}
                          <div
                            className={`w-fit px-4 py-2 text-[15px] rounded-3xl max-w-[70%] leading-snug whitespace-pre-wrap wrap-anywhere
                            ${
                              m.sender === "me"
                                ? "bg-[#1D9BF0] text-white ml-auto"
                                : "bg-gray-100 text-gray-900"
                            }
                            ${
                              m.sender === "me"
                                ? isLastOfGroup
                                  ? "rounded-br-none"
                                  : "rounded-br-sm"
                                : isLastOfGroup
                                ? "rounded-bl-none"
                                : "rounded-bl-sm"
                            }
                            ${
                              !isFirstOfGroup && m.sender !== "me"
                                ? "ml-10"
                                : ""
                            }`}
                          >
                            {m.text}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}

                <div style={{ height: inputHeight + 24 }} />
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>
          </div>
        </div>

        {/* NÚT SCROLL XUỐNG */}
        {showScrollDown && (
          <button
            onClick={scrollToBottom}
            aria-label="Go to newest message"
            className="absolute right-6 bottom-28 w-10 h-10 rounded-full bg-gray-200 shadow-lg flex items-center justify-center hover:bg-gray-300 transition-colors z-50"
          >
            {/* rotate 180 để mũi tên chỉ xuống (tới tin nhắn mới nhất) */}
            <ArrowUpIcon className="rotate-180" />
          </button>
        )}

        {/* KHU GỬI TIN NHẮN */}
        <div className="absolute left-0 right-0 bottom-0 mx-[16px] mb-[32px] flex justify-center z-30 pointer-events-none">
          <div className="flex items-end gap-2 w-full p-[12px] border border-field rounded-[30px] backdrop-blur-[2x] bg-white/40 pointer-events-auto">
            <div className="relative">
              {showEmoji && (
                <div
                  ref={pickerRef}
                  className="absolute bottom-14 left-0 shadow-xl z-40"
                >
                  <Picker
                    data={data}
                    onEmojiSelect={handleEmojiSelect}
                    theme="light"
                  />
                </div>
              )}
              <button
                onClick={() => setShowEmoji((v) => !v)}
                className="p-2 text-gray-500 hover:text-blue-600"
              >
                {!showEmoji ? <Smile size={22} /> : <CircleX size={22} />}
              </button>
            </div>

            <div className="flex items-end gap-2 w-full max-w-2xl px-1 border border-field rounded-[15px]">
              <textarea
                ref={textareaRef}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Start a message"
                onKeyDown={handleKeyDown}
                className="flex-1 bg-transparent resize-none border-none focus-visible:ring-0 text-[15px]
                overflow-y-auto max-h-[120px] min-h-[31px] h-[31px]
                scrollbar-thin-custom rounded-none py-1 px-2 outline-none"
              />
              {message.trim() && (
                <button
                  onClick={handleSend}
                  className="w-[36px] h-[24px] bg-[#1D9BF0] text-white rounded-full flex justify-center items-center mb-[3px]"
                >
                  <ArrowUpIcon />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
