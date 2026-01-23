import LoginModal from "@/features/auth/modal/LoginModal";
import { useLoginGoogle } from "@/features/auth/tanstack";
import { useState } from "react";

type OpenModalState = {
  isOpen: boolean;
  type?: any;
};

const StartPage: React.FC = () => {
  const loginGoogle = useLoginGoogle();
  const [openModal, setOpenModal] = useState<OpenModalState>({ isOpen: false });

  const handleOpenLoginModal = (type: any) => {
    setOpenModal({ isOpen: true, type });
  };

  const handleLoginGoogle = async () => {
    console.log("vao day");
    try {
      loginGoogle();
    } catch (error) {
      console.log("error", error);
    }
  };

  return (
    <>
      <LoginModal
        isOpen={openModal.isOpen}
        onClose={() => setOpenModal({ isOpen: false })}
        handleLoginGoogle={handleLoginGoogle}
      />

      <div className="relative h-screen w-full bg-main-bg bg-cover bg-center flex items-center justify-center px-4">
        {/* Overlay mờ nhẹ để làm nổi card */}
        <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px]" />

        {/* Content */}
        <div className="relative z-10 w-full max-w-[500px] bg-white/95 rounded-3xl shadow-2xl px-8 py-12 flex flex-col items-center text-center">
          {/* Icon hoặc illustration */}
          <div className="relative mb-6">
            {/* Hiệu ứng glow xung quanh */}
            <div className="absolute inset-0 blur-xl bg-gradient-to-r from-green-400 via-emerald-500 to-green-600 rounded-full opacity-60 animate-pulse" />

            {/* Vòng tròn chính */}
            <div className="relative w-20 h-20 bg-gradient-to-br from-white to-green-50 rounded-full flex items-center justify-center shadow-lg border border-green-100 overflow-hidden group transition-transform duration-300 hover:scale-105">
              {/* Vòng xoay ánh sáng */}
              <div className="absolute inset-0 bg-gradient-to-tr from-green-400/30 via-transparent to-green-600/30 animate-spin-slow rounded-full" />

              {/* Icon */}
              <span className="cursor-default relative text-4xl group-hover:scale-110 transition-transform duration-300 drop-shadow-[0_0_8px_rgba(34,197,94,0.6)]">
                🏸
              </span>
            </div>
          </div>
          {/* Logo chữ */}
          <div className="text-4xl md:text-5xl font-extrabold text-green-700 tracking-wide mb-4">
            zsmash
          </div>

          {/* Subtitle */}
          <p className="text-gray-700 md:text-lg text-base leading-relaxed mb-10">
            Giúp bạn kết nối và giao lưu với người chơi cầu lông
            <br className="hidden md:block" />
            một cách dễ dàng và trực quan
          </p>

          {/* Nút hành động */}
          <div className="flex flex-col md:flex-row gap-4 w-full justify-center">
            {/* Nút chính */}
            <button
              onClick={() => handleOpenLoginModal("FIND_MEMBER")}
              className="flex-1 px-6 py-3 rounded-2xl bg-gradient-to-r from-green-600 to-green-500 text-white text-base font-semibold shadow-lg hover:shadow-green-300/30 hover:from-green-700 hover:to-green-600 active:scale-[0.98] transition-all duration-200"
            >
              Tìm giao lưu
            </button>

            {/* Nút phụ */}
            <button
              onClick={() => handleOpenLoginModal("RECRUIT_MEMBER")}
              className="flex-1 px-6 py-3 rounded-2xl border border-gray-300 text-gray-700 text-base font-semibold hover:border-green-500 hover:text-green-600 hover:bg-green-50 active:scale-[0.98] transition-all duration-200"
            >
              Tuyển giao lưu
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default StartPage;
