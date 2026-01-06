import Tabs, { type TabItem } from "@/components/Tabs";
import { useTranslation } from "react-i18next";

interface Props {
  // handleClickCreatePost: () => void;
}

const NavbarTop: React.FC<Props> = ({}) => {
  const { t } = useTranslation();
  // const dispatch = useAppDispatch();
  // const isLogin = useAppSelector((state) => state.auth.isLogin);

  const tabItems: TabItem[] = [
    {
      key: "HN",
      label: t("global.HN"),
    },
    {
      key: "HCM",
      label: t("global.HCM"),
    },
  ];

  return (
    <div className="z-30 border-b-1 border-secondary-border h-[53px] flex items-center cursor-pointer sm:sticky top-[-0.5px] bg-custom-bg-1">
      <Tabs
        className="w-full"
        pt={17}
        pb={13}
        noBorder
        items={tabItems}
        defaultKey="HN"
      />
    </div>
  );
};
export default NavbarTop;
