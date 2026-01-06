import dayjs from "@/lib/dayjs";

/**
 * Format thời gian kiểu Facebook
 * @param date ISO string (vd: "2025-09-22T01:15:00")
 * @param locale "vi" | "en"
 */

// disable create, edit post
export const today = new Date();
export const maxDate = new Date();
maxDate.setDate(today.getDate() + 7);

export const formatFromNow = (date: string, locale: "vi" | "en" = "vi") => {
  return dayjs(date).locale(locale).fromNow();
};
