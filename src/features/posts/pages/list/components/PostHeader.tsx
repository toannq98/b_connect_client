// PostHeader.tsx
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { formatFromNow } from "@/utils/format-date";
import type { LucideIcon } from "lucide-react";
import { Clock, MoreVertical } from "lucide-react";
import { useTranslation } from "react-i18next";

interface Author {
  firstName: string;
  lastName: string;
  avt?: string;
}

export interface MenuItem {
  icon: LucideIcon;
  label: string;
  onAction: () => void;
}

interface PostHeaderProps {
  author: Author;
  createdAt: string;
  menuItems: MenuItem[];
}

const PostHeader: React.FC<PostHeaderProps> = ({
  author,
  createdAt,
  menuItems,
}) => {
  const { i18n } = useTranslation();

  return (
    <div className="flex justify-between items-center mb-4">
      {/* Thông tin người tạo bài */}
      <div className="flex items-center gap-3">
        <img
          className="w-10 h-10 flex items-center justify-center rounded-full"
          src={author?.avt || "https://i.pravatar.cc/150?img=3"}
          alt="avt"
        />
        <div>
          <p className="font-semibold text-gray-900">{`${author?.firstName} ${author?.lastName}`}</p>
          <div className="flex items-center text-sm text-gray-500">
            <Clock className="w-4 h-4 mr-1" />
            {formatFromNow(createdAt, i18n.language as "vi" | "en")}
          </div>
        </div>
      </div>

      {/* Menu 3 chấm với Popover */}
      <Popover>
        <PopoverTrigger asChild>
          <button className="p-2 rounded-full hover:bg-gray-100">
            <MoreVertical className="w-5 h-5 text-gray-600" />
          </button>
        </PopoverTrigger>
        <PopoverContent align="end" className="w-40 p-2">
          {menuItems.map((item: MenuItem) => (
            <button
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
  );
};

export default PostHeader;
