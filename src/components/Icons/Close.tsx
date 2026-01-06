import React from "react";
import { X } from "lucide-react";

type CloseIconProps = React.HTMLAttributes<HTMLDivElement> & {
  size?: number;
};

const CloseIcon: React.FC<CloseIconProps> = ({
  size = 16,
  className = "",
  ...props
}) => {
  return (
    <div
      className={`w-[22px] h-[22px] bg-gray-300 flex justify-center items-center rounded-[8px] hover:bg-gray-500 ${className}`}
      {...props}
    >
      <X color="#fff" size={size} />
    </div>
  );
};

export default CloseIcon;
