"use client";

import BackNav from "@/components/BackNav";
import Tabs from "@/components/Tabs";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams, useSearchParams } from "react-router";
import ChooseSlot from "./components/JoinMatch";
import PostPlayersManager from "./components/Players";
import PostReviews from "./components/Reviews";
import { useAppDispatch } from "@/store/hook";
import { showToast } from "@/store/global-slice";
import type { Player } from "../list";
import type { MenuItem } from "../list/components/PostHeader";
import { Edit, Trash2 } from "lucide-react";
import PostHeader from "../list/components/PostHeader";
import { formatFromNow } from "@/utils/format-date";
import ChatsGroup from "./components/ChatsGroup";

type Position = "A1" | "A2" | "B1" | "B2";

export type User = {
  userId: string;
  phone: string;
  avatar?: string;
  firstName?: string;
  lastName?: string;
};

export type UserSlot = {
  user: User;
  slots: Player[];
};

const slotOrder: { position: Position; round: 1 | 2 }[] = [
  { position: "A1", round: 1 },
  { position: "A2", round: 1 },
  { position: "B1", round: 1 },
  { position: "B2", round: 1 },
  { position: "A1", round: 2 },
  { position: "A2", round: 2 },
  { position: "B1", round: 2 },
  { position: "B2", round: 2 },
];
const positionOrder: Position[] = ["A1", "A2", "B1", "B2"];

const PostDetailPage: React.FC<any> = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { postId } = useParams();
  const dispatch = useAppDispatch();
  const [searchParams] = useSearchParams();
  const [activeRound, setActiveRound] = useState<1 | 2>(1);
  const [userSlots, setUserSlots] = useState<UserSlot[]>([]);

  const [mode, setMode] = useState<"add" | "edit">("add");

  const moreMenuItems: MenuItem[] = [
    {
      icon: Edit,
      label: t("post.edit_post"),
      onAction: () => navigate(`/post/edit/${postId}`),
    },
    {
      icon: Trash2,
      label: t("post.delete_post"),
      onAction: () => console.log("handle delete post"),
    },
  ];

  // --- Core logic ---
  const addOrUpdateUserSlot = (formValues: any) => {
    const userPhone = formValues.phone;
    const userId = userPhone; // tạm lấy phone làm userId
    const existingIndex = userSlots.findIndex(
      (u) => u.user.phone === userPhone
    );

    if (existingIndex !== -1) {
      // sửa user
      const updated = [...userSlots];
      updated[existingIndex] = {
        ...updated[existingIndex],
        slots: formValues.slots.map((s: any, idx: number) => {
          const index = idx % 4;
          const position = positionOrder[index];
          const round = idx < 4 ? 1 : 2;
          return {
            // id:
            //   updated[existingIndex].slots[idx]?.id ??
            //   Date.now().toString() + idx,
            name: s.name,
            gender: s.gender,
            level: s.level,
            position,
            round,
            status: "pending",
          };
        }),
      };
      setUserSlots(updated);
      dispatch(
        showToast({
          description: t("post.update_slot_sucess"),
        })
      );
    } else {
      // thêm user mới
      const newUserSlot: UserSlot = {
        user: { userId, phone: userPhone },
        slots: formValues.slots.map((s: any, idx: number) => {
          const index = userSlots.flatMap((u) => u.slots).length + idx;
          const round = index < 4 ? 1 : 2;
          const posIndex = index % 4;
          const position = positionOrder[posIndex];
          return {
            id: Date.now().toString() + idx,
            name: s.name,
            gender: s.gender,
            level: s.level,
            position,
            round,
            status: "pending",
          };
        }),
      };
      setUserSlots((prev) => [...prev, newUserSlot]);
      setMode("edit");
      dispatch(
        showToast({
          description:
            "Bạn đã thêm slot thành công. Vui lòng chờ người tuyển xác nhận.",
        })
      );
    }
  };

  return (
    <>
      <BackNav pageName="Chi tiết buổi giao lưu" />
      <div className="px-[16px] pt-[16px]">
        <PostHeader
          author={{
            firstName: "Quốc",
            lastName: "Toàn",
          }}
          createdAt={formatFromNow(
            "2025-09-18T19:00:00.000Z",
            i18n.language as "vi" | "en"
          )}
          menuItems={moreMenuItems}
        />
      </div>
      {/* Tabs */}
      <Tabs
        defaultKey={"pick_slot"}
        items={[
          { key: "pick_slot", label: t("post.join_match") },
          { key: "chats", label: t("Chats") },
          { key: "players", label: t("post.players_manager") },
          { key: "reviews", label: t("post.reviews") },
        ]}
        className="mb-4"
        useParam
      />

      {/* Choose Slot */}
      {!searchParams.get("tab") && (
        <ChooseSlot
          mode={mode}
          activeRound={activeRound}
          setActiveRound={setActiveRound}
          userSlots={userSlots}
          slotOrder={slotOrder}
          addOrUpdateUserSlot={addOrUpdateUserSlot}
          setUserSlots={setUserSlots}
        />
      )}

      {searchParams.get("tab") === "chats" && <ChatsGroup />}
      {searchParams.get("tab") === "players" && (
        <PostPlayersManager userSlots={userSlots} />
      )}
      {searchParams.get("tab") === "reviews" && <PostReviews />}
    </>
  );
};

export default PostDetailPage;
