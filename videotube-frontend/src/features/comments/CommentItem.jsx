import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { MoreVertical, Pencil, Trash2 } from "lucide-react";

import { Avatar } from "../../components/ui";
import CommentForm from "./CommentForm";

const MENU_WIDTH = 144;
const MENU_HEIGHT = 92;
const EDGE_GAP = 8;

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
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const seconds = (date.getTime() - Date.now()) / 1000;
  for (const [unit, size] of UNITS) {
    if (Math.abs(seconds) >= size) return rtf.format(Math.round(seconds / size), unit);
  }
  return "just now";
}

const fullDate = (value) =>
  value
    ? new Date(value).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })
    : "";

export default function CommentItem({
  comment,
  currentUser,
  isEditing = false,
  isSubmitting = false,
  onEdit,
  onDelete,
  onCancelEdit,
  onSubmitEdit,
}) {
  const [showMenu, setShowMenu] = useState(false);
  const [menuPosition, setMenuPosition] = useState({ top: 0, left: 0 });
  const buttonRef = useRef(null);
  const menuRef = useRef(null);

  // Place the menu next to the button, kept inside the viewport
  useLayoutEffect(() => {
    if (!showMenu || !buttonRef.current) return;

    const rect = buttonRef.current.getBoundingClientRect();
    const maxLeft = window.innerWidth - MENU_WIDTH - EDGE_GAP;
    const left = Math.max(EDGE_GAP, Math.min(rect.right - MENU_WIDTH, maxLeft));

    const fitsBelow = rect.bottom + 4 + MENU_HEIGHT <= window.innerHeight - EDGE_GAP;
    const top = fitsBelow ? rect.bottom + 4 : Math.max(EDGE_GAP, rect.top - 4 - MENU_HEIGHT);

    setMenuPosition({ top, left });
  }, [showMenu]);

  useEffect(() => {
    if (!showMenu) return;

    const close = () => setShowMenu(false);
    const onPointerDown = (event) => {
      if (
        !menuRef.current?.contains(event.target) &&
        !buttonRef.current?.contains(event.target)
      ) {
        close();
      }
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        close();
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", close, true);
    window.addEventListener("resize", close);

    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", close, true);
      window.removeEventListener("resize", close);
    };
  }, [showMenu]);

  if (!comment) return null;

  const owner = comment.owner;
  const displayName = owner?.fullName || owner?.username || "Unknown user";
  const isOwner = Boolean(currentUser?._id && owner?._id && currentUser._id === owner._id);
  const isEdited =
    comment.updatedAt && comment.createdAt && comment.updatedAt !== comment.createdAt;

  if (isEditing) {
    return (
      <article>
        <CommentForm
          user={currentUser}
          isEditing
          autoFocus
          initialValue={comment.content}
          submitLabel="Save"
          placeholder="Edit your comment..."
          isSubmitting={isSubmitting}
          onSubmit={onSubmitEdit}
          onCancel={onCancelEdit}
        />
      </article>
    );
  }

  return (
    <article className="group flex gap-3">
      <Avatar src={owner?.avatar} name={displayName} size="md" className="mt-0.5" />

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="max-w-full truncate text-sm font-semibold text-white">
            {displayName}
          </span>
          {owner?.username && (
            <span className="truncate text-xs text-gray-500">@{owner.username}</span>
          )}
          <time
            dateTime={comment.createdAt}
            title={fullDate(comment.createdAt)}
            className="text-xs text-gray-500"
          >
            {timeAgo(comment.createdAt)}
          </time>
          {isEdited && <span className="text-xs text-gray-600">· edited</span>}
        </div>

        <p className="mt-1 whitespace-pre-wrap break-words text-sm leading-6 text-gray-300">
          {comment.content}
        </p>
      </div>

      {isOwner && (
        <div className="shrink-0">
          <button
            ref={buttonRef}
            type="button"
            onClick={() => setShowMenu((previous) => !previous)}
            className={`rounded-full p-2 text-gray-400 transition hover:bg-[#2A2840] hover:text-white focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A991FF] md:group-hover:opacity-100 ${
              showMenu ? "bg-[#2A2840] text-white md:opacity-100" : "md:opacity-0"
            }`}
            aria-label="Comment options"
            aria-haspopup="menu"
            aria-expanded={showMenu}
          >
            <MoreVertical size={18} />
          </button>

          {showMenu &&
            createPortal(
              <div
                ref={menuRef}
                role="menu"
                style={{
                  position: "fixed",
                  top: menuPosition.top,
                  left: menuPosition.left,
                  width: MENU_WIDTH,
                }}
                className="z-50 rounded-xl border border-white/10 bg-[#1B1A27] p-1 shadow-xl shadow-black/40"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setShowMenu(false);
                    onEdit?.(comment);
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-300 transition hover:bg-[#2A2840] hover:text-white"
                >
                  <Pencil size={15} />
                  Edit
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setShowMenu(false);
                    onDelete?.(comment);
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-[#E5484D] transition hover:bg-[#E5484D]/10"
                >
                  <Trash2 size={15} />
                  Delete
                </button>
              </div>,
              document.body
            )}
        </div>
      )}
    </article>
  );
}