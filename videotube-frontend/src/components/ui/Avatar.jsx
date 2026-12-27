
import { useEffect, useState } from "react";

export default function Avatar({
  src,
  name = "User",
  size = "md",
  className = "",
}) {
  const [imageError, setImageError] = useState(false);

  // Reset image error when the image URL changes
  useEffect(() => {
    setImageError(false);
  }, [src]);

  // Avatar sizes
  const sizes = {
    sm: "h-8 w-8 text-xs",
    md: "h-10 w-10 text-sm",
    lg: "h-12 w-12 text-base",
    xl: "h-16 w-16 text-xl",
  };

  // Generate initials from the user's name
  const getInitials = (value) => {
    return value
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word[0])
      .join("")
      .toUpperCase();
  }; // hemant Sheoran => HS

  const initials = getInitials(name || "User");

  return (
    <div
      className={`${sizes[size] || sizes.md} flex shrink-0 items-center justify-center
        overflow-hidden rounded-full
        bg-[#2A2840] text-white font-semibold
        ${className}
      `}
      role="img"
      aria-label={`${name}'s avatar`}
    >
      {src && !imageError ? (
        <img
          src={src}
          alt={name}
          className="h-full w-full object-cover"
          onError={() => setImageError(true)}
        />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  );
}
