import type { ReactNode, CSSProperties } from "react";

interface ButtonProps {
  children: ReactNode;
  type?: "solid" | "outlined" | "text" | "link"; // mặc định outlined
  height?: number; // px
  fontSize?: number; // px
  textColor?: string; // hex, rgb...
  disabled?: boolean;
  fullWidth?: boolean;
  onClick?: () => void;
}

const Button: React.FC<ButtonProps> = ({
  children,
  type = "outlined",
  height = 40,
  fontSize = 16,
  textColor,
  disabled = false,
  fullWidth,
  onClick,
}) => {
  const style: CSSProperties = {
    height,
    fontSize,
    color: textColor,
    width: fullWidth ? "100%" : undefined,
  };

  let baseClass =
    "px-[16px] rounded-md transition-colors duration-200" +
    (disabled ? "opacity-50 cursor-not-allowed " : "");

  let typeClass = "";
  switch (type) {
    case "solid":
      typeClass = "bg-main hover:bg-blue-600 text-white";
      break;
    case "outlined":
      typeClass = "border border-main text-main hover:bg-main hover:text-white";
      break;
    case "text":
      typeClass = "bg-transparent hover:bg-gray-100";
      break;
    case "link":
      typeClass =
        "text-link font-normal bg-transparent hover:underline hover:text-main hover:bg-hover-bg";
      break;
  }

  return (
    <button
      style={style}
      className={`${baseClass} ${typeClass}`}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;
