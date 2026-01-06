import React, { type CSSProperties } from "react";
import { X } from "lucide-react";
import CloseIcon from "./Icons/Close";

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children?: React.ReactNode;
  width?: number;
}

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  width = 440,
}) => {
  if (!isOpen) return null;

  const style: CSSProperties = {
    maxWidth: width,
  };

  return (
    <div
      className="z-[1000] fixed inset-0 flex items-center justify-center bg-black/50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-lg w-full relative mx-1"
        onClick={(e) => e.stopPropagation()}
        style={style}
      >
        <CloseIcon
          onClick={onClose}
          className={`w-[24px] h-[24px] absolute top-[18px] right-[16px] cursor-pointer`}
        />

        {/* Tiêu đề (nếu có) */}
        {title && (
          <h2 className="text-center text-lg font-semibold p-4 border-b border-main-border">
            {title}
          </h2>
        )}

        {/* Nội dung */}
        <div className="overflow-y-auto overflow-x-hidden max-h-[800px] px-[24px] pb-[30px] pt-[16px]">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;
