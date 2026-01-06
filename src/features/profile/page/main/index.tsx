import BackNav from "@/components/BackNav";
import ProfileNotFound from "../not-found/ProfileNotFound";
import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router";
import NotFoundPage from "../../../../pages/PageNotFound";
import ProfileCard from "./components/ProfileCard";
import LoadingSpinner from "@/components/Icons/LoadingSpinner";
import Tabs, { type TabItem } from "@/components/Tabs";
import MyPosts from "./components/MyPosts";
import JoinedPosts from "./components/JoinedPosts";
import ProfileReviews from "./components/ProfileReviews";
import ProfileStatistics from "./components/ProfileStatistics";

const validUserNameRegex = /^[a-zA-Z0-9_]+$/;

const Profile: React.FC = () => {
  const { userName } = useParams<{ userName: string }>();
  const [isProfile, setIsProfile] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchParams] = useSearchParams();
  const activeTabKey = searchParams.get("tab");

  if (!userName || userName.length > 25 || !validUserNameRegex.test(userName)) {
    return <NotFoundPage />;
  }

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setIsProfile(userName === "profile");
      setLoading(false);
    }, 600); // mô phỏng gọi API
    return () => clearTimeout(timer);
  }, [userName]);

  if (loading) return <LoadingSpinner />;

  if (!isProfile) return <ProfileNotFound />;

  const tabItems: TabItem[] = [
    { key: "my_posts", label: "Đăng tuyển" }, // Bài bạn đăng
    { key: "joined_posts", label: "Tham gia" }, // Bài bạn đã tham gia
    { key: "reviews", label: "Đánh giá" }, // Đánh giá từ người khác
    { key: "stats", label: "Thống kê" }, // Thống kê giao lưu
  ];

  return (
    <>
      <BackNav pageName="Profile" sub="0 post" />
      <ProfileCard />
      <Tabs
        items={tabItems}
        defaultKey={"my_posts"}
        clearParams
        useParam={true}
      />
      <div className="mt-4">
        {!activeTabKey || activeTabKey === "my_posts" ? (
          <MyPosts />
        ) : activeTabKey === "joined_posts" ? (
          <JoinedPosts />
        ) : activeTabKey === "reviews" ? (
          <ProfileReviews />
        ) : activeTabKey === "stats" ? (
          <ProfileStatistics />
        ) : null}
      </div>
    </>
  );
};

export default Profile;
