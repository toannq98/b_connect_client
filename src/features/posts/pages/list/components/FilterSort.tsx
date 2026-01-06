"use client";

import { DatePicker } from "@/components/DatePicker";
import { LevelRangePicker } from "@/components/LevelRangePicker";
import { TimePicker } from "@/components/TimePicker";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
import { AddressSelectSearch } from "@/components/AddressSelectSearch";

interface FilterProps {
  hasFemale?: boolean;
  isComming?: boolean;
  startTime?: string;
  date?: string;
  rangeLevel?: number[];
  courtId?: number;
}

type SortType = "newest" | "price_asc" | "price_desc" | "nearby";

const FilterSort: React.FC = () => {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();

  // --- Parse param từ URL ---
  const [sortValue, setSortValue] = useState<SortType>(
    (searchParams.get("sort") as SortType) || "newest"
  );

  const [filter, setFilter] = useState<FilterProps>({
    hasFemale: searchParams.get("hasFemale") === "true",
    isComming: searchParams.get("isComming") === "true",
    startTime: searchParams.get("startTime") || undefined,
    date: searchParams.get("date") || undefined,
    rangeLevel: searchParams.get("rangeLevel")
      ? searchParams
          .get("rangeLevel")!
          .split(",")
          .map((n) => Number(n))
      : undefined,
    courtId: searchParams.get("courtId")
      ? Number(searchParams.get("courtId"))
      : undefined,
  });

  // --- Update URL mỗi khi filter/sort thay đổi ---
  useEffect(() => {
    const params = new URLSearchParams(searchParams);

    // Xóa toàn bộ filter cũ để tránh rác
    params.delete("sort");
    params.delete("hasFemale");
    params.delete("isComming");
    params.delete("startTime");
    params.delete("date");
    params.delete("rangeLevel");
    params.delete("courtId");

    // ✅ chỉ set sort nếu KHÁC "newest"
    if (sortValue !== "newest") {
      params.set("sort", sortValue);
    }

    // Các filter
    if (filter.hasFemale) params.set("hasFemale", "true");
    if (filter.isComming) params.set("isComming", "true");
    if (filter.startTime) params.set("startTime", filter.startTime);
    if (filter.date) params.set("date", filter.date);
    if (filter.rangeLevel && filter.rangeLevel.length > 0) {
      params.set("rangeLevel", filter.rangeLevel.join(","));
    }
    if (filter.courtId) params.set("courtId", String(filter.courtId));

    // Nếu không còn param nào thì xóa hết để URL sạch đẹp
    if ([...params.keys()].length === 0) {
      setSearchParams({});
    } else {
      setSearchParams(params);
    }
  }, [filter, sortValue, searchParams, setSearchParams]);

  const handleClearFilter = () => {
    setFilter({});
    setSortValue("newest");
    setSearchParams({}); // ✅ clear toàn bộ, kể cả sort
  };

  const hasActiveFilter = useMemo(() => {
    return (
      Boolean(filter.hasFemale) ||
      Boolean(filter.isComming) ||
      Boolean(filter.startTime) ||
      Boolean(filter.date) ||
      (Array.isArray(filter.rangeLevel) && filter.rangeLevel.length > 0) ||
      Boolean(filter.courtId)
    );
  }, [filter]);

  return (
    <div className="p-0">
      {/* Sort */}
      <h3 className="font-semibold text-gray-700 mb-3">{t("sort.title")}</h3>
      <RadioGroup
        value={sortValue}
        onValueChange={(value) => setSortValue(value as SortType)}
        className="space-y-3 pt-2"
      >
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="newest" id="newest" />
          <Label htmlFor="newest">{t("sort.newest")}</Label>
        </div>
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="price_asc" id="price_asc" />
          <Label htmlFor="price_asc">{t("sort.price_asc")}</Label>
        </div>
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="price_desc" id="price_desc" />
          <Label htmlFor="price_desc">{t("sort.price_desc")}</Label>
        </div>
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="nearby" id="nearby" />
          <Label htmlFor="nearby">{t("sort.nearby")}</Label>
        </div>
      </RadioGroup>

      <div className="h-[1px] block bg-main-border mt-[30px] mb-[20px]" />

      {/* Filter header + Clear */}
      <div className="flex items-center justify-between mb-3 min-h-[32px]">
        <h3 className="font-semibold text-gray-700">{t("filter.title")}</h3>
        {hasActiveFilter && (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClearFilter}
            className="flex items-center gap-1 text-gray-600 hover:text-red-600 hover:bg-transparent"
          >
            <X size={14} className="mt-[3px]" />
            {t("filter.clear")}
          </Button>
        )}
      </div>

      {/* Tên sân */}
      <h4 className="mt-[16px] mb-[8px] text-[14px] font-medium">
        {t("filter.court")}
      </h4>
      <AddressSelectSearch
        hasAddCourt={false}
        placeholder={t("post.select_court_label")}
        value={filter.courtId}
        onChange={(val) =>
          setFilter((prev) => ({ ...prev, courtId: val || undefined }))
        }
        isFilter
      />

      {/* Trình độ */}
      <h4 className="mt-[16px] mb-[8px] text-[14px] font-medium">
        {t("filter.level")}
      </h4>
      <LevelRangePicker
        placeholder={t("post.select_level")}
        isFilter
        value={filter.rangeLevel}
        onChange={(val) => setFilter((prev) => ({ ...prev, rangeLevel: val }))}
      />

      {/* Giờ & Ngày */}
      <div className="flex flex-col lg:flex-row gap-[8px] mb-[16px]">
        <div>
          <h4 className="mt-[16px] mb-[8px] text-[14px] font-medium">
            {t("filter.start_time")}
          </h4>
          <TimePicker
            placeholder={t("post.select_time")}
            isFilter
            value={filter.startTime}
            onChange={(val) =>
              setFilter((prev) => ({ ...prev, startTime: val }))
            }
          />
        </div>
        <div className="flex-1">
          <h4 className="mt-[16px] mb-[8px] text-[14px] font-medium">
            {t("filter.date")}
          </h4>
          <DatePicker
            isFilter
            placeholder={t("post.select_date_placehoder")}
            value={filter.date}
            onChange={(val) => setFilter((prev) => ({ ...prev, date: val }))} 
          />
        </div>
      </div>

      {/* Tìm sân có nữ */}
      <Label className="mb-[16px] hover:bg-accent/50 flex items-center gap-3 border-field rounded-lg border px-3 h-[40px] has-[[aria-checked=true]]:border-primary has-[[aria-checked=true]]:bg-green-50">
        <Checkbox
          id="toggle-2"
          checked={!!filter.hasFemale}
          onCheckedChange={(checked) =>
            setFilter((prev) => ({ ...prev, hasFemale: Boolean(checked) }))
          }
        />
        <p className="text-sm leading-none">{t("filter.has_female")}</p>
      </Label>

      {/* Sắp diễn ra */}
      <Label className="hover:bg-accent/50 flex items-center gap-3 border-field rounded-lg border px-3 h-[40px] has-[[aria-checked=true]]:border-primary has-[[aria-checked=true]]:bg-green-50">
        <Checkbox
          id="toggle-3"
          checked={!!filter.isComming}
          onCheckedChange={(checked) =>
            setFilter((prev) => ({ ...prev, isComming: Boolean(checked) }))
          }
        />
        <p className="text-sm leading-none">{t("filter.is_comming")}</p>
      </Label>
    </div>
  );
};

export default FilterSort;
