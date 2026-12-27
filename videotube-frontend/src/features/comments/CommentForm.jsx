import { useEffect, useRef, useState } from "react";
import { Send, X } from "lucide-react";

import { Button, Avatar } from "../../components/ui";

const MAX_LENGTH = 1000;

export default function CommentForm({
  onSubmit,
  isSubmitting = false,
  user,
  initialValue = "",
  isEditing = false,
  submitLabel = "Comment",
  onCancel,
  placeholder = "Add a comment...",
  autoFocus = false,
  clearOnSubmit = !isEditing,
}) {
  const [content, setContent] = useState(initialValue);
  const [focused, setFocused] = useState(false);
  const textareaRef = useRef(null);

  useEffect(() => {
    setContent(initialValue);
  }, [initialValue]);

  useEffect(() => {
    const el = textareaRef.current;
    if (autoFocus && el) {
      el.focus();
      el.setSelectionRange(el.value.length, el.value.length);
    }
  }, [autoFocus]);

  // Grow with the content, up to a limit
    useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    const next = Math.min(el.scrollHeight, 200);
    el.style.height = `${next}px`;
    el.style.overflowY = el.scrollHeight > 200 ? "auto" : "hidden";
  }, [content]);

  const trimmed = content.trim();
  const unchanged = isEditing && trimmed === initialValue.trim();
  const canSubmit = Boolean(trimmed) && !unchanged && !isSubmitting;
  const showActions = isEditing || focused || content.length > 0;
  const nearLimit = content.length >= MAX_LENGTH - 100;

  const submit = async () => {
    if (!canSubmit) return;
    try {
      await onSubmit?.(trimmed);
    } catch {
      return; // the parent shows the error and the text stays
    }
    if (clearOnSubmit) {
      setContent("");
      setFocused(false);
      textareaRef.current?.blur();
    }
  };

  const cancel = () => {
    if (onCancel) {
      onCancel();
    } else {
      setContent("");
      setFocused(false);
      textareaRef.current?.blur();
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    submit();
  };

  const handleKeyDown = (event) => {
    if (event.key === "Escape") cancel();
    if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      submit();
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
      className="flex gap-3"
    >
      <Avatar
        src={user?.avatar}
        name={user?.fullName || user?.username || "User"}
        size={isEditing ? "sm" : "md"}
        className="mt-0.5"
      />

      <div className="min-w-0 flex-1">
        <textarea
          ref={textareaRef}
          value={content}
          onChange={(event) => setContent(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          maxLength={MAX_LENGTH}
          rows={1}
          disabled={isSubmitting}
          aria-label={isEditing ? "Edit comment" : "Add a comment"}
          className="
            block w-full resize-none rounded-xl border border-white/10
            bg-[#14131F] px-4 py-2.5 text-sm leading-6 text-white
            placeholder:text-gray-500 outline-none transition duration-150
            hover:border-white/20
            focus:border-[#6D4AFF] focus:ring-4 focus:ring-[#6D4AFF]/15
            disabled:cursor-not-allowed disabled:opacity-50
          "
        />

        {showActions && (
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <span
              className={`text-xs tabular-nums ${nearLimit ? "text-[#FF4D8D]" : "text-transparent"}`}
              aria-live="polite"
            >
              {content.length}/{MAX_LENGTH}
            </span>

            <div className="ml-auto flex items-center gap-2">
              <Button
                type="button"
                variant="secondary"
                onClick={cancel}
                disabled={isSubmitting}
                className="!px-3 !py-2"
              >
                <X size={15} />
                Cancel
              </Button>

              <Button
                type="submit"
                variant="primary"
                isLoading={isSubmitting}
                disabled={!canSubmit}
                className="!px-3 !py-2"
              >
                <Send size={15} />
                {submitLabel}
              </Button>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}