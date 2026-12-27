import { useId, useState } from "react";

const formatSize = (bytes = 0) =>
  bytes >= 1024 * 1024
    ? `${(bytes / 1024 / 1024).toFixed(1)} MB`
    : `${Math.max(1, Math.round(bytes / 1024))} KB`;

export default function FilePicker({
  label,
  kind = "image",
  file,
  onChange,
  onError,
  icon: Icon,
  hint,
  preview = "",
  wide = false,
  maxSizeMB,
  disabled = false,
}) {
  const inputId = useId();
  const [dragging, setDragging] = useState(false);

  const accept = (selected) => {
    if (!selected) return;
    if (!selected.type.startsWith(`${kind}/`)) {
      onError?.(`Please choose a valid ${kind} file.`);
      return;
    }
    if (maxSizeMB && selected.size > maxSizeMB * 1024 * 1024) {
      onError?.(`${label} must be smaller than ${maxSizeMB} MB.`);
      return;
    }
    onError?.("");
    onChange(selected);
  };

  return (
    <div>
      <span className="mb-1.5 block text-sm font-medium text-gray-300">{label}</span>

      {wide && preview && (
        <img
          src={preview}
          alt={`${label} preview`}
          className="mb-3 aspect-video w-full rounded-xl bg-[#2A2840] object-cover"
        />
      )}

      <label
        htmlFor={inputId}
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          if (!disabled) accept(e.dataTransfer.files?.[0]);
        }}
        className={`flex cursor-pointer items-center gap-3 rounded-xl border border-dashed p-3.5 transition focus-within:ring-2 focus-within:ring-[#A991FF] ${
          dragging
            ? "border-[#6D4AFF] bg-[#6D4AFF]/10"
            : "border-white/20 hover:border-[#6D4AFF] hover:bg-white/[0.02]"
        } ${disabled ? "pointer-events-none opacity-50" : ""}`}
      >
        {!wide && preview ? (
          <img src={preview} alt="" className="h-14 w-24 shrink-0 rounded-lg object-cover" />
        ) : (
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#6D4AFF]/15 text-[#A991FF]">
            {Icon && <Icon size={22} />}
          </span>
        )}

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-white">
            {file ? file.name : `Choose ${kind}`}
          </p>
          <p className="text-xs text-gray-400">
            {file ? formatSize(file.size) : hint || "Click to browse or drop a file here"}
          </p>
        </div>

        <input
          id={inputId}
          type="file"
          accept={`${kind}/*`}
          disabled={disabled}
          className="sr-only"
          onChange={(event) => {
            accept(event.target.files?.[0]);
            event.target.value = "";
          }}
        />
      </label>
    </div>
  );
}