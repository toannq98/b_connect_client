import { useTranslation } from "react-i18next";
import { ArrowLeftRight } from "lucide-react"; // icon đổi lượt

interface TabRoundProps {
  activeRound: 1 | 2;
  setActiveRound: (round: 1 | 2) => void;
}

const TabRound: React.FC<TabRoundProps> = ({ activeRound, setActiveRound }) => {
  const { t } = useTranslation();

  const handleToggle = () => {
    setActiveRound(activeRound === 1 ? 2 : 1);
  };

  return (
    <button
      onClick={handleToggle}
      className="
        absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
        flex items-center gap-1.5 px-3 py-1.5 rounded-full
        bg-white/90 text-primary font-medium text-xs shadow
        hover:bg-white hover:shadow-md transition z-10
      "
    >
      <span>{t("post.round", { number: activeRound })}</span>
      <ArrowLeftRight size={14} className="text-primary" />
    </button>
  );
};

export default TabRound;
