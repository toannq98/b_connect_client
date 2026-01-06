"use client";

import { useTranslation } from "react-i18next";
import { useFormField } from "@/components/ui/form";

export function TranslatedFormMessage() {
  const { t } = useTranslation();
  const { error } = useFormField();

  if (!error?.message) return null;

  // Thử dịch theo namespace "post"
  return (
    <p className="text-sm font-medium text-destructive">
      {t(`post.${error.message}`)}
    </p>
  );
}
