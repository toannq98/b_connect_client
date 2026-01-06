import BackNav from "@/components/BackNav";
import Tabs, { type TabItem } from "@/components/Tabs";
import { useTabParam } from "@/hooks/useTabParam";
import FriendRequests from "./components/FriendRequests";
import FriendList from "./components/FriendList";

const tabItems: TabItem[] = [
  {
    key: "request",
    label: "Lời mời",
  },
  {
    key: "friends",
    label: "Bạn bè",
  },
];

export default function Friends() {
  const { tab } = useTabParam();

  return (
    <>
      <BackNav pageName="Bạn bè" />
      <Tabs items={tabItems} useParam defaultKey="request" />

      {!tab && <FriendRequests />}
      {tab === "friends" && <FriendList />}
    </>
  );
}
