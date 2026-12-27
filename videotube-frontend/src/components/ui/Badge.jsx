
export default function Badge({
  children,
  variant = "default",
  size = "md",
  className = "",
}) {
  const variants = {
    default: "bg-[#2A2840] text-gray-300",
    primary: "bg-[#6D4AFF]/15 text-[#A991FF]",
    success: "bg-[#14B8A6]/15 text-[#14B8A6]",
    warning: "bg-[#F59E0B]/15 text-[#F59E0B]",
    danger: "bg-[#E5484D]/15 text-[#E5484D]",
    action: "bg-[#FF4D8D]/15 text-[#FF4D8D]",
  };

  const sizes = {
    sm: "px-2 py-0.5 text-[10px]",
    md: "px-2.5 py-1 text-xs",
    lg: "px-3 py-1.5 text-sm",
  };

  return (
    <span
      className={`
        inline-flex items-center justify-center
        rounded-md font-medium whitespace-nowrap
        ${variants[variant] || variants.default}
        ${sizes[size] || sizes.md}
        ${className}
      `}
    >
      {children}
    </span>
  );
}
