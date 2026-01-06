// ToastComp.tsx
import * as React from "react";
import * as Toast from "@radix-ui/react-toast";
import { useDispatch } from "react-redux";
import { hideToast } from "@/store/global-slice";
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
} from "lucide-react";

interface ToastCompProps {
  open: boolean;
  title?: string;
  description: string;
  status?: "success" | "error" | "warning";
}

const statusConfig = {
  success: {
    icon: <CheckCircle2 className="w-5 h-5 text-green-500" />,
    border: "border-green-500",
  },
  error: {
    icon: <XCircle className="w-5 h-5 text-red-500" />,
    border: "border-red-500",
  },
  warning: {
    icon: <AlertTriangle className="w-5 h-5 text-yellow-500" />,
    border: "border-yellow-500",
  },
};

const ToastComp: React.FC<ToastCompProps> = ({
  open,
  title,
  description,
  status = "success",
}) => {
  const dispatch = useDispatch();
  const { icon, border } = statusConfig[status];

  return (
    <Toast.Provider swipeDirection="right">
      <Toast.Root
        open={open}
        duration={5000}
        onOpenChange={(o) => {
          if (!o) dispatch(hideToast());
        }}
        className={`relative flex items-start gap-3 rounded-xl border-l-4 ${border} bg-white shadow-lg p-4 w-96 max-w-[90vw] 
        data-[state=open]:animate-slideIn 
        data-[state=closed]:animate-hide 
        data-[swipe=end]:animate-swipeOut`}
      >
        <div className="mt-0.5">{icon}</div>
        <div className="flex-1">
          {title && (
            <Toast.Title className="text-sm font-semibold text-gray-900">
              {title}
            </Toast.Title>
          )}
          {description && (
            <Toast.Description className="mt-1 text-sm text-gray-600 leading-snug">
              {description}
            </Toast.Description>
          )}
        </div>
      </Toast.Root>

      <Toast.Viewport className="fixed bottom-0 right-0 flex flex-col p-6 gap-3 w-[420px] max-w-full z-[9999] outline-none" />
    </Toast.Provider>
  );
};

export default ToastComp;

// Tailwind animations (có thể thêm vào globals.css)
// declare module "tailwindcss" {}
