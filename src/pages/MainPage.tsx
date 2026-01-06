import { Outlet, useMatch } from "react-router";
import { Fragment } from "react/jsx-runtime";
import { useAppSelector } from "@/store/hook";
import ToastComp from "@/components/Toast";
import Header from "@/components/layout/components/Header";

const MainPage: React.FC = () => {
  // const dispatch = useAppDispatch();
  // const openLoginModal = useAppSelector((state) => state.auth.openLoginModal);
  const toast = useAppSelector((state) => state.global.toast);

  // Các route tĩnh có thể cần ẩn trong tương lai
  const hiddenBottomNavRoutes: string[] = [
    // "/login",
    // "/register",
    // "/post/create",
    // "/menu-mobile",
    // "/settings",
  ];

  // Các route động cần ẩn
  const matchMessageDetail = useMatch("/chats/:chatId");

  // Xác định khi nào ẩn bottom nav
  const shouldHideBottomNav =
    hiddenBottomNavRoutes.some((path) => location.pathname.startsWith(path)) ||
    !!matchMessageDetail;

  return (
    <Fragment>
      <ToastComp
        open={toast.open}
        title={toast.title}
        description={toast.description}
        status={toast.status}
      />
      <div
        className={`flex ${!shouldHideBottomNav ? "pb-[50px] sm:pb-0" : ""}`}
      >
        <header className="sm:grow sm:flex sm:justify-end ">
          <div className="sm:w-[88px] xl:w-[275px]">
            <Header shouldHideBottomNav={shouldHideBottomNav} />
          </div>
        </header>
        <main className="grow">
          <div className="sm:w-[600px] lg:w-[990px] xl:w-[1050px]">
            <Outlet />
          </div>
        </main>
      </div>
    </Fragment>
  );
};

export default MainPage;
