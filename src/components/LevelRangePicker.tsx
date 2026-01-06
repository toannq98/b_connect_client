"use client";
import { UserCheck, X } from "lucide-react";
import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface LevelPickerProps {
  isFilter?: boolean;
  isError?: boolean;
  value?: number[];
  onChange: (value?: number[]) => void;
  placeholder?: string;
  disabled?: boolean;
}

export const LevelRangePicker: React.FC<LevelPickerProps> = ({
  value,
  onChange,
  isError,
  isFilter = false,
  placeholder = "Chọn trình độ",
  disabled = false,
}) => {
  const levels = [
    "Newbie",
    "Y",
    "Y+",
    "TBY-",
    "TBY",
    "TBY+",
    "TB-",
    "TB",
    "TB+",
    "Khá-",
    "Khá",
    "Khá+",
    "BC",
    "CN",
  ];

  const [open, setOpen] = React.useState(false);

  const [draftRange, setDraftRange] = React.useState<number[]>(
    value || [0, levels.length - 1]
  );

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <div className="relative min-w-[240px]">
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            disabled={disabled}
            className={cn(
              "w-full justify-between bg-transparent pr-8 border-field",
              !open ? "border-field" : "border-field-focus",
              isFilter &&
                value &&
                value.length > 0 &&
                "border-primary bg-green-50",
              isError && "border-red-500",
              disabled && "opacity-50 cursor-not-allowed"
            )}
          >
            <span className="flex gap-2 items-center">
              <UserCheck className="w-4 h-4 text-gray-500" />
              <span
                className={cn(
                  "truncate text-[14px] font-normal",
                  (!value || value.length === 0) && "text-field-placeholder"
                )}
              >
                {!value || value.length === 0
                  ? placeholder
                  : value[0] === value[1]
                  ? levels[value[0]]
                  : `${levels[value[0]]} → ${levels[value[1]]}`}
              </span>
            </span>
          </Button>
        </PopoverTrigger>

        {/* Clear button */}
        {value && !disabled && value.length > 0 && (
          <button
            type="button"
            onClick={() => {
              onChange(undefined);
              setOpen(false);
            }}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded bg-muted hover:bg-gray-300"
          >
            <X size={16} className="text-muted-foreground" />
          </button>
        )}
      </div>

      {!disabled && (
        <PopoverContent
          align="start"
          className="p-4 w-[280px] flex flex-col gap-4 z-70"
        >
          {/* From & To đều dạng Select */}
          <div className="grid grid-cols-2 gap-4">
            {["From", "To"].map((label, i) => (
              <div key={label} className="flex flex-col gap-2">
                <span className="text-sm font-medium">{label}</span>
                <Select
                  value={draftRange[i].toString()}
                  onValueChange={(val) => {
                    const newRange = [...draftRange] as [number, number];
                    newRange[i] = parseInt(val, 10);

                    // validation: nếu From > To thì swap
                    if (newRange[0] > newRange[1]) {
                      newRange.sort((a, b) => a - b);
                    }

                    setDraftRange(newRange);
                  }}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder={`Chọn ${label}`} />
                  </SelectTrigger>
                  <SelectContent className="max-h-[200px] z-70">
                    {levels.map((lvl, idx) => (
                      <SelectItem key={idx} value={idx.toString()}>
                        {lvl}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            ))}
          </div>

          {/* Nút OK */}
          <div className="flex justify-end mt-3">
            <Button
              size="sm"
              className="rounded-[4px]"
              onClick={() => {
                onChange(draftRange);
                setOpen(false);
              }}
              variant="outline"
            >
              OK
            </Button>
          </div>
        </PopoverContent>
      )}
    </Popover>
  );
};
