const paddings = { none: "", sm: "p-3", md: "p-4 sm:p-5", lg: "p-6 sm:p-8" };
const variants = {
  default: "border border-white/[0.07] bg-[#1B1A27]",
  raised: "border border-white/10 bg-[#242236] shadow-xl shadow-black/30",
};

export default function Card({ children, className = "", padding = "md", variant = "default", ...props }) {
  return (
    <div
      {...props}
      className={`rounded-2xl ${paddings[padding] ?? paddings.md} ${variants[variant] || variants.default} ${className}`}
    >
      {children}
    </div>
  );
}