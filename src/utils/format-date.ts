import dayjs from "@/lib/dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import updateLocale from "dayjs/plugin/updateLocale";
import "dayjs/locale/vi";

dayjs.extend(relativeTime);
dayjs.extend(updateLocale);

/**
 * Format thời gian kiểu Facebook
 * @param date ISO string (vd: "2025-09-22T01:15:00")
 * @param locale "vi" | "en"
 */

// disable create, edit post
export const today = new Date();
export const maxDate = new Date();
maxDate.setDate(today.getDate() + 7);

dayjs.updateLocale("vi", {
  relativeTime: {
    future: "%s",
    past: "%s",
    s: "vài giây",
    m: "1 phút",
    mm: "%d phút",
    h: "1 giờ",
    hh: "%d giờ",
    d: "1 ngày",
    dd: "%d ngày",
    M: "1 tháng",
    MM: "%d tháng",
    y: "1 năm",
    yy: "%d năm",
  },
});

export const formatFromNow = (date: string, locale: "vi" | "en" = "vi") => {
  return dayjs(date).locale(locale).fromNow();
};
