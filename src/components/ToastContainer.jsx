import { useEffect, useState } from "react";
import {
  HiCheckCircle,
  HiXCircle,
  HiInformationCircle,
  HiXMark,
} from "react-icons/hi2";

function ToastContainer() {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const handleToast = (event) => {
      const toast = event.detail;

      setToasts((current) => [...current, toast]);

      setTimeout(() => {
        setToasts((current) => current.filter((item) => item.id !== toast.id));
      }, 3500);
    };

    window.addEventListener("cineverse:toast", handleToast);

    return () => {
      window.removeEventListener("cineverse:toast", handleToast);
    };
  }, []);

  const removeToast = (id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  };

  const styles = {
    success: {
      icon: <HiCheckCircle size={22} />,
      color: "border-green-500/40 text-green-400",
    },
    error: {
      icon: <HiXCircle size={22} />,
      color: "border-red-500/40 text-red-400",
    },
    info: {
      icon: <HiInformationCircle size={22} />,
      color: "border-[#02A8E0]/40 text-[#35C6F4]",
    },
  };

  return (
    <div className="fixed top-5 right-5 z-[9999] flex w-[calc(100%-40px)] max-w-sm flex-col gap-3">
      {toasts.map((toast) => {
        const style = styles[toast.type] || styles.info;

        return (
          <div
            key={toast.id}
            className={`flex items-center gap-3 rounded-xl border bg-[#0D1525] px-4 py-3 text-white shadow-2xl animate-[toastIn_0.3s_ease-out] ${style.color}`}
          >
            {style.icon}

            <p className="flex-1 text-sm font-medium">{toast.message}</p>

            <button
              onClick={() => removeToast(toast.id)}
              className="text-gray-400 transition hover:text-white"
              aria-label="Close notification"
            >
              <HiXMark size={20} />
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default ToastContainer;
