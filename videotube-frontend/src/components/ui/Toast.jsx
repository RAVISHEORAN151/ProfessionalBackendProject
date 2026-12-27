
import { useEffect } from "react";
import {
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  Info,
  X,
} from "lucide-react";

export default function Toast({
  message,
  type = "success",
  onClose,
  duration = 3000,
}) {
  useEffect(() => {
    if (!message || !duration || !onClose) return;

    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [message, duration, onClose]);

  if (!message) return null;

  const styles = {
    success: {
      icon: CheckCircle2,
      color: "text-[#14B8A6]",
      background: "bg-[#14B8A6]/10",
    },
    error: {
      icon: AlertCircle,
      color: "text-[#E5484D]",
      background: "bg-[#E5484D]/10",
    },
    warning: {
      icon: AlertTriangle,
      color: "text-[#F59E0B]",
      background: "bg-[#F59E0B]/10",
    },
    info: {
      icon: Info,
      color: "text-[#A991FF]",
      background: "bg-[#6D4AFF]/10",
    },
  };

  const currentStyle = styles[type] || styles.success;
  const Icon = currentStyle.icon;

  return (
    <div
      role="status"
      aria-live="polite"
      className="
        flex w-full max-w-sm items-center gap-3
        rounded-lg border border-white/10
        bg-[#1B1A27] p-4 shadow-xl
      "
    >
      <div
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${currentStyle.background} ${currentStyle.color}`}
      >
        <Icon size={19} />
      </div>

      <p className="flex-1 text-sm text-gray-200">
        {message}
      </p>

      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close notification"
          className="rounded-md p-1 text-gray-400 hover:bg-[#2A2840] hover:text-white"
        >
          <X size={17} />
        </button>
      )}
    </div>
  );
}
