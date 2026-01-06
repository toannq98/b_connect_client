"use client";
import { UserCheck, X } from "lucide-react";
import * as React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";

interface LevelSinglePickerProps {
  isFilter?: boolean;
  isError?: boolean;
  value?: number; // chỉ 1 rank
  onChange: (value?: number) => void;
  placeholder?: string;
}

export const LevelSinglePicker: React.FC<LevelSinglePickerProps> = ({
  value,
  onChange,
  placeholder,
  isError,
  isFilter = false,
}) => {
  const { t } = useTranslation();

  const levels = [
    t("post.level_newbie"),
    t("post.level_weak"),
    t("post.level_weak_plus"),
    t("post.level_avg_weak_minus"),
    t("post.level_avg_weak"),
    t("post.level_avg_weak_plus"),
    t("post.level_avg_minus"),
    t("post.level_avg"),
    t("post.level_avg_plus"),
    t("post.level_good_minus"),
    t("post.level_good"),
    t("post.level_good_plus"),
    t("post.level_semi_pro"),
    t("post.level_pro"),
  ];

  const handleClear = () => {
    onChange(undefined);
  };

  return (
    <div className="relative w-full">
      <Select
        value={value !== undefined ? value.toString() : ""}
        onValueChange={(val) => onChange(val ? parseInt(val) : undefined)}
      >
        <SelectTrigger
          className={cn(
            "w-full justify-between bg-transparent border-field h-[40px]", // ✅ fix height
            isFilter && value !== undefined && "border-primary bg-green-50",
            isError && "border-red-500"
          )}
        >
          <div className="flex gap-2 items-center">
            <UserCheck className="w-4 h-4 text-gray-500" />
            <SelectValue
              placeholder={placeholder || t("post.select_level")}
              className="truncate text-[14px] font-normal"
            />
          </div>
        </SelectTrigger>
        <SelectContent className="max-h-[200px] border-border-filed">
          {levels.map((lvl, idx) => (
            <SelectItem key={idx} value={idx.toString()}>
              {lvl}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Nút Clear */}
      {value !== undefined && (
        <button
          type="button"
          onClick={handleClear}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded bg-muted hover:bg-gray-300"
        >
          <X size={16} className="text-muted-foreground" />
        </button>
      )}
    </div>
  );
};
