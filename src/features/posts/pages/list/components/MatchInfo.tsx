import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";

const MatchInfo: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [showMore, setShowMore] = useState<boolean>(false);

  return (
    <div className="text-sm space-y-1 mb-2">
      {/* Thời gian + Giá */}
      <div className="md:flex md:items-center md:justify-between">
        <div className="flex items-center gap-2">
          <span>⏰</span>
          <span>19h30 - 21h30 (18/09)</span>
        </div>
        <div className="flex items-center gap-2 mt-1 md:mt-0">
          <span>💰</span>
          <span>Nam 70k | Nữ 60k</span>
        </div>
      </div>

      {/* Địa điểm */}
      <div className="flex items-start gap-2">
        <span>📍</span>
        <span>Sân 392 Bờ Tây, Bắc Từ Liêm</span>
      </div>

      {/* Trình độ */}
      <div className="flex items-center gap-2">
        <span>🎯</span>
        <span>
          {t("post.stat_male")}: Y+ → TBY | {t("post.stat_female")}: TBY- → Y
        </span>
      </div>

      {/* Nội dung mở rộng */}
      {showMore && (
        <>
          <div className="flex items-center gap-2">
            <span>🏟️</span>
            <span>{t("post.court_name_label")}: Sân FB Shop</span>
          </div>
          <div className="flex items-center gap-2">
            <span>🏸</span>
            <span>{t("post.ball_type_label")}: RSL A9</span>
          </div>
          <div className="flex items-center gap-2">
            <span>📞</span>
            <span>{t("post.contact")}: 0987.654.321 (Zalo)</span>
          </div>
        </>
      )}

      {/* Nút xem thêm */}
      {!showMore && (
        <button
          onClick={() => setShowMore(true)}
          className="text-green-600 font-medium hover:underline"
        >
          ... {t("post.view_more")}
        </button>
      )}
      {/* Players */}
      <div className="flex flex-wrap items-center justify-between gap-4 mt-3">
        <span>👨 {t("post.stat_male")}: 2/4</span>
        <span>👩 {t("post.stat_female")}: 3/4</span>
        <span>👥 {t("post.stat_total")}: 5/8</span>
      </div>
    </div>
  );
};

export default MatchInfo;
