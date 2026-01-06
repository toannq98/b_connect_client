import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

export interface TabItem {
  key: string | number;
  label: string;
  hidden?: boolean;
}

interface TabsProps {
  items: TabItem[];
  className?: string;
  defaultKey?: string | number;
  pt?: number;
  pb?: number;
  noBorder?: boolean;
  clearParams?: boolean;

  useParam?: boolean; // 🔹 mới: có dùng URL param không
  value?: string | number; // 🔹 controlled state từ parent
  onChange?: (key: string | number) => void; // 🔹 callback khi tab thay đổi
}

const Tabs: React.FC<TabsProps> = ({
  items,
  className,
  defaultKey,
  pt,
  pb,
  noBorder = false,
  clearParams = false,
  useParam = false,
  value,
  onChange,
}) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [internalActive, setInternalActive] = useState<string | number>(
    value || defaultKey || items[0]?.key
  );

  // 🔹 activeKey tính toán dựa trên prop value / param / state nội bộ
  const currentTab = useParam ? searchParams.get("tab") : undefined;
  const activeKey = value ?? currentTab ?? internalActive;

  // 🔹 nếu useParam=true và URL có tab=defaultKey → xóa param
  useEffect(() => {
    if (useParam && currentTab === String(defaultKey)) {
      const newParams = new URLSearchParams(searchParams);
      newParams.delete("tab");
      setSearchParams(newParams);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentTab, defaultKey, useParam]);

  // 🔹 khi thay đổi tab
  const handleChange = (key: string | number) => {
    if (useParam) {
      const newParams = clearParams
        ? new URLSearchParams()
        : new URLSearchParams(searchParams);

      if (String(key) === String(defaultKey)) {
        newParams.delete("tab");
      } else {
        newParams.set("tab", String(key));
      }

      setSearchParams(newParams);
    } else {
      setInternalActive(key);
    }

    if (onChange) onChange(key);
  };

  return (
    <div
      className={`flex ${noBorder ? "" : "border-b border-main-border"} ${
        className ?? ""
      }`}
    >
      {items
        .filter((item) => !item.hidden)
        .map((item) => (
          <div
            key={item.key}
            onClick={() => handleChange(item.key)}
            className={`flex-1 text-center font-medium cursor-pointer hover:bg-custom-color-3 ${
              String(activeKey) === String(item.key)
                ? "font-bold text-primary"
                : "text-gray-500"
            }`}
          >
            <div
              className="h-full w-fit mx-auto py-3 relative"
              style={{ paddingTop: `${pt}px`, paddingBottom: `${pb}px` }}
            >
              <span className="text-[15px]">{item.label}</span>
              {String(activeKey) === String(item.key) && (
                <div className="absolute bottom-0 w-full h-[4px] bg-primary rounded-[4px]" />
              )}
            </div>
          </div>
        ))}
    </div>
  );
};

export default Tabs;
