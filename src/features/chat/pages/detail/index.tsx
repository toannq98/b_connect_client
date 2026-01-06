import BackIcon from "@/components/Icons/Back";
import { ScrollArea } from "@/components/ui/scroll-area";
import ArrowUpIcon from "@components/Icons/ArrowUp";
import data from "@emoji-mart/data";
import Picker from "@emoji-mart/react";
import { DotsThree } from "@phosphor-icons/react";
import { CircleX, Smile, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

interface Message {
  id: number;
  text: string;
  sender: string;
  name?: string;
  avatar?: string;
}

export default function ChatDetailPage() {
  const { chatId } = useParams();
  const navigate = useNavigate();

  // Giả lập phân biệt chat đơn / nhóm
  const isGroupChat = true;

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>(
    isGroupChat
      ? [
          {
            id: 1,
            text: "Chào anh em 😄",
            sender: "alice",
            name: "alice",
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
            name: "violet",
            avatar: "https://i.pravatar.cc/150?img=15",
          },
          {
            id: 4,
            text: "Chào anh em 😄",
            sender: "hana",
            name: "hana",
            avatar: "https://i.pravatar.cc/150?img=36",
          },
          {
            id: 5,
            text: "Hello cả nhóm!",
            sender: "me",
            name: "Tôi",
            avatar: "https://i.pravatar.cc/150?img=5",
          },
          {
            id: 6,
            text: "Hôm nay họp lúc 8h nhé!",
            sender: "bob",
            name: "bob",
            avatar: "https://i.pravatar.cc/150?img=8",
          },
        ]
      : [
          { id: 1, text: "Chào nhé!", sender: "me" },
          { id: 2, text: "Hello bro 😄", sender: "other" },
        ]
  );

  const [showEmoji, setShowEmoji] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const [inputHeight, setInputHeight] = useState(31);
  const pickerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;

      // Nếu click nằm trong picker hoặc trong nút => KHÔNG đóng
      if (
        pickerRef.current?.contains(target) ||
        buttonRef.current?.contains(target)
      ) {
        return;
      }

      // Còn lại thì đóng
      setShowEmoji(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const avatars = Array.from(
    new Map(
      messages
        .filter((m) => m.sender !== "me") // loại chính mình khỏi nhóm
        .map((m) => [m.sender, m.avatar])
    ).values()
  );
  // console.log("avatars", avatars);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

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
    // setShowEmoji(false);
  };

  // Auto resize textarea
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "31px";
      const newHeight = Math.min(textarea.scrollHeight, 120);
      textarea.style.height = newHeight + "px";
      setInputHeight(newHeight + 32);
    }
  }, [message]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-screen bg-white relative">
      {/* HEADER */}
      <div className="absolute top-0 left-0 right-0 mt-[16px] mx-[16px] flex items-center z-20 pointer-events-none">
        <div className="pointer-events-auto flex items-center justify-between gap-2 px-[16px] h-[64px] backdrop-blur-[2x] bg-white/65 border border-field rounded-full w-[100%] max-w-2xl">
          <div className="flex items-center gap-4">
            <div
              onClick={() => navigate("/chats")}
              className="w-[34px] h-[34px] rounded-full hover:bg-custom-color-4 flex justify-center items-center cursor-pointer"
            >
              <BackIcon />
            </div>
            <div className="flex items-center gap-2">
              {isGroupChat ? (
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
              ) : (
                <div className="w-[32px] h-[32px] rounded-full bg-pink-600 flex items-center justify-center text-white font-semibold">
                  N
                </div>
              )}
              <div className="min-w-0">
                <p
                  className="font-bold text-[15px] leading-[18px] text-gray-900 truncate max-w-[150px]"
                  // title={isGroupChat ? "Nhóm React Devs" : "Nong Toan"}
                >
                  {isGroupChat ? "Nhóm React Devs ád ádaad" : "Nong Toan"}
                </p>
                <p className="text-[13px] leading-[13px] text-gray-500 truncate max-w-[120px]">
                  {isGroupChat ? "3 thành viên" : "Level: TBY"}
                </p>
              </div>
            </div>
          </div>

          <div
            className="w-[34px] h-[34px] rounded-full hover:bg-custom-color-4 flex justify-center items-center cursor-pointer"
            onClick={() => navigate(`/chats/1/info`)}
          >
            <DotsThree size={22} weight="bold" className="cursor-pointer" />
          </div>
        </div>
      </div>

      {/* CHAT AREA */}
      <ScrollArea className="flex-1 min-h-0 px-3 bg-transparent">
        <div className="max-w-2xl mx-auto pt-[100px]">
          {messages.map((m, i) => {
            const prev = messages[i - 1];
            const next = messages[i + 1];
            const isSameSenderPrev = prev && prev.sender === m.sender;
            const isSameSenderNext = next && next.sender === m.sender;

            const isFirstOfGroup = !isSameSenderPrev;
            const isLastOfGroup = !isSameSenderNext;

            const showName = isGroupChat && isFirstOfGroup && m.sender !== "me";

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
                  {isGroupChat && m.sender !== "me" && isFirstOfGroup && (
                    <img
                      src={m.avatar}
                      alt={m.name}
                      className="w-8 h-8 rounded-full mb-[2px]"
                    />
                  )}

                  <div
                    className={`flex flex-col w-full ${
                      !isSameSenderPrev ? "mt-3" : "mt-0.5"
                    } ${isSameSenderNext ? "mb-0.5" : "mb-3"}`}
                  >
                    {showName && (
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
                  ${!isFirstOfGroup && m.sender !== "me" ? "ml-10" : ""}
                `}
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

      {/* INPUT AREA */}
      <div className="absolute left-0 right-0 bottom-0 mx-[16px] mb-[32px] flex justify-center z-30 pointer-events-none">
        <div className="flex items-end gap-2 w-full p-[12px] border border-field rounded-[30px] backdrop-blur-[2x] bg-white/40 pointer-events-auto">
          <div className="relative">
            {showEmoji && (
              <div
                ref={pickerRef}
                onClick={(e) => e.stopPropagation()}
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
              // ref={emojiButtonRef}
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
              className={`
                flex-1 bg-transparent resize-none border-none focus-visible:ring-0 text-[15px]
                overflow-y-auto max-h-[120px] min-h-[31px] h-[31px]
                scrollbar-thin-custom rounded-none py-1 px-2 outline-none
              `}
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
  );
}
