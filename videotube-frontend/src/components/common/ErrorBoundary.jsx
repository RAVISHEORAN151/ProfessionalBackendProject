
import { ErrorBoundary as ReactErrorBoundary } from "react-error-boundary";
import { AlertTriangle, RefreshCw } from "lucide-react";
import Button from "../ui/Button";

function ErrorFallback({ resetErrorBoundary }) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 bg-[#0F0E17] px-6 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#E5484D]/10 text-[#E5484D]">
        <AlertTriangle size={30} />
      </div>

      <h2 className="text-xl font-semibold text-white">
        Something went wrong
      </h2>

      <p className="max-w-md text-sm leading-6 text-gray-400">
        An unexpected error occurred. Please try again.
      </p>

      <Button variant="primary" onClick={resetErrorBoundary}>
        <RefreshCw size={16} />
        Try Again
      </Button>
    </div>
  );
}

export default function ErrorBoundary({ children }) {
  return (
    <ReactErrorBoundary
      FallbackComponent={ErrorFallback}
      onError={(error, errorInfo) => {
        console.error("VideoTube Error:", error, errorInfo);
      }}
    >
      {children}
    </ReactErrorBoundary>
  );
}
