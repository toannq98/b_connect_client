import SearchBar from "@/features/search/components/SearchBar";
import Footer from "@components/layout/components/Footer";

const SidebarRight: React.FC = () => {
  return (
    <aside className="sticky top-0">
      <div className="h-[53px] w-full max-w-[350px] fixed top-0 flex items-center bg-white z-10">
        <SearchBar />
      </div>
      {/* Nội dung chính */}
      <div className="flex h-[calc(100dvh-53px)] flex-col mt-[53px]">
        <div className="flex-1 px-5 py-6 space-y-5 text-gray-700 rounded-md">
          <h3 className="font-semibold text-[18px] text-gray-900 mb-2">
            Quy định tham gia giao lưu
          </h3>

          <ul className="space-y-3 text-[15px] leading-relaxed list-disc list-inside text-gray-600">
            <li>
              Chỉ có thể đăng bài cùng{" "}
              <span className="font-medium">1 sân</span> với cùng khung giờ{" "}
              <span className="font-medium">1 lần/ngày</span> để tránh spam bảng
              tin. <br />
              <span className="text-gray-500 text-sm">
                (Ví dụ: Sân cầu A khung giờ 19h30 - 21h30 chỉ có thể đăng 1
                lần/ngày)
              </span>
            </li>
            <li>
              Người tuyển chỉ có thể{" "}
              <span className="font-medium">xoá bài tuyển</span> trước thời gian
              bắt đầu 1 giờ.
              <br />
              <span className="text-gray-500 text-sm">
                (Nên tránh xoá bài sát giờ chơi)
              </span>
            </li>
            <li>
              Người chơi chỉ có thể{" "}
              <span className="font-medium">huỷ bỏ lượt chơi</span> trước thời
              gian bắt đầu 1 giờ. <br />
              <span className="text-gray-500 text-sm">
                (Nên huỷ sớm, tránh huỷ bỏ lượt chơi sát giờ bắt đầu)
              </span>
            </li>
            <li>
              Khi người chơi đăng ký tham gia giao lưu sẽ cần{" "}
              <span className="font-medium">host xác nhận</span>. Sau khi host
              xác nhận, người chơi sẽ nhận được thông báo.
            </li>
          </ul>

          <div className="mt-8 border-t border-gray-200 pt-4 text-sm text-gray-400 text-center">
            Hãy tuân thủ quy định để tạo môi trường giao lưu văn minh 💚
          </div>
        </div>
        <Footer />
      </div>
    </aside>
  );
};
export default SidebarRight;
