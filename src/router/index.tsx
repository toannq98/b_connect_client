import App from "@/App";
import MenuMobile from "@/components/layout/components/MenuMobile";
import TwoColumnRightLayout from "@/components/layout/TwoColumnRightLayout";
import ChatDetailInfo from "@/features/chat/pages/detail/DetailInfor";
import FriendRequests from "@/features/friends/pages/main";
import Notifications from "@/features/notifications/page/main";
import TopPlayersRanking from "@/features/player-ranking/page/main";
import PostCreatePage from "@/features/posts/pages/create";
import PostDetailPage from "@/features/posts/pages/detail";
import PostEditPage from "@/features/posts/pages/edit";
import EditProfilePage from "@/features/profile/page/edit";
import Profile from "@/features/profile/page/main";
import SearchPage from "@/features/search/page/main";
import RecruiterDetail from "@/features/trusted-recruiters/page/detail";
import TrustedRecruiters from "@/features/trusted-recruiters/page/main";
import About from "@/pages/About";
import Homepage from "@/pages/Homepage";
import StartPage from "@/pages/StartPage";
import { createBrowserRouter } from "react-router";
import ChatDetailPage from "../features/chat/pages/detail";
import MessagesPage from "../features/chat/pages/main";
import GoogleCallbackPage from "@/features/auth/pages/GoogleCallbackPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        element: <TwoColumnRightLayout />,
        children: [
          {
            index: true,
            element: <Homepage />,
          },
          {
            path: "post",
            element: <Homepage />,
          },
          {
            path: "post/:postId",
            element: <PostDetailPage />,
          },
          {
            path: "post/edit/:postId",
            element: <PostEditPage />,
          },
          {
            path: "post/create",
            element: <PostCreatePage />,
          },
          {
            path: ":userName",
            element: <Profile />,
          },
          {
            path: "edit-profile",
            element: <EditProfilePage />,
          },
          {
            path: "notifications",
            element: <Notifications />,
          },
          {
            path: "player-ranking",
            element: <TopPlayersRanking />,
          },
          {
            path: "trusted-recruiters",
            element: <TrustedRecruiters />,
          },
          {
            path: "trusted-recruiters/:userId",
            element: <RecruiterDetail />,
          },
          {
            path: "about",
            element: <About />,
          },
          {
            path: "menu-mobile",
            element: <MenuMobile />,
          },
          {
            path: "chats",
            element: <MessagesPage />,
          },
          {
            path: "chats/:chatId",
            element: <ChatDetailPage />,
          },
          {
            path: "chats/:chatId/info",
            element: <ChatDetailInfo />,
          },
          {
            path: "search",
            element: <SearchPage />,
          },
          {
            path: "friends",
            element: <FriendRequests />,
          },
        ],
      },
    ],
  },
  {
    path: "/start",
    element: <StartPage />,
  },
  {
    path: "auth/login-callback",
    element: <GoogleCallbackPage />,
  },
]);
