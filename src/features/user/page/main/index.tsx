import BackNav from "@/components/BackNav";
import ProfileNotFound from "../not-found/ProfileNotFound";
import { useParams, useSearchParams } from "react-router";
import NotFoundPage from "../../../../pages/PageNotFound";
import ProfileCard from "./components/ProfileCard";
import LoadingSpinner from "@/components/Icons/LoadingSpinner";
import Tabs, { type TabItem } from "@/components/Tabs";
import MyPosts from "./components/MyPosts";
import JoinedPosts from "./components/JoinedPosts";
import ProfileReviews from "./components/ProfileReviews";
import ProfileStatistics from "./components/ProfileStatistics";
import { useProfileQuery } from "../../tanstack/queries/profile.query";
import { useMeQuery } from "../../tanstack/queries/me.query";

const validUserNameRegex = /^[a-zA-Z0-9_]{1,25}$/;

const Profile: React.FC = () => {
  const { username } = useParams<{ username: string }>();
  const [searchParams] = useSearchParams();
  const activeTabKey = searchParams.get("tab");

  /* 1️⃣ Validate username */
  if (!username || !validUserNameRegex.test(username)) {
    return <NotFoundPage />;
  }

  /* 2️⃣ Queries */
  const {
    data: profile,
    isLoading: profileIsLoading,
    isError: profileIsError,
    error: profileError,
  } = useProfileQuery(username);

  const { data: me } = useMeQuery({
    select: (data: { id: number }) => ({ id: data.id }),
  }) as { data: { id: number } };

  /* 3️⃣ Loading */
  if (profileIsLoading) {
    return <LoadingSpinner />;
  }

  /* 4️⃣ Error */
  if (profileIsError) {
    if ((profileError as any)?.response?.status === 404) {
      return <ProfileNotFound />;
    }
    return <NotFoundPage />;
  }

  /* 5️⃣ Không có profile */
  if (!profile) {
    return <ProfileNotFound />;
  }

  /* 6️⃣ Check đây có phải profile của tôi không */
  const isMyProfile = me.id === profile.id;
  console.log("isMyProfile", isMyProfile);
  // console.log("me", me);
  // console.log("profile", profile.id);

  /* 7️⃣ Tabs */
  const tabItems: TabItem[] = [
    { key: "my_posts", label: "Đăng tuyển" },
    { key: "joined_posts", label: "Tham gia" },
    { key: "reviews", label: "Đánh giá" },
    { key: "stats", label: "Thống kê" },
  ];

  return (
    <>
      <BackNav pageName={profile.full_name || "Profile"} sub="0 post" />

      {/* truyền isMyProfile xuống component con */}
      <ProfileCard profile={profile} isMyProfile={isMyProfile} />

      <Tabs items={tabItems} defaultKey="my_posts" clearParams useParam />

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
