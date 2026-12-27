import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Heart, Pencil, Trash2 } from "lucide-react";
import { Avatar, Button, Card } from "../../components/ui";
import { fieldClass } from "../../components/ui/fieldClass";

const MAX_LENGTH = 280;

const iconButton =
  "rounded-lg p-2 text-gray-400 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A991FF]";

const formatDate = (value) =>
  value ? new Date(value).toLocaleDateString("en-IN", { dateStyle: "medium" }) : "";

export default function TweetCard({ tweet, currentUser, onLike, onEdit, onDelete }) {
  const [draft, setDraft] = useState(null);
  const [saving, setSaving] = useState(false);
  const textareaRef = useRef(null);

  const owner = tweet.owner || {};
  const isOwner = Boolean(currentUser?._id) && currentUser._id === owner._id;
  const isEditing = draft !== null;
  const trimmed = draft?.trim() ?? "";
  const canSave = trimmed.length > 0 && trimmed !== tweet.content.trim() && !saving;
  const isEdited =
    tweet.updatedAt && tweet.createdAt && tweet.updatedAt !== tweet.createdAt;

  useEffect(() => {
    if (isEditing && textareaRef.current) {
      const el = textareaRef.current;
      el.focus();
      el.setSelectionRange(el.value.length, el.value.length);
    }
  }, [isEditing]);

  const cancel = () => setDraft(null);

  const save = async () => {
    if (!canSave) return;
    setSaving(true);
    try {
      if (await onEdit(tweet._id, trimmed)) setDraft(null);
    } finally {
      setSaving(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Escape") cancel();
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      save();
    }
  };

  const handleDelete = () => {
    if (window.confirm("Delete this post? This can't be undone.")) onDelete(tweet._id);
  };

  return (
    <Card>
      <div className="flex gap-3">
        <Link to={`/channel/${owner.username}`} className="h-fit" aria-label={`${owner.fullName}'s channel`}>
          <Avatar src={owner.avatar} name={owner.fullName} />
        </Link>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-2">
            <Link
              to={`/channel/${owner.username}`}
              className="max-w-full truncate font-semibold text-white hover:underline"
            >
              {owner.fullName}
            </Link>
            <p className="min-w-0 truncate text-xs text-gray-500">
              @{owner.username} ·{" "}
              <time dateTime={tweet.createdAt}>{formatDate(tweet.createdAt)}</time>
              {isEdited && <span> · edited</span>}
            </p>
          </div>

          {!isEditing ? (
            <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-6 text-gray-200">
              {tweet.content}
            </p>
          ) : (
            <div className="mt-3">
              <textarea
                ref={textareaRef}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={handleKeyDown}
                rows={3}
                maxLength={MAX_LENGTH}
                disabled={saving}
                aria-label="Edit post"
                className={`${fieldClass} resize-none`}
              />
              <div className="mt-2 flex items-center justify-between gap-2">
                <span
                  className={`text-xs ${
                    draft.length >= MAX_LENGTH - 20 ? "text-[#FF4D8D]" : "text-gray-500"
                  }`}
                >
                  {draft.length}/{MAX_LENGTH}
                </span>
                <div className="flex gap-2">
                  <Button variant="secondary" onClick={cancel} disabled={saving}>
                    Cancel
                  </Button>
                  <Button onClick={save} disabled={!canSave} isLoading={saving}>
                    Save
                  </Button>
                </div>
              </div>
            </div>
          )}

          <div className="mt-3 flex items-center justify-between">
            <button
              type="button"
              onClick={() => onLike(tweet._id)}
              aria-label={tweet.isLiked ? "Unlike post" : "Like post"}
              aria-pressed={Boolean(tweet.isLiked)}
              className={`${iconButton} group flex items-center gap-2 text-sm hover:bg-[#FF4D8D]/10 hover:text-[#FF4D8D] ${
                tweet.isLiked ? "!text-[#FF4D8D]" : ""
              }`}
            >
              <Heart
                size={18}
                fill={tweet.isLiked ? "currentColor" : "none"}
                className="transition-transform duration-150 group-active:scale-125"
              />
              {tweet.likesCount ?? 0}
            </button>

            {isOwner && !isEditing && (
              <div className="flex gap-1">
                <button
                  type="button"
                  onClick={() => setDraft(tweet.content)}
                  aria-label="Edit post"
                  className={`${iconButton} hover:bg-white/5 hover:text-white`}
                >
                  <Pencil size={16} />
                </button>
                <button
                  type="button"
                  onClick={handleDelete}
                  aria-label="Delete post"
                  className={`${iconButton} hover:bg-[#E5484D]/10 hover:text-[#E5484D]`}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}