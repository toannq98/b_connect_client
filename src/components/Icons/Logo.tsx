import * as React from "react";
import { useNavigate } from "react-router";

interface LogoZSProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
}

export default function LogoZS({ size = 50, ...props }: LogoZSProps) {
  const navigate = useNavigate();
  return (
    <div className="cursor-pointer" onClick={() => navigate("/")}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 236 236"
        width={size}
        height={size}
        {...props}
      >
        {/* Nền xanh bo góc */}
        <rect
          x="18"
          y="18"
          width="200"
          height="200"
          rx="36"
          ry="36"
          fill="#248353"
        />
        {/* Chữ ZS trắng, đậm, cân giữa tuyệt đối */}
        <text
          x="50%"
          y="58%"
          textAnchor="middle"
          dominantBaseline="middle"
          fontFamily="Arial Black, Helvetica, sans-serif"
          fontWeight="900"
          fontSize="130"
          fill="white"
          letterSpacing="4"
        >
          ZS
        </text>
      </svg>
    </div>
  );
}
