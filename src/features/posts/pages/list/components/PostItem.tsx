import { formatFromNow } from "@/utils/format-date";
import { Edit, Star, Trash2, UserPlus, Users } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useSearchParams } from "react-router";
import type { Post } from "..";
import SlotPlayer from "../../../components/SlotPlayer";
import TabRound from "../../../components/TabRound";
import MatchInfo from "./MatchInfo";
import type { MenuItem } from "./PostHeader";
import PostHeader from "./PostHeader";
import CourtStatusLabel from "@/features/posts/components/CourtStatusLabel";

interface PostItemProps {
  post: Post;
}

const PostItem: React.FC<PostItemProps> = ({ post }) => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [activeRound, setActiveRound] = useState<1 | 2>(1);

  const moreMenuItems: MenuItem[] = [
    {
      icon: Edit,
      label: t("post.edit_post"),
      onAction: () => navigate(`/post/edit/${post.id}`),
    },
    {
      icon: Trash2,
      label: t("post.delete_post"),
      onAction: () => console.log("handle delete post"),
    },
  ];

  const goToPostDetail = (postId: string, tab: string) => {
    // searchParams.set("tab", tab);
    // console.log('searchParams.toString()', searchParams.toString());
    if (tab === "pick_slot") {
      navigate(`/post/${postId}`);
      return;
    }
    navigate(`/post/${postId}?tab=${tab}`);
  };

  return (
    <div>
      {/* Header */}
      <PostHeader
        author={{
          firstName: post.author.firstName,
          lastName: post.author?.lastName,
        }}
        createdAt={formatFromNow(post.createdAt, i18n.language as "vi" | "en")}
        menuItems={moreMenuItems}
      />

      {/* Body */}
      <div>
        {/* Info */}
        <MatchInfo />

        {/* Sân */}
        <div className="relative">
          <div className="absolute sm:top-[17px] top-[13px] left-0 pl-[4px] pr-[12px] py-[2px] bg-[#2E7D32] z-10 shadow-label rounded-r-xl">
            <div className="text-[13px] text-white font-medium">
              {t("post.court[number]", { courtNumber: "3" })}
            </div>
          </div>
          <div className="absolute sm:top-[17px] top-[13px] right-0 z-10">
            <CourtStatusLabel status="finished" />
          </div>

          {post.players.length > 4 && (
            <TabRound
              activeRound={activeRound}
              setActiveRound={setActiveRound}
            />
          )}
          <div className="bg-primary p-[5px] sm:p-[10px]">
            <div className="relative w-full h-[200px] border-3 border-white mx-auto overflow-hidden">
              {/* Vạch giữa sân */}
              <div className="absolute top-0 bottom-0 left-1/2 w-[3px] bg-white"></div>

              {post.players
                ?.filter((p) => p.round === activeRound)
                .map((p) => (
                  <SlotPlayer
                    key={p.id}
                    round={p.round}
                    name={p.name}
                    gender={p.gender}
                    level={p.level}
                    position={p.position}
                    positionSize="small"
                  />
                ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer buttons */}
      <div className="flex border-t border-gray-200 text-sm font-medium">
        {/* Nút chính */}
        <button
          onClick={() => goToPostDetail(post.id, "pick_slot")}
          className="flex-1 flex items-center justify-center gap-1.5 py-3 text-primary hover:bg-green-50 font-semibold transition"
          title={t("post.join_now")}
          aria-label={t("post.join_now")}
        >
          <UserPlus strokeWidth={2.5} className="w-5 h-5 text-primary" />
          <span className="hidden sm:inline">{t("post.join_now")}</span>
        </button>

        {/* Nút phụ */}
        <button
          onClick={() => goToPostDetail(post.id, "reviews")}
          className="flex-1 flex items-center justify-center gap-1.5 py-3 text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition"
          title={t("post.reviews")}
          aria-label={t("post.reviews")}
        >
          <Star className="w-5 h-5 text-gray-500" />
          <span className="hidden sm:inline">{t("post.reviews")}</span>
        </button>

        {/* Nút phụ */}
        <button
          onClick={() => goToPostDetail(post.id, "players")}
          className="flex-1 flex items-center justify-center gap-1.5 py-3 text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition"
          title={t("post.players_list")}
          aria-label={t("post.players_list")}
        >
          <Users className="w-5 h-5 text-gray-500" />
          <span className="hidden sm:inline">{t("post.players_list")}</span>
        </button>
      </div>
    </div>
  );
};

export default PostItem;
