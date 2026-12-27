import { useState } from "react";
import { Link } from "react-router-dom";
import { EllipsisVertical, ListVideo, Pencil, Play, Trash2 } from "lucide-react";
import { Card } from "../../components/ui";

const item = "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-white/5";

export default function PlaylistCard({ playlist, onEdit, onDelete }) {
  const [open, setOpen] = useState(false);
  const { _id, name, description } = playlist;
  const videos = playlist.playlistVideos || playlist.videos || [];

  return (
    <Card padding="none" className="group">
      <Link to={`/playlist/${_id}`} className="relative block aspect-video overflow-hidden rounded-t-2xl bg-[#2A2840]">
        {videos[0]?.thumbnail ? (
          <img src={videos[0].thumbnail} alt={name} className="h-full w-full object-cover transition group-hover:scale-105" />
        ) : (
          <ListVideo size={42} className="absolute inset-0 m-auto text-gray-500" />
        )}
        <span className="absolute bottom-2 right-2 flex items-center gap-1.5 rounded-lg bg-black/75 px-2.5 py-1 text-xs text-white">
          <Play size={12} fill="currentColor" /> {videos.length} videos
        </span>
      </Link>

      <div className="flex items-start gap-2 p-4">
        <Link to={`/playlist/${_id}`} className="min-w-0 flex-1">
          <h3 className="truncate font-semibold text-white">{name}</h3>
          <p className="mt-1 line-clamp-2 text-sm text-gray-400">{description || "No description"}</p>
        </Link>

        {(onEdit || onDelete) && (
          <div
            className="relative"
            onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
          >
            <button
              type="button"
              aria-label="Playlist options"
              aria-expanded={open}
              onClick={(e) => { e.currentTarget.focus(); setOpen(!open); }}
              className="rounded-full p-2 text-gray-400 hover:bg-white/5 hover:text-white"
            >
              <EllipsisVertical size={18} />
            </button>

            
{open && (
  <div
    className="absolute bottom-10 right-0 z-30 w-40 rounded-xl border border-white/10 bg-[#242236] p-1 shadow-2xl"
    onMouseDown={(e) => e.preventDefault()}
  >
    {onEdit && (
      <button
        type="button"
        className={`${item} text-gray-200`}
        onClick={() => {
          setOpen(false);
          onEdit(playlist);
        }}
      >
        <Pencil size={15} />
        Edit
      </button>
    )}

    {onDelete && (
      <button
        type="button"
        className={`${item} text-red-400`}
        onClick={() => {
          setOpen(false);
          onDelete(playlist);
        }}
      >
        <Trash2 size={15} />
        Delete
      </button>
    )}
  </div>
)}

          </div>
        )}
      </div>
    </Card>
  );
}