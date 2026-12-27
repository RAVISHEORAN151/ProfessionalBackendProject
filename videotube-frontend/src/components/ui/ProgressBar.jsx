
export default function ProgressBar({
  value = 0,
  max = 100,
  label,
  showValue = false,
  size = "md",
  variant = "brand",
  className = "",
}) {
  // Keep the progress between 0 and 100%.
  const percentage =
    max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0;

  const sizes = {
    sm: "h-1",
    md: "h-2",
    lg: "h-3",
  };

  const variants = {
    brand: "bg-[#6D4AFF]",
    action: "bg-[#FF4D8D]",
    success: "bg-[#14B8A6]",
    danger: "bg-[#E5484D]",
  };

  return (
    <div className={`w-full ${className}`}>
      {(label || showValue) && (
        <div className="mb-2 flex items-center justify-between gap-3">
          {label && (
            <span className="text-sm font-medium text-gray-300">
              {label}
            </span>
          )}

          {showValue && (
            <span className="text-xs font-medium tabular-nums text-gray-400">
              {Math.round(percentage)}%
            </span>
          )}
        </div>
      )}

      <div
        className={`w-full overflow-hidden rounded-full bg-[#2A2840] ${sizes[size] || sizes.md}`}
        role="progressbar"
        aria-label={label || "Progress"}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(percentage)}
      >
        <div
          className={`h-full rounded-full transition-[width] duration-150 ease-out ${
            variants[variant] || variants.brand
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
