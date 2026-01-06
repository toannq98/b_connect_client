"use client";

import TabRound from "@/features/posts/components/TabRound";
import { useTranslation } from "react-i18next";
import type { UserSlot } from "..";
import type { Player } from "../../list";
import AddSlotForm from "./AddPlayerForm";
import Court from "./Court";

interface JoinMatchProps {
  activeRound: 1 | 2;
  setActiveRound: (round: 1 | 2) => void;
  mode: "add" | "edit";
  userSlots: UserSlot[];
  slotOrder: { position: Player["position"]; round: 1 | 2 }[];
  addOrUpdateUserSlot: (formValues: any) => void;
  setUserSlots: React.Dispatch<React.SetStateAction<UserSlot[]>>;
}

const JoinMatch: React.FC<JoinMatchProps> = ({
  activeRound,
  setActiveRound,
  userSlots,
  slotOrder,
  mode,
  addOrUpdateUserSlot,
  setUserSlots,
}) => {
  const { t } = useTranslation();

  const players = userSlots.flatMap((u) => u.slots);

  return (
    <div className="flex flex-col gap-4 md:gap-[16px]">
      <div className="relative">
        <div className="absolute top-[17px] left-0 pl-[4px] pr-[12px] py-[2px] bg-[#2E7D32] z-[10] shadow-label rounded-r-xl">
          <div className="text-[13px] text-white font-medium">Sân 3</div>
        </div>
        <TabRound activeRound={activeRound} setActiveRound={setActiveRound} />
        <Court
          activeRound={activeRound}
          players={players}
          slotOrder={slotOrder}
        />
      </div>

      {/* Players */}
      <div className="flex items-center justify-between gap-4 px-[16px]">
        <span>
          👨 {t("post.stat_male")}:{" "}
          {players.filter((p) => p.gender === "1").length}/4
        </span>
        <span>
          👩 {t("post.stat_female")}:{" "}
          {players.filter((p) => p.gender === "0").length}/4
        </span>
        <span>
          👥 {t("post.stat_total")}: {players.length}/8
        </span>
      </div>

      <div className="px-[16px]">
        <AddSlotForm
          mode={mode}
          userSlots={userSlots}
          setUserSlots={setUserSlots}
          handleSubmitForm={addOrUpdateUserSlot}
        />
      </div>
    </div>
  );
};

export default JoinMatch;
