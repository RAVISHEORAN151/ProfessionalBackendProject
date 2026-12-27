export default function Spinner({
  size = "md",
  label = "Loading",
  showLabel = false,
  className = "",
}) {
  const sizes = {
    sm: "h-4 w-4 border-2",
    md: "h-6 w-6 border-[3px]",
    lg: "h-9 w-9 border-4",
  };

  return (
    <div
      role="status"
      className={`inline-flex flex-col items-center gap-2 ${className}`}
    >
      <div
        aria-hidden="true"
        className={`
          animate-spin rounded-full
          border-[#6D4AFF]/20
          border-t-[#6D4AFF]
          border-r-[#6D4AFF]
          motion-reduce:[animation-duration:2s]
          ${sizes[size] || sizes.md}
        `}
      />
      <span className={showLabel ? "text-sm text-gray-400" : "sr-only"}>
        {label}
      </span>
    </div>
  );
}