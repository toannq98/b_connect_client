import { useNavigate } from "react-router-dom";
import BackIcon from "./Icons/Back";

interface BackNavProps {
  pageName: string;
  sub?: string;
  path?: string;
  rightBtn?: React.ReactNode;
}

const BackNav: React.FC<BackNavProps> = ({ pageName, sub, path, rightBtn }) => {
  const navigate = useNavigate();

  const handleBack = () => {
    if (path) {
      navigate(path);
    } else {
      navigate(-1);
    }
  };

  return (
    <div className="z-30 h-[53px] border-b border-secondary-border flex cursor-pointer sticky top-[-0.5px] bg-custom-bg-1 items-center w-full px-[16px]">
      <div className="flex items-center justify-between w-full">
        <div className="flex gap-4 items-center">
          <div
            onClick={handleBack}
            className="w-[34px] h-[34px] rounded-full hover:bg-custom-color-4 flex justify-center items-center"
          >
            <BackIcon />
          </div>
          <div className="flex flex-col ">
            <span className="text-[18px] font-bold">{pageName}</span>
            {sub && <span className="text-[13px] text-[#536471]">{sub}</span>}
          </div>
        </div>
        <>{rightBtn}</>
      </div>
    </div>
  );
};

export default BackNav;
