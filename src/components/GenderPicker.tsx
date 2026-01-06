"use client";

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Mars, Venus } from "lucide-react";
import * as React from "react";
import { useTranslation } from "react-i18next";

interface GenderPickerProps {
  value?: "0" | "1";
  onChange?: (value: "0" | "1") => void;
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

const GenderPicker: React.FC<GenderPickerProps> = ({
  value,
  onChange,
  size = "lg",
}) => {
  const { t } = useTranslation();
  const { radio, icon, label, gap, groupGap } = sizeMap[size];

  return (
    <RadioGroup
      value={value}
      // defaultValue={value}
      // defaultChecked={value === "1" ? true : false}
      onValueChange={onChange}
      className={`flex items-center ${groupGap}`}
    >
      {/* Nam */}
      <div className={`flex items-center ${gap}`}>
        <RadioGroupItem id="male" value="1" className={radio} />
        <Mars className={`${icon} text-blue-500`} />
        {/* <Label htmlFor="male" className={`cursor-pointer ${label}`}>
          {t("post.male")}
        </Label> */}
      </div>

      {/* Nữ */}
      <div className={`flex items-center ${gap}`}>
        <RadioGroupItem id="female" value="0" className={radio} />
        <Venus className={`${icon} text-pink-500`} />
        {/* <Label htmlFor="female" className={`cursor-pointer ${label}`}>
          {t("post.female")}
        </Label> */}
      </div>
    </RadioGroup>
  );
};

export default GenderPicker;
