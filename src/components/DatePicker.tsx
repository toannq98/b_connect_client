"use client";

import * as React from "react";
import { CalendarArrowDown, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

type CalendarProps = React.ComponentProps<typeof Calendar>;

type DatePickerProps = Omit<CalendarProps, "mode" | "selected" | "onSelect"> & {
  isFilter?: boolean;
  isError?: boolean;
  value?: string; // 👈 form lưu string
  placeholder?: string;
  onChange?: (value?: string) => void;
};

export function DatePicker({
  value,
  isFilter = false,
  isError,
  placeholder,
  onChange,
  ...calendarProps
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false);

  const selectedDate = value ? new Date(value) : undefined;

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation(); // tránh mở Popover khi click X
    onChange?.(undefined);
  };

  return (
    <div className="flex flex-col gap-3">
      <Popover open={open} onOpenChange={setOpen}>
        <div className="relative">
          <PopoverTrigger asChild>
            <div className="relative w-full">
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-between pr-8 border-field",
                  !open ? "border-field" : "border-field-focus",
                  isFilter && selectedDate && "border-primary bg-green-50",
                  isError && "border-red-500"
                )}
              >
                <span
                  className={cn(
                    "truncate text-[14px] font-normal",
                    !selectedDate && "text-field-placeholder"
                  )}
                >
                  {selectedDate
                    ? selectedDate.toLocaleDateString()
                    : placeholder}
                </span>

                <CalendarArrowDown />
              </Button>
            </div>
          </PopoverTrigger>
          {selectedDate && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded bg-muted hover:bg-gray-300"
            >
              <X size={16} className="text-muted-foreground" />
            </button>
          )}
        </div>
        <PopoverContent className="w-auto overflow-hidden p-0 z-70" align="start">
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={(date) => {
              onChange?.(date ? date.toLocaleDateString() : "");
              setOpen(false);
            }}
            {...calendarProps}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}
