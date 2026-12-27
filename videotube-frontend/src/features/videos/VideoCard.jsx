import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Check, CircleUserRound, EllipsisVertical, ExternalLink, Link2 } from "lucide-react";

import { Avatar } from "../../components/ui";

const itemClass =
  "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm text-gray-200 transition hover:bg-[#2A2840] focus-visible:bg-[#2A2840] focus-visible:outline-none";

const compact = new Intl.NumberFormat("en-IN", { notation: "compact", maximumFractionDigits: 1 });
const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
const UNITS = [
  ["year", 31536000],
  ["month", 2592000],
  ["week", 604800],
  ["day", 86400],
  ["hour", 3600],
  ["minute", 60],
];

function timeAgo(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const seconds = (date.getTime() - Date.now()) / 1000;
  for (const [unit, size] of UNITS) {
    if (Math.abs(seconds) >= size) return rtf.format(Math.round(seconds / size), unit);
  }
  return "just now";
}

// Convert seconds into H:MM:SS or M:SS
function formatDuration(duration) {
  const total = Math.floor(Number(duration));
  if (!Number.isFinite(total) || total < 0) return "0:00";

  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  const pad = (value) => String(value).padStart(2, "0");

  return hours > 0 ? `${hours}:${pad(minutes)}:${pad(seconds)}` : `${minutes}:${pad(seconds)}`;
}

function VideoMenu({ video, channelPath }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event) => {
      if (!ref.current?.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => {
      setCopied(false);
      setOpen(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/watch/${video._id}`);
      setCopied(true);
    } catch {
      setOpen(false);
    }
  };

  return (
    <div ref={ref} className="relative h-fit shrink-0">
      <button
        type="button"
        aria-label="Video options"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => {
          setCopied(false);
          setOpen((previous) => !previous);
        }}
        className={`rounded-full p-1.5 text-gray-400 transition hover:bg-[#2A2840] hover:text-white focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A991FF] md:group-hover:opacity-100 ${
          open ? "bg-[#2A2840] text-white md:opacity-100" : "md:opacity-0"
        }`}
      >
        <EllipsisVertical size={18} />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-9 z-30 w-48 rounded-xl border border-white/10 bg-[#1B1A27] p-1 shadow-2xl shadow-black/50"
        >
          <button type="button" role="menuitem" onClick={copy} className={itemClass}>
            {copied ? <Check size={16} className="text-green-400" /> : <Link2 size={16} />}
            {copied ? "Link copied" : "Copy link"}
          </button>

          <a
            role="menuitem"
            href={`/watch/${video._id}`}
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
            className={itemClass}
          >
            <ExternalLink size={16} /> Open in new tab
          </a>

          {channelPath && (
            <Link role="menuitem" to={channelPath} className={itemClass}>
              <CircleUserRound size={16} /> Go to channel
            </Link>
          )}
        </div>
      )}
    </div>
  );
}

export default function VideoCard({ video }) {
  const [thumbFailed, setThumbFailed] = useState(false);

  useEffect(() => {
    setThumbFailed(false);
  }, [video?.thumbnail]);

  if (!video) return null;

  const owner = video.owner || {};
  const channelPath = owner.username ? `/channel/${owner.username}` : null;
  const channelName = owner.fullName || owner.username || "Unknown channel";
  const views = Number(video.views) || 0;

  return (
    <article className="group w-full rounded-xl">
      <Link
        to={`/watch/${video._id}`}
        tabIndex={-1}
        aria-hidden="true"
        className="block rounded-xl outline-none"
      >
        <div className="relative aspect-video overflow-hidden rounded-xl bg-[#2A2840] ring-1 ring-white/5 transition group-hover:ring-white/20">
          {video.thumbnail && !thumbFailed && (
            <img
              src={video.thumbnail}
              alt=""
              loading="lazy"
              onError={() => setThumbFailed(true)}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          )}

          {video.duration > 0 && (
            <span className="absolute bottom-2 right-2 rounded-md bg-black/80 px-1.5 py-0.5 text-xs font-medium tabular-nums text-white">
              {formatDuration(video.duration)}
            </span>
          )}
        </div>
      </Link>

      <div className="flex gap-3 pt-3">
        {channelPath ? (
          <Link to={channelPath} className="h-fit shrink-0" aria-label={`${channelName}'s channel`}>
            <Avatar src={owner.avatar} name={channelName} size="md" />
          </Link>
        ) : (
          <Avatar src={owner.avatar} name={channelName} size="md" />
        )}

        <div className="min-w-0 flex-1">
          <Link
            to={`/watch/${video._id}`}
            className="rounded outline-none focus-visible:ring-2 focus-visible:ring-[#A991FF]"
          >
            <h3 className="line-clamp-2 text-sm font-semibold leading-5 text-white transition-colors group-hover:text-[#A991FF]">
              {video.title}
            </h3>
          </Link>

          {channelPath ? (
            <Link to={channelPath} className="mt-1 block truncate text-sm text-gray-400 transition hover:text-white">
              {channelName}
            </Link>
          ) : (
            <p className="mt-1 truncate text-sm text-gray-400">{channelName}</p>
          )}

          <p className="mt-0.5 text-xs text-gray-500">
            {compact.format(views)} {views === 1 ? "view" : "views"}
            {video.createdAt && ` · ${timeAgo(video.createdAt)}`}
          </p>
        </div>

        <VideoMenu video={video} channelPath={channelPath} />
      </div>
    </article>
  );
}