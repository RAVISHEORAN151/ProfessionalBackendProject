import { Film } from "lucide-react";
import Button from "./Button";

export default function EmptyState({
  icon: Icon = Film, title = "Nothing here yet", description = "There is no content to display.",
  actionLabel, onAction, className = "",
}) {
  return (
    <div className={`flex min-h-[280px] w-full flex-col items-center justify-center gap-3 rounded-3xl border border-white/[0.07] bg-gradient-to-b from-[#1F1D30] to-[#14131F] px-6 py-10 text-center ${className}`}>
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#6D4AFF]/15 text-[#A991FF] ring-8 ring-[#6D4AFF]/5">
        <Icon size={28} strokeWidth={1.7} />
      </div>
      <h3 className="mt-2 text-lg font-semibold text-white">{title}</h3>
      <p className="max-w-sm text-sm leading-6 text-gray-400">{description}</p>
      {actionLabel && onAction && (
        <Button onClick={onAction} className="mt-2">{actionLabel}</Button>
      )}
    </div>
  );
}