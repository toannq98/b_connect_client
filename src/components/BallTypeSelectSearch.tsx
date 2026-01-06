"use client";

import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { ballTypes } from "@/constants/fakeData";
import { cn } from "@/lib/utils";
import { ChevronsUpDown, X } from "lucide-react";
import * as React from "react";
import { useTranslation } from "react-i18next";

export interface BallType {
  id: number;
  name: string;
}

interface BallTypeSelectSearchProps {
  isFilter?: boolean;
  isError?: boolean;
  value?: number | null;
  placeholder?: string;
  onChange: (value: number | null) => void;
  openAddBallType: () => void;
}

export const BallTypeSelectSearch: React.FC<BallTypeSelectSearchProps> = ({
  value,
  placeholder,
  onChange,
  openAddBallType,
  isError,
  isFilter = false,
}) => {
  const { t } = useTranslation();
  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = React.useState("");
  const [data, setData] = React.useState<BallType[]>(ballTypes);

  // 🔑 Memoized Map để lookup nhanh
  const ballTypeMap = React.useMemo(() => {
    const map = new Map<number, BallType>();
    data.forEach((s) => map.set(s.id, s));
    return map;
  }, [data]);

  const selected = value ? ballTypeMap.get(value) ?? null : null;

  const filtered = React.useMemo(() => {
    if (!search.trim()) return data;
    return data.filter((s) =>
      s.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, data]);

  const handleSelect = (ballType: BallType) => {
    onChange(ballType.id); // ✅ chỉ set id vào form
    setSearch("");
    setOpen(false);
  };

  const clearSelection = () => {
    onChange(null); // ✅ reset value
    setSearch("");
  };

  return (
    <div className="w-full">
      <Popover open={open} onOpenChange={setOpen}>
        <div className="relative w-full">
          {/* Trigger */}
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className={cn(
                "w-full justify-between pr-8 border-field",
                !open ? "border-field" : "border-field-focus",
                isFilter && selected && "border-primary bg-green-50",
                isError && "border-red-500"
              )}
            >
              <span
                className={cn(
                  "truncate text-[14px] font-normal",
                  !selected && "text-field-placeholder"
                )}
              >
                {selected?.name || placeholder || "Chọn loại cầu"}
              </span>
              <ChevronsUpDown size={16} className="opacity-50" />
            </Button>
          </PopoverTrigger>

          {/* Nút clear */}
          {selected && (
            <button
              type="button"
              onClick={clearSelection}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded bg-muted hover:bg-gray-300"
            >
              <X size={16} className="text-muted-foreground" />
            </button>
          )}
        </div>

        <PopoverContent
          align="start"
          className="min-w-[var(--radix-popover-trigger-width)] w-full p-0"
        >
          <Command shouldFilter={false}>
            <CommandInput
              placeholder={t("post.search_ball_type_placeholder")}
              value={search}
              onValueChange={setSearch}
            />
            <CommandList>
              {filtered.length > 0 ? (
                <CommandGroup>
                  {filtered.map((ballType) => (
                    <CommandItem
                      key={ballType.id}
                      value={ballType.name}
                      onSelect={() => handleSelect(ballType)}
                      className="flex flex-col items-start cursor-pointer"
                    >
                      <span className="text-sm font-medium">
                        {ballType.name}
                      </span>
                    </CommandItem>
                  ))}
                </CommandGroup>
              ) : (
                <CommandEmpty>Not find</CommandEmpty>
              )}

              <CommandItem
                onSelect={() => {
                  openAddBallType();
                  setOpen(false);
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                {t("post.add_new_ball_type")}
              </CommandItem>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
};
