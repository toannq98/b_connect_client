"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

// Input gốc từ shadcn/ui
import { Input as ShadcnInput } from "@/components/ui/input";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  onlyNumber?: boolean;
  suffix?: React.ReactNode;
}

/**
 * Input component kế thừa toàn bộ thuộc tính HTML input,
 * đồng thời giữ nguyên style & variant từ shadcn/ui.
 * - Nếu onlyNumber = true: chỉ cho nhập số (0-9).
 * - suffix: hiển thị node (icon/text) ở bên phải input.
 */
const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    { className, onlyNumber = false, suffix, onKeyDown, onInput, ...props },
    ref
  ) => {
    // handler chặn ký tự không phải số
    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (onlyNumber) {
        const invalidChars = ["e", "E", "+", "-", ".", ","];
        if (invalidChars.includes(e.key)) {
          e.preventDefault();
        }
      }
      onKeyDown?.(e);
    };

    const handleInput = (e: React.FormEvent<HTMLInputElement>) => {
      if (onlyNumber) {
        e.currentTarget.value = e.currentTarget.value.replace(/\D+/g, "");
      }
      onInput?.(e);
    };

    return (
      <div className="relative w-full">
        <ShadcnInput
          ref={ref}
          type="text"
          inputMode={onlyNumber ? "numeric" : undefined}
          pattern={onlyNumber ? "[0-9]*" : undefined}
          className={cn(
            `w-full focus-visible:ring-0 focus-visible:ring-offset-0 focus:outline-none`,
            suffix && "pr-10",
            className
          )}
          onKeyDown={handleKeyDown}
          onInput={handleInput}
          {...props}
        />
        {suffix && (
          <span className="absolute inset-y-0 right-3 flex items-center text-gray-500">
            {suffix}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
