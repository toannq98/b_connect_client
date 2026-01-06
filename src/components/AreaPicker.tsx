"use client";

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Venus } from "lucide-react";
import * as React from "react";
import { useTranslation } from "react-i18next";

interface GenderPickerProps {
  value?: string;
  onChange?: (value: string) => void;
  size?: "sm" | "md" | "lg"; // thêm prop size
}

const sizeMap = {
  sm: {
    radio: "h-3 w-3",
    icon: "h-3.5 w-3.5",
    label: "text-xs",
    gap: "gap-1",
    groupGap: "gap-3",
  },
  md: {
    radio: "h-4 w-4",
    icon: "h-4 w-4",
    label: "text-sm",
    gap: "gap-1.5",
    groupGap: "gap-4",
  },
  lg: {
    radio: "h-5 w-5",
    icon: "h-5 w-5",
    label: "text-base",
    gap: "gap-2",
    groupGap: "gap-5",
  },
};

const AreaPicker: React.FC<GenderPickerProps> = ({
  value,
  onChange,
  size = "lg",
}) => {
  const { t } = useTranslation();
  const { radio, gap, groupGap } = sizeMap[size];

  return (
    <RadioGroup
      value={value}
      onValueChange={onChange}
      className={`flex items-center ${groupGap}`}
    >
      {/* Nam */}
      <div className={`flex items-center ${gap}`}>
        <RadioGroupItem id="HN" value="HN" className={radio} />
        {t("global.HN")}
      </div>

      {/* Nữ */}
      <div className={`flex items-center ${gap}`}>
        <RadioGroupItem id="HCM" value="HCM" className={radio} />
        {t("global.HCM")}
      </div>
    </RadioGroup>
  );
};

export default AreaPicker;
