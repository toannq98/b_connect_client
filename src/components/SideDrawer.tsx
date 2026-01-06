"use client";

import React from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface SideDrawerProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  side?: "left" | "right";
}

export default function SideDrawer({
  open,
  onClose,
  children,
  side = "left",
}: SideDrawerProps) {
  return (
    <>
      {/* Overlay */}
      <div
        className={cn(
          "fixed inset-0 bg-black/40 z-60 transition-opacity duration-300",
          open ? "opacity-100 visible" : "opacity-0 invisible"
        )}
        onClick={onClose}
      />

      {/* Drawer panel */}
      <div
        className={cn(
          "fixed top-0 h-full w-[300px] bg-white shadow-xl z-70 flex flex-col transition-transform duration-300 ease-in-out",
          side === "left"
            ? open
              ? "translate-x-0 left-0"
              : "-translate-x-full left-0"
            : open
            ? "translate-x-0 right-0"
            : "translate-x-full right-0"
        )}
      >
        {/* Nút Close đẹp hơn, nổi bật hơn */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          aria-label="Close drawer"
          className={cn(
            "absolute top-3 right-3 rounded-full p-2 bg-gray-100 hover:bg-gray-200 shadow-sm transition"
          )}
        >
          <X className="h-5 w-5 text-gray-600" />
        </Button>

        {/* Nội dung */}
        <div className="flex-1 overflow-y-auto p-5">{children}</div>
      </div>
    </>
  );
}
