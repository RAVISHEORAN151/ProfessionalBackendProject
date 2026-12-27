import { useState } from "react";
import { Link } from "react-router-dom";
import { Trash2 } from "lucide-react";

import {
  Avatar, Badge, Button, Card, ConfirmDialog,
  EmptyState, ErrorState, Input, Select, Toast,
} from "../ui";
import VideoSkeleton from "../ui/Skeleton";

const date = (video) => new Date(video.listedAt || video.createdAt);

const sorters = {
  newest: (a, b) => date(b) - date(a),
  oldest: (a, b) => date(a) - date(b),
  name: (a, b) => a.title.localeCompare(b.title),
  channel: (a, b) => (a.owner?.fullName || "").localeCompare(b.owner?.fullName || ""),
};

const sortOptions = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "name", label: "Name" },
  { value: "channel", label: "Channel" },
];

export default function VideoList({
  title, videos, isLoading, loadError, onRetry,
  error, onCloseError, removeLabel, onRemove, onRemoveAll,
}) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("newest");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  const text = query.trim().toLowerCase();
  const shown = videos
    .filter((v) => `${v.title} ${v.owner?.fullName || ""}`.toLowerCase().includes(text))
    .sort(sorters[sort]);

  const run = async (action) => {
    setBusy(true);
    try {
      await action();
    } finally {
      setBusy(false);
      setConfirmOpen(false);
    }
  };

  return (
    <section className="mx-auto w-full max-w-5xl px-3 py-6 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-white">{title}</h1>
        {videos.length > 0 && (
          <Button variant="danger" onClick={() => setConfirmOpen(true)} disabled={busy}>
            <Trash2 size={16} /> Remove all
          </Button>
        )}
      </div>

      <div className="my-5 flex flex-col gap-3 sm:flex-row">
        <Input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by title or channel"
          aria-label="Search this list"
        />
        <div className="w-full shrink-0 sm:w-52">
          <Select
            aria-label="Sort by"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            options={sortOptions}
          />
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => <VideoSkeleton key={i} />)}
        </div>
      ) : loadError ? (
        <ErrorState message={loadError} onRetry={onRetry} />
      ) : shown.length === 0 ? (
        <EmptyState
          title={text ? "No matching videos" : "No videos yet"}
          description={text ? "Try a different search." : "Videos will appear here."}
        />
      ) : (
        <ul className="flex flex-col gap-3">
          {shown.map((video) => (
            <li key={video._id}>
              <Card
                padding="sm"
                className="relative flex items-start gap-2 !rounded-2xl transition-colors hover:!border-[#6D4AFF]/40"
              >
                <Link to={`/watch/${video._id}`} className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row">
                  <img
                    src={video.thumbnail}
                    alt=""
                    loading="lazy"
                    className="aspect-video w-full shrink-0 self-start rounded-xl bg-[#2A2840] object-cover sm:w-56"
                  />
                  <div className="flex min-w-0 gap-3">
                    <Avatar src={video.owner?.avatar} name={video.owner?.fullName || "Creator"} size="sm" />
                    <div className="min-w-0">
                      <h2 className="line-clamp-2 font-semibold text-white">{video.title}</h2>
                      <p className="mt-1 truncate text-sm text-gray-400">
                        {video.owner?.fullName || video.owner?.username}
                      </p>
                      <p className="my-1 text-xs text-gray-500">
                        {Number(video.views ?? 0).toLocaleString("en-IN")} views
                      </p>
                      <Badge variant="primary" size="sm">{video.genre || "Other"}</Badge>
                    </div>
                  </div>
                </Link>

                <Button
                  variant="secondary"
                  disabled={busy}
                  onClick={() => run(() => onRemove(video._id))}
                  aria-label={removeLabel}
                  title={removeLabel}
                  className="absolute right-5 top-5 z-10 !p-2 !text-[#FF6B70] max-sm:!bg-black/70 sm:static sm:shrink-0"
                >
                  <Trash2 size={16} />
                </Button>
              </Card>
            </li>
          ))}
        </ul>
      )}

      <ConfirmDialog
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => run(onRemoveAll)}
        isLoading={busy}
        title="Remove all videos?"
        message="This clears every video in this list."
        confirmText="Remove all"
      />

      <div className="fixed inset-x-4 bottom-20 z-50 flex justify-center">
        <Toast message={error} type="error" onClose={onCloseError} />
      </div>
    </section>
  );
}