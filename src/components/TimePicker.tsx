"use client";

import * as React from "react";
import { Clock, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

interface TimePickerProps {
  isFilter?: boolean;
  isError?: boolean;
  value?: string; // "HH:mm"
  onChange: (value?: string) => void;
  placeholder?: string;
}

export function TimePicker({
  value,
  onChange,
  placeholder,
  isError,
  isFilter = false,
}: TimePickerProps) {
  const [open, setOpen] = React.useState(false);

  const hours = Array.from({ length: 24 }, (_, i) =>
    i.toString().padStart(2, "0")
  );
  const minutes = Array.from({ length: 60 }, (_, i) =>
    i.toString().padStart(2, "0")
  );

  const [hour, setHour] = React.useState<string>(
    value ? value.split(":")[0] : ""
  );
  const [minute, setMinute] = React.useState<string>(
    value ? value.split(":")[1] : ""
  );

  React.useEffect(() => {
    if (hour && minute) {
      onChange(`${hour}:${minute}`);
    }
  }, [hour, minute]);

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    setHour("");
    setMinute("");
    onChange(undefined);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <div className="relative w-fit">
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className={cn(
              "w-[138px] justify-start gap-2 border-field",
              !open ? "border-field" : "border-field-focus",
              isFilter && value && "border-primary bg-green-50",
              isError && "border-red-500"
            )}
          >
            <Clock className="h-4 w-4 text-gray-500" />

            <span
              className={cn(
                "truncate text-[14px] font-normal",
                !value && "text-field-placeholder"
              )}
            >
              {value || placeholder || "Chọn giờ"}
            </span>
          </Button>
        </PopoverTrigger>
        {/* Nút clear */}
        {value && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded bg-muted hover:bg-gray-300"
          >
            <X size={16} className="text-muted-foreground" />
          </button>
        )}
      </div>
      <PopoverContent
        align="start"
        className="flex space-x-2 p-2 bg-white w-fit z-70"
      >
        {/* Hour select */}
        <div className="h-40 w-14 overflow-y-auto rounded border">
          {hours.map((h) => (
            <div
              key={h}
              className={`cursor-pointer px-2 py-1 rounded text-center ${
                h === hour
                  ? "bg-gray-400 text-primary-foreground"
                  : "hover:bg-accent"
              }`}
              onClick={() => setHour(h)}
            >
              {h}
            </div>
          ))}
        </div>

        {/* Minute select */}
        <div className="h-40 w-14 overflow-y-auto rounded border">
          {minutes.map((m) => (
            <div
              key={m}
              className={`cursor-pointer px-2 py-1 rounded text-center ${
                m === minute
                  ? "bg-gray-400 text-primary-foreground"
                  : "hover:bg-accent"
              }`}
              onClick={() => setMinute(m)}
            >
              {m}
            </div>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}
