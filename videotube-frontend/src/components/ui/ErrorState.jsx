
import { AlertCircle, RefreshCw } from "lucide-react";
import Button from "./Button";

export default function ErrorState({
  title = "Something went wrong",
  message = "We couldn't load the content. Please try again.",
  onRetry,
  isLoading = false,
  className = "",
}) {
  return (
    <div
      className={`
        flex min-h-[280px] w-full flex-col
        items-center justify-center gap-3
        rounded-xl border border-white/10
        bg-[#1B1A27] px-6 py-10 text-center
        ${className}
      `}
      role="alert"
    >
      {/* Error Icon */}
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#E5484D]/10 text-[#E5484D]">
        <AlertCircle size={28} />
      </div>

      {/* Error Title */}
      <h3 className="text-base font-semibold text-white">
        {title}
      </h3>

      {/* Error Message */}
      <p className="max-w-sm text-sm leading-6 text-gray-400">
        {message}
      </p>

      {/* Retry Button */}
      {onRetry && (
        <Button
          variant="secondary"
          onClick={onRetry}
          isLoading={isLoading}
          className="mt-2"
        >
          <RefreshCw size={16} />
          Try Again
        </Button>
      )}
    </div>
  );
}
