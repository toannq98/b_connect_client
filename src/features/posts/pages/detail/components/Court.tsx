"use client";
import React from "react";
import SlotPlayer from "@/features/posts/components/SlotPlayer";
import type { Player } from "../../list";

type Position = "A1" | "A2" | "B1" | "B2";

interface CourtProps {
  activeRound: 1 | 2;
  players: Player[];
  slotOrder: { position: Position; round: 1 | 2 }[];
}

const Court: React.FC<CourtProps> = ({ activeRound, players, slotOrder }) => {
  return (
    <div className="bg-primary sm:p-[10px] p-[5px]">
      <div className="relative w-full h-[220px] border-3 border-white mx-auto">
        {/* Vạch giữa sân */}
        <div className="absolute top-0 bottom-0 left-1/2 w-[3px] bg-white"></div>

        {slotOrder
          .filter((s) => s.round === activeRound)
          .map((slot, index) => {
            const player = players.find(
              (p) => p.round === slot.round && p.position === slot.position
            );
            return (
              <SlotPlayer
                key={index}
                round={activeRound}
                name={player?.name}
                gender={player?.gender}
                level={player?.level}
                position={slot.position}
                status={player?.status}
                positionSize="small"
              />
            );
          })}
      </div>
    </div>
  );
};

export default Court;
