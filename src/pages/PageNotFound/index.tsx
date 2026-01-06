import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center px-6 pt-20">
      {/* Error Icon */}
      <div className="relative mb-6">
        <div className="text-[100px] select-none">😕</div>
        <div className="absolute inset-0 flex items-center justify-center text-gray-300 text-[110px] blur-sm">
          404
        </div>
      </div>

      {/* Title */}
      <h1 className="text-3xl font-bold text-gray-800 mb-2 text-center">
        Trang không tồn tại
      </h1>

      {/* Subtitle */}
      <p className="text-gray-500 mb-6 text-center max-w-md">
        Có vẻ như bạn đã đi lạc hoặc trang bạn tìm kiếm đã bị xóa.
      </p>

      {/* Buttons */}
      <div className="flex gap-3">
        <Link
          to="/"
          className="px-5 py-2.5 rounded-full bg-black text-white font-medium transition hover:text-white"
        >
          ⬅️ Về trang chủ
        </Link>
        <button
          onClick={() => window.history.back()}
          className="px-5 py-2.5 rounded-full border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition"
        >
          🔙 Quay lại
        </button>
      </div>

      {/* Footer Text */}
      <p className="mt-10 text-xs text-gray-400 text-center">
        © {new Date().getFullYear()} SmashHub — All rights reserved.
      </p>
    </div>
  );
};

export default NotFoundPage;
