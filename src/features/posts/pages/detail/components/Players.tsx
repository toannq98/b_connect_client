"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { Phone, User, Users } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import type { UserSlot } from "..";


interface PostPlayersProps {
  userSlots: UserSlot[];
}
export default function PostPlayers({
  userSlots,
}: PostPlayersProps) {
  let users = userSlots;
  // console.log("userSlots", userSlots);

  const { t } = useTranslation();
  const isMobile = useMediaQuery();
  const [userList, setUserList] = useState<UserSlot[]>(users);
  const [acceptedUsers, setAcceptedUsers] = useState<Record<string, boolean>>(
    {}
  );
  const [rejectingUserId, setRejectingUserId] = useState<string | null>(null);

  const handlePhoneClick = (phone: string, e: React.MouseEvent) => {
    e.stopPropagation();
    console.log("Call / open zalo for:", phone);
  };

  const handleAccept = (userId: string) => {
    setAcceptedUsers((prev) => ({ ...prev, [userId]: true }));
  };

  const handleRejectConfirm = (userId: string) => {
    setUserList((prev) => prev.filter((u) => u.user.userId !== userId));
    setRejectingUserId(null);
  };

  // component hiển thị user item
  const renderUserItem = (user: UserSlot) => {
    const isAccepted = acceptedUsers[user.user.userId] || false;
    const isRejecting = rejectingUserId === user.user.userId;

    return (
      <div
        key={user.user.userId}
        className="border-b border-gray-200 p-4 bg-white"
      >
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <User className="w-5 h-5 text-gray-500" />
              <span className="font-semibold text-base">{`${user.user.firstName} ${user.user.lastName}`}</span>
            </div>
            <div
              onClick={(e) => handlePhoneClick(user.user.phone, e)}
              className="text-sm text-blue-500 mt-1 hover:underline cursor-pointer flex items-center gap-1"
            >
              <Phone className="w-4 h-4" />
              {user?.user.phone}
            </div>
          </div>
          <span className="text-xs text-primary font-boldpx-2 py-0.5 text-xs font-medium rounded-full bg-blue-100 px-2 py-1">
            {t("post.slot")}: {user.slots.length}
          </span>
        </div>

        {/* Slots */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
          {user.slots.map((slot) => (
            <div
              key={slot.id}
              className={`rounded-lg border p-3 transition ${
                isAccepted
                  ? "bg-green-50 border-green-400"
                  : "bg-gray-50 border-gray-200"
              }`}
            >
              <div className="font-medium">{slot.name}</div>
              <div className="text-xs text-gray-600">
                {t("post.gender")}: {slot.gender}
              </div>
              <div className="text-xs text-gray-600">
                {t("post.level")}: {slot.level}
              </div>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex justify-end mt-4">
          {isAccepted ? (
            <span className="text-green-600 font-medium text-sm">
              ✅ {t("post.confirmed") || "Đã xác nhận"}
            </span>
          ) : isRejecting ? (
            <div className="w-full border border-red-300 bg-red-50 rounded-lg p-3 flex flex-col sm:flex-row sm:items-center gap-2">
              <span className="text-sm text-red-700 flex-1">
                {t("post.delete_confirm", { userName: user.user.lastName })}
              </span>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => handleRejectConfirm(user.user.userId)}
                >
                  {t("post.delete")}
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setRejectingUserId(null)}
                >
                  {t("post.cancel")}
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex gap-2">
              <Button size="sm" onClick={() => handleAccept(user.user.userId)}>
                {t("post.accept") || "Accept"}
              </Button>
              <Button
                size="sm"
                variant="destructive"
                onClick={() => setRejectingUserId(user.user.userId)}
              >
                {t("post.reject") || "Reject"}
              </Button>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div>
      {userList.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-10 text-center text-gray-500">
          <Users className="w-12 h-12 text-gray-400 mb-3" />
          <p className="text-base font-medium">{t("post.no_players")}</p>
          <p className="text-sm text-gray-400 mt-1">
            {t("post.no_players_hint")}
          </p>
        </div>
      ) : isMobile ? (
        <Accordion type="multiple" className="w-full space-y-3">
          {userList.map((user) => (
            <AccordionItem key={user.user.userId} value={user.user.userId}>
              <AccordionTrigger className="text-sm font-medium hover:no-underline">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-gray-500 shrink-0" />
                  <span>{`${user.user.firstName} ${user.user.lastName}`}</span>
                  <span className="text-gray-500 text-xs">
                    ({t("post.slot")} {user.slots.length})
                  </span>
                </div>
              </AccordionTrigger>
              <AccordionContent>{renderUserItem(user)}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      ) : (
        <div className="space-y-4">{userList.map(renderUserItem)}</div>
      )}
    </div>
  );
}
