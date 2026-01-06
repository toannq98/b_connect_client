import React from "react";
import { useTranslation } from "react-i18next";
import { Clock, PlayCircle, CheckCircle } from "lucide-react";

interface CourtStatusLabelProps {
  status: "upcoming" | "ongoing" | "finished";
}

const CourtStatusLabel: React.FC<CourtStatusLabelProps> = ({ status }) => {
  const { t } = useTranslation();

  //   const config = {
  //     upcoming: {
  //       text: t("post.upcoming", { defaultValue: "Sắp" }),
  //       bg: "bg-[#1976D2]", // xanh dương
  //       icon: <Clock size={14} className="text-white" />,
  //     },
  //     ongoing: {
  //       text: t("post.ongoing", { defaultValue: "Đang" }),
  //       bg: "bg-[#2E7D32]", // xanh lá
  //       icon: <PlayCircle size={14} className="text-white" />,
  //     },
  //     finished: {
  //       text: t("post.finished", { defaultValue: "Xong" }),
  //       bg: "bg-[#D32F2F]", // đỏ
  //       icon: <CheckCircle size={14} className="text-white" />,
  //     },
  //   };

  const config = {
    upcoming: {
      text: t("post.label_soon", { defaultValue: "Sắp" }),
      bg: "bg-[#1976D2]", // xanh dương
      icon: "⏳",
    },
    ongoing: {
      text: t("post.label_now", { defaultValue: "Đang" }),
      bg: "bg-[#2E7D32]", // xanh lá
      icon: "🟢",
    },
    finished: {
      text: t("post.label_end", { defaultValue: "Xong" }),
      bg: "bg-[#D32F2F]", // đỏ
      icon: "✅",
    },
  };

  const { text, bg, icon } = config[status];

  return (
    <div
      className={`pl-[6px] pr-[12px] py-[2px] ${bg} 
      z-[10] shadow-label rounded-l-xl flex items-center gap-1`}
    >
      <span className="text-[13px]">{icon}</span>
      <span className="text-[13px] text-white font-medium">{text}</span>
    </div>
  );
};

export default CourtStatusLabel;
