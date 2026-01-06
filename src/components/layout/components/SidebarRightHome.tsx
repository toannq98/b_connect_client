// import MapWithStadiums from "@/components/MapWithStadiums";
import FilterSort from "@/features/posts/pages/list/components/FilterSort";
import SearchBar from "@/features/search/components/SearchBar";
import Footer from "./Footer";

const SidebarRightHome: React.FC = () => {
  // const handleSelect = (lat: number, lng: number, name: string) => {
  //   console.log("Chọn sân cầu:", name, lat, lng);
  //   // Gửi lên server để sort sân gần nhất
  // };
  return (
    <aside className="sticky top-0">
      <div className="h-[53px] w-full max-w-[350px] fixed top-0 flex items-center bg-white z-10">
        <SearchBar />
      </div>
      <div className="flex flex-col mt-[53px] h-[calc(100dvh-53px)] pt-4">
        <FilterSort />
        <Footer />
      </div>
    </aside>
  );
};
export default SidebarRightHome;
