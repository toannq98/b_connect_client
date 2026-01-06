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
import { stadiums } from "@/constants/fakeData";
import { cn } from "@/lib/utils";
import { ChevronsUpDown, X } from "lucide-react";
import * as React from "react";
import { useTranslation } from "react-i18next";

export interface StadiumsType {
  id: number;
  name: string;
  address: string;
  lat: number;
  lng: number;
}

interface AddressSelectSearchProps {
  isFilter?: boolean;
  isError?: boolean;
  value?: number | null;
  placeholder?: string;
  hasAddCourt?: boolean;
  onChange: (value: number | null) => void;
  openAddCourt?: () => void;
}

export const AddressSelectSearch: React.FC<AddressSelectSearchProps> = ({
  value,
  onChange,
  openAddCourt,
  placeholder,
  isError,
  isFilter = false,
  hasAddCourt = true,
}) => {
  const { t } = useTranslation();
  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = React.useState("");
  const [data, setData] = React.useState<StadiumsType[]>(stadiums);

  // 🔑 Memoized Map để lookup nhanh
  const stadiumMap = React.useMemo(() => {
    const map = new Map<number, StadiumsType>();
    data.forEach((s) => map.set(s.id, s));
    return map;
  }, [data]);

  const selected = value ? stadiumMap.get(value) ?? null : null;

  const filtered = React.useMemo(() => {
    if (!search.trim()) return data;
    return data.filter(
      (s) =>
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.address.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, data]);

  const handleSelect = (stadium: StadiumsType) => {
    onChange(stadium.id); // ✅ chỉ set id vào form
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
                {selected?.name || placeholder || "Chọn sân cầu"}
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
          className="min-w-[var(--radix-popover-trigger-width)] w-full p-0 z-70"
        >
          <Command shouldFilter={false}>
            <CommandInput
              placeholder={t("post.search_court_placeholder")}
              value={search}
              onValueChange={setSearch}
            />
            <CommandList>
              {filtered.length > 0 ? (
                <CommandGroup>
                  {filtered.map((stadium) => (
                    <CommandItem
                      key={stadium.id}
                      value={stadium.name}
                      onSelect={() => handleSelect(stadium)}
                      className="flex flex-col items-start cursor-pointer"
                    >
                      <span className="text-sm font-medium">
                        {stadium.name}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {stadium.address}
                      </span>
                    </CommandItem>
                  ))}
                </CommandGroup>
              ) : (
                <CommandEmpty>Not find</CommandEmpty>
              )}
              {hasAddCourt && (
                <CommandItem
                  onSelect={() => {
                    openAddCourt?.();
                    setOpen(false);
                  }}
                  className="text-blue-600 hover:underline cursor-pointer"
                >
                  {t("post.add_new_court")}
                </CommandItem>
              )}
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
};
