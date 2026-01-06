// types

import Card from "@/components/Card";
import PostItem from "./components/PostItem";
// import PostDetailModal from "../../modal/PostDetailModal";

export type Position = "A1" | "A2" | "B1" | "B2";
export interface Author {
  id: string;
  firstName: string;
  lastName: string;
  gender: "1" | "0";
}
export interface Player {
  id: string;
  name: string;
  gender: "1" | "0"; // "1" = male, "0" = female
  position: Position;
  round: 1 | 2;
  level: number; // 0 - 13
  status?: "pending" | "confirmed";
}

export interface PostInfo {
  area: string;
  courtName: string;
  courtNumber?: string;
  courtAdress: string;
  mapLink: string;
  phone: string;
  startTime: string;
  endTime: string;
  date: string;
  shuttleType: string;
  levelRange: [number, number]; // ví dụ [0,3], [3,5], [11,13]
  pricePerSlot: string;
  maleCount: string;
  femaleCount: string;
  maxSlot: string;
  availableSlots: string;
}

export interface Post {
  id: string;
  createdAt: string;
  author: Author;
  infor: PostInfo;
  players: Player[];
}

// sample data
// sample data
export const postList: Post[] = [
  {
    id: "1",
    createdAt: "2025-09-18T19:00:00.000Z",
    author: {
      id: "u1",
      firstName: "Nguyen",
      lastName: "Toan",
      gender: "1",
    },
    infor: {
      area: "Hà Nội",
      courtName: "FB shop",
      courtAdress: "918 Kim Giang",
      mapLink: "https://maps.app.goo.gl/2eV9pfFgx8SYDZWN7",
      phone: "0862931101",
      startTime: "19:30",
      endTime: "21:30",
      date: "18/09/2025",
      shuttleType: "TC77",
      levelRange: [0, 3],
      pricePerSlot: "70K",
      maleCount: "4",
      femaleCount: "4",
      maxSlot: "8",
      availableSlots: "4",
    },
    players: [
      {
        id: "p1",
        name: "Toàn",
        gender: "1",
        position: "A1",
        round: 1,
        level: 2,
      },
      {
        id: "p2",
        name: "Thảo",
        gender: "0",
        position: "A2",
        round: 1,
        level: 3,
      },
    ],
  },
  {
    id: "2",
    createdAt: "2025-09-19T18:00:00.000Z",
    author: {
      id: "u2",
      firstName: "Tran",
      lastName: "Nam",
      gender: "1",
    },
    infor: {
      area: "TP.HCM",
      courtName: "Phú Thọ Stadium",
      courtAdress: "219 Lý Thường Kiệt, Quận 11",
      mapLink: "https://maps.app.goo.gl/XbZZ2sBZyvgDJzM58",
      phone: "0905123456",
      startTime: "18:00",
      endTime: "20:00",
      date: "19/09/2025",
      shuttleType: "RSL",
      levelRange: [3, 5],
      pricePerSlot: "80K",
      maleCount: "3",
      femaleCount: "2",
      maxSlot: "8",
      availableSlots: "3",
    },
    players: [
      {
        id: "p1",
        name: "Nam",
        gender: "1",
        position: "A1",
        round: 1,
        level: 4,
      },
      {
        id: "p2",
        name: "Linh",
        gender: "0",
        position: "A2",
        round: 1,
        level: 5,
      },
      {
        id: "p3",
        name: "Hùng",
        gender: "1",
        position: "B1",
        round: 1,
        level: 3,
      },
      {
        id: "p4",
        name: "Trang",
        gender: "0",
        position: "B2",
        round: 1,
        level: 4,
      },
      {
        id: "p5",
        name: "Quang",
        gender: "1",
        position: "A1",
        round: 2,
        level: 5,
      },
    ],
  },
  {
    id: "3",
    createdAt: "2025-09-20T20:00:00.000Z",
    author: {
      id: "u3",
      firstName: "Le",
      lastName: "Minh",
      gender: "1",
    },
    infor: {
      area: "Đà Nẵng",
      courtName: "CLB Sơn Trà",
      courtAdress: "15 Nguyễn Văn Thoại",
      mapLink: "https://maps.app.goo.gl/tkRL1Cn2b3KpEgS16",
      phone: "0987654321",
      startTime: "20:00",
      endTime: "22:00",
      date: "20/09/2025",
      shuttleType: "Yonex Mavis",
      levelRange: [11, 13],
      pricePerSlot: "100K",
      maleCount: "5",
      femaleCount: "3",
      maxSlot: "8",
      availableSlots: "0",
    },
    players: [
      {
        id: "p1",
        name: "Minh",
        gender: "1",
        position: "A1",
        round: 1,
        level: 12,
      },
      {
        id: "p2",
        name: "Lan",
        gender: "0",
        position: "A2",
        round: 1,
        level: 11,
      },
      {
        id: "p3",
        name: "Phúc",
        gender: "1",
        position: "B1",
        round: 1,
        level: 13,
      },
      {
        id: "p4",
        name: "Mai",
        gender: "0",
        position: "B2",
        round: 1,
        level: 12,
      },
      {
        id: "p5",
        name: "Khoa",
        gender: "1",
        position: "A1",
        round: 2,
        level: 13,
      },
      {
        id: "p6",
        name: "Vy",
        gender: "0",
        position: "A2",
        round: 2,
        level: 11,
      },
      {
        id: "p7",
        name: "Tuấn",
        gender: "1",
        position: "B1",
        round: 2,
        level: 12,
      },
      {
        id: "p8",
        name: "Hà",
        gender: "0",
        position: "B2",
        round: 2,
        level: 11,
      },
    ],
  },
];

const PostList: React.FC = () => {
  // const navigate = useNavigate();
  // const [searchParams] = useSearchParams();

  // const handleCloseModal = () => {
  //   searchParams.delete("postId");
  //   searchParams.delete("tab");
  //   navigate(`?${searchParams.toString()}`, { replace: false });
  // };

  return (
    <>
      {postList.map((post: Post) => {
        return (
          <Card key={post.id}>
            <PostItem post={post} />
          </Card>
        );
      })}
      {/* <PostDetailModal
        isOpen={!!searchParams.get("tab")}
        onClose={handleCloseModal}
      /> */}
    </>
  );
};

export default PostList;
