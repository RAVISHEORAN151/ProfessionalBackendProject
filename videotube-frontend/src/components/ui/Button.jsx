const styles = {
  primary: "bg-gradient-to-b from-[#7C5CFF] to-[#6340F5] shadow-lg shadow-[#6D4AFF]/10 hover:brightness-110",
  action: "bg-gradient-to-b from-[#FF619B] to-[#F23F7F] shadow-lg shadow-[#FF4D8D]/10 hover:brightness-110",
  danger: "bg-[#E5484D] hover:bg-[#CC363B]",
  secondary: "border border-white/10 bg-[#2A2840] hover:border-white/20 hover:bg-[#35324D]",
};

export default function Button({
  children, variant = "primary", isLoading = false, block = false,
  className = "", type = "button", ...props
}) {
  return (
    <button
      type={type}
      {...props}
      disabled={isLoading || props.disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A991FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F0E17] disabled:pointer-events-none disabled:opacity-50 ${styles[variant] || styles.primary} ${block ? "w-full" : ""} ${className}`}
    >
      {isLoading ? "Please wait..." : children}
    </button>
  );
}