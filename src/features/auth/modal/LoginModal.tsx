import FacebookIcon from "@/components/Icons/Facebook";
import GoogleIcon from "@/components/Icons/Google";
import Modal, { type ModalProps } from "@/components/Modal";
import { useTranslation } from "react-i18next";

interface LoginModalProps extends ModalProps {
  handleLoginGoogle?: () => void;
  handleLoginFacebook?: () => void;
}

export default function LoginModal({
  isOpen,
  onClose,
  handleLoginGoogle,
  handleLoginFacebook,
}: LoginModalProps) {
  const { t } = useTranslation();

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="">
      <div className="flex flex-col items-center text-center px-6 py-8">
        {/* Title & subtitle */}
        <h2 className="text-3xl font-extrabold text-gray-900">
          {t("auth.login")}
        </h2>
        <p className="mt-2 text-gray-500 text-sm max-w-[280px]">
          {`${t("auth.login")} ${t("auth.login_subtitle")} ✨`}
        </p>

        {/* Social buttons */}
        <div className="mt-8 w-full flex flex-col gap-4">
          <button
            className="
              w-full flex items-center justify-center gap-3
              py-3 px-4 rounded-xl font-semibold
              bg-gradient-to-r from-white to-gray-100
              border border-gray-200 shadow
              hover:shadow-lg hover:scale-[1.02]
              transition-all duration-200
            "
            onClick={handleLoginGoogle}
          >
            <GoogleIcon className="w-5 h-5" />
            <span className="text-gray-700">{t("auth.login")} với Google</span>
          </button>

          <button
            className="
              w-full flex items-center justify-center gap-3
              py-3 px-4 rounded-xl font-semibold text-white
              bg-gradient-to-r from-[#1877F2] to-[#145dbf]
              shadow hover:shadow-lg hover:scale-[1.02]
              transition-all duration-200
            "
            onClick={handleLoginFacebook}
          >
            <FacebookIcon className="w-5 h-5" />
            <span>{t("auth.login")} với Facebook</span>
          </button>
        </div>
      </div>
    </Modal>
  );
}
