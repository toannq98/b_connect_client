import { ScrollArea } from "@/components/ui/scroll-area";
import { useState } from "react";

interface FriendRequest {
  id: string;
  name: string;
  avatar: string;
}

const mockRequests: FriendRequest[] = [
  {
    id: "1",
    name: "Nguyễn Văn A",
    avatar: "https://i.pravatar.cc/150?img=11",
  },
  {
    id: "2",
    name: "Lê Thị B",
    avatar: "https://i.pravatar.cc/150?img=22",
  },
  {
    id: "3",
    name: "Trần Văn C",
    avatar: "https://i.pravatar.cc/150?img=33",
  },
];

const Item = (item: FriendRequest) => {
  const [isFriend, setisFriend] = useState<boolean>(false);
  const handleCancelFriend = () => {
    setisFriend(false);
  };
  const handleAddFriend = () => {
    setisFriend(true);
  };
  return (
    <div
      key={item.id}
      className="relative justify-between flex gap-2 py-3 transition-all cursor-pointer shadow-custom-2 hover:shadow-custom-3 hover:z-10 border-transparent px-[16px]"
    >
      <div className="flex items-center gap-3">
        <img
          src={item.avatar}
          alt={item.name}
          className="w-[40px] h-[40px] rounded-full object-cover"
        />
        <div>
          <h4 className="font-medium text-gray-900">{item.name}</h4>
        </div>
      </div>

      <div className="flex flex-row gap-2 shrink-0">
        {!isFriend ? (
          <button
            onClick={handleAddFriend}
            className="max-h-[38px] px-3 py-2 text-xs font-medium bg-[#00994C]/90 text-white rounded-full hover:bg-[#008d45] active:scale-[0.97] transition min-w-[73px]"
          >
            Thêm bạn
          </button>
        ) : (
          <button
            onClick={handleCancelFriend}
            className="max-h-[38px] px-3 py-2 text-xs font-medium bg-gray-200 rounded-full hover:bg-gray-300 active:scale-[0.97] transition min-w-[73px]"
          >
            Huỷ kết bạn
          </button>
        )}
      </div>
    </div>
  );
};

export default function FriendList() {
  return (
    <div className="flex flex-col bg-white text-gray-900">
      {/* Danh sách lời mời */}
      <ScrollArea className="flex-1 min-h-1">
        <div className="flex flex-col divide-y divide-gray-100 max-h-[calc(100vh-110px)]">
          {mockRequests.map((item) => (
            <Item key={item.id} {...item} />
          ))}
        </div>
        <div className="h-1" />
      </ScrollArea>
    </div>
  );
}
