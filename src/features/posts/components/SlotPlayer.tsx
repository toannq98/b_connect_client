import React from "react";
import { Mars, Venus } from "lucide-react";
import { levelsMapping } from "@/constants/mappings";
import { useTranslation } from "react-i18next";

interface SlotPlayerProps {
  name?: string;
  gender?: string; // "1" = male, "0" = female
  level?: number;
  position: "A1" | "A2" | "B1" | "B2";
  round?: number;
  positionSize?: "big" | "small";
  status?: "pending" | "confirmed";
}

const positionClasses: Record<
  SlotPlayerProps["position"],
  { big: string; small: string }
> = {
  A1: { big: "top-6 left-1/7", small: "top-0 left-1/7" },
  A2: { big: "bottom-6 left-1/7", small: "bottom-0 left-1/7" },
  B1: { big: "top-6 right-1/7", small: "top-0 right-1/7" },
  B2: { big: "bottom-6 right-1/7", small: "bottom-0 right-1/7" },
};

const SlotPlayer: React.FC<SlotPlayerProps> = ({
  name,
  gender,
  level,
  position,
  round,
  status,
  positionSize = "big",
}) => {
  const { t } = useTranslation();
  const posClass = positionClasses[position][positionSize];

  const renderAvatar = () => {
    if (!gender) return <div className="w-8 h-8 rounded-full bg-gray-300" />;
    return (
      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center ${
          status === "pending" ? "bg-yellow-100" : "bg-white"
        }`}
      >
        {gender === "1" ? (
          <Mars
            className={`h-5 w-5 ${
              status === "pending" ? "text-yellow-500" : "text-blue-500"
            }`}
          />
        ) : (
          <Venus
            className={`h-5 w-5 ${
              status === "pending" ? "text-yellow-500" : "text-pink-500"
            }`}
          />
        )}
      </div>
    );
  };

  const renderInfo = () =>
    name && level !== undefined ? (
      <p className="flex gap-1 font-semibold">
        <span
          className={`text-xs ${
            status === "pending" ? "text-yellow-400" : "text-white"
          }`}
        >
          {name}
        </span>
        <span className="text-xs text-yellow-400">
          ({levelsMapping[level]})
        </span>
      </p>
    ) : (
      <p className="text-xs text-white font-medium">
        {t("post.round", { number: round })} - {position}
      </p>
    );

  return (
    <div
      className={`absolute w-[100px] h-[100px] flex flex-col items-center justify-center gap-1 text-center ${posClass}`}
    >
      {renderAvatar()}
      {renderInfo()}
    </div>
  );
};

export default SlotPlayer;
