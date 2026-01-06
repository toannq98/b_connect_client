import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const current = (i18n.language || "en").split("-")[0] as "en" | "vi";

  // Ngôn ngữ tiếp theo (ngược lại với current)
  const nextLang = current === "en" ? "vi" : "en";
  const flag =
    nextLang === "en"
      ? "https://purecatamphetamine.github.io/country-flag-icons/3x2/US.svg"
      : "https://purecatamphetamine.github.io/country-flag-icons/3x2/VN.svg";
  const label = nextLang.toUpperCase();

  const handleToggle = () => {
    void i18n.changeLanguage(nextLang);
  };

  return (
    <Button
      onClick={handleToggle}
      size="sm"
      className="flex items-center gap-2 px-4 py-2 rounded-full border border-slate-300 
                 bg-white text-slate-700 font-semibold shadow-sm 
                 hover:bg-slate-50 hover:border-slate-400 
                 active:scale-95 transition-all"
    >
      <img
        className="w-[22px] h-[14px] rounded-sm shadow-sm"
        src={flag}
        alt={label}
      />
      <span>{label}</span>
    </Button>
  );
}
