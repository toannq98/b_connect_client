"use client";

import { Star } from "lucide-react";

interface RatingStarsProps {
  rating: number; // ví dụ: 3.8
  size?: number; // pixel, mặc định 20
  gap?: number; // pixel, mặc định 4px
  strokeWidth?: number;
}

export function RatingStars({
  rating,
  size = 16,
  gap = 2,
  strokeWidth = 2,
}: RatingStarsProps) {
  return (
    <div className="flex items-center" style={{ gap: `${gap}px` }}>
      {[...Array(5)].map((_, i) => {
        const fillPercentage = Math.max(0, Math.min(1, rating - i)); // 0–1

        return (
          <div
            key={i}
            className="relative"
            style={{ width: size, height: size }}
          >
            {/* Sao viền xám nhạt */}
            <Star
              strokeWidth={strokeWidth}
              className="absolute top-0 left-0 text-yellow-300"
              style={{ width: size, height: size }}
            />
            {/* Sao vàng phủ theo tỷ lệ */}
            <div
              className="absolute top-0 left-0 overflow-hidden"
              style={{
                width: `${fillPercentage * 100}%`,
                height: size,
              }}
            >
              <Star
                strokeWidth={1}
                className="text-yellow-400 fill-yellow-400"
                style={{ width: size, height: size }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
