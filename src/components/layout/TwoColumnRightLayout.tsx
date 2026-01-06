import { Outlet, useLocation } from "react-router-dom";
import SidebarRight from "./components/SidebarRight";
import SidebarRightHome from "./components/SidebarRightHome";

const TwoColumnRightLayout: React.FC = () => {
  const location = useLocation();
  const isRootPage = location.pathname === "/";

  return (
    <div className="flex justify-center sm:justify-between">
      <div className="grow sm:max-w-[600px] border-l border-r border-secondary-border">
        <Outlet />
      </div>
      <div className="w-[270px] xl:w-[350px] mr-[70px] hidden lg:block">
        {isRootPage ? <SidebarRightHome /> : <SidebarRight />}
      </div>
    </div>
  );
};

export default TwoColumnRightLayout;
