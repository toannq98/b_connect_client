import { useSearchParams } from "react-router-dom";

export function useTabParam() {
  const [searchParams, setSearchParams] = useSearchParams();
  const tab = searchParams.get("tab") || ""; // mặc định là chuỗi rỗng nếu không có tab

  // Hàm tiện ích để cập nhật tab
  const setTab = (newTab: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (newTab) {
      newParams.set("tab", newTab);
    } else {
      newParams.delete("tab");
    }
    setSearchParams(newParams);
  };

  return { tab, setTab };
}
