import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
}

const Card: React.FC<CardProps> = ({ children }) => {
  return (
    <div className="bg-white p-[16px] border-b-1 border-b-secondary-border">
      {children}
    </div>
  );
};
export default Card;
