import Card from "@/components/Card";
import { postList, type Post } from "@/features/posts/pages/list";
import PostItem from "@/features/posts/pages/list/components/PostItem";

const MyPosts: React.FC = () => {
  return (
    <>
      {postList.map((post: Post) => {
        return (
          <Card key={post.id}>
            <PostItem post={post} />
          </Card>
        );
      })}
    </>
  );
};
export default MyPosts;
