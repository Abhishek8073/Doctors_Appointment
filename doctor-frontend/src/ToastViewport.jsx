import { useEffect, useState } from 'react';
import toast from './toast';
import { FiAlertCircle, FiCheckCircle, FiInfo, FiX } from './icons';

const toastStyles = {
  success: {
    icon: FiCheckCircle,
    className: 'border-emerald-200 bg-emerald-50 text-emerald-900',
  },
  error: {
    icon: FiAlertCircle,
    className: 'border-rose-200 bg-rose-50 text-rose-900',
  },
  info: {
    icon: FiInfo,
    className: 'border-sky-200 bg-sky-50 text-sky-900',
  },
};

export function ToastViewport() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const handleToast = (event) => {
      const nextToast = event.detail;
      setItems((prev) => [...prev, nextToast]);

      window.setTimeout(() => {
        setItems((prev) => prev.filter((item) => item.id !== nextToast.id));
      }, 3200);
    };

    window.addEventListener(toast.eventName, handleToast);
    return () => window.removeEventListener(toast.eventName, handleToast);
  }, []);

  return (
    <div className="pointer-events-none fixed right-4 top-4 z-[120] flex w-full max-w-sm flex-col gap-3">
      {items.map((item) => {
        const appearance = toastStyles[item.type] || toastStyles.info;
        const IconComponent = appearance.icon;

        return (
          <div
            key={item.id}
            className={`pointer-events-auto flex items-start gap-3 rounded-3xl border px-4 py-4 shadow-[0_24px_70px_-38px_rgba(15,23,42,0.55)] ${appearance.className}`}
          >
            <IconComponent className="mt-0.5 text-lg" />
            <p className="flex-1 text-sm font-medium">{item.message}</p>
            <button
              type="button"
              onClick={() => setItems((prev) => prev.filter((entry) => entry.id !== item.id))}
              className="rounded-full p-1 text-current/60 transition hover:bg-black/5 hover:text-current"
            >
              <FiX />
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default ToastViewport;
