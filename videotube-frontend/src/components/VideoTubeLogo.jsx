import { useId } from "react";

export default function VideoTubeLogo({ size = 36, textsize = 22, compact = false }) {
  const gradientId = useId();

  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        className="shrink-0"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#9d63e0" />
            <stop offset="1" stopColor="#3c14ae" />
          </linearGradient>
        </defs>
        <circle cx="24" cy="24" r="24" fill={`url(#${gradientId})`} />
        <circle
          cx="24"
          cy="24"
          r="19"
          fill="none"
          stroke="#fff"
          strokeOpacity="0.2"
          strokeWidth="0.5"
        />
        <path
          d="M19.6 17.6 L31.8 24.2 L19.6 31.4 Z"
          fill="#fff"
          stroke="#fff"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>

      <span
        className={`font-extrabold tracking-tighter text-[#d9ccf0] ${
          compact ? "sr-only min-[420px]:not-sr-only" : ""
        }`}
        style={{
          fontFamily: "Poppins, sans-serif",
          fontSize: `min(${textsize}px, 8vw)`,
        }}
      >
        Video<span className="text-[#7441e0]">Tube</span>
      </span>
    </span>
  );
}