
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { ListVideo, Play, Trash2 } from "lucide-react";

import {
  getPlaylistById,
  removeVideoFromPlaylist,
} from "./playlistsApi";

import {
  Avatar,
  Badge,
  Button,
  Card,
  ConfirmDialog,
  EmptyState,
  ErrorState,
  Spinner,
} from "../../components/ui";

export default function PlaylistDetail() {
  const userId = useSelector((state) => state.auth.user?._id);
  const { playlistId } = useParams();

  const [playlist, setPlaylist] = useState(null);
  const [error, setError] = useState("");
  const [removing, setRemoving] = useState(null);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);

  // Fetch playlist details
  useEffect(() => {
    let active = true;

    const fetchPlaylist = async () => {
      setLoading(true);
      setPlaylist(null);
      setError("");

      try {
        const res = await getPlaylistById(playlistId);

        if (active) {
          setPlaylist(res.data?.data ?? res.data);
        }
      } catch {
        if (active) {
          setError("Unable to load this playlist.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchPlaylist();

    return () => {
      active = false;
    };
  }, [playlistId]);

  // Remove video from playlist
  const remove = async () => {
    if (!removing) return;

    setBusy(true);
    setError("");

    try {
      await removeVideoFromPlaylist(removing._id, playlistId);

      setPlaylist((previous) => ({
        ...previous,
        videos: (previous.videos || []).filter(
          (video) => video._id !== removing._id
        ),
      }));

      setRemoving(null);
    } catch {
      setError("Unable to remove the video. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-24">
        <Spinner size="lg" />
      </div>
    );
  }

  if (error && !playlist) {
    return <ErrorState message={error} />;
  }

  if (!playlist) return null;

  const videos = playlist.videos || [];

  const isOwner =
    Boolean(userId) &&
    String(playlist.owner?._id || playlist.owner) === String(userId);

  return (
    <section className="mx-auto flex w-full max-w-5xl flex-col gap-5 px-3 py-6 sm:px-6">

      {/* Playlist Header */}
      <Card padding="lg">
        <div className="flex items-start gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#2A2840]">
            <ListVideo size={32} className="text-[#A991FF]" />
          </div>

          <div className="min-w-0 flex-1">
            <h1 className="break-words text-2xl font-bold text-white">
              {playlist.name}
            </h1>

            <p className="mt-1 text-sm text-gray-400">
              {videos.length} videos
            </p>

            {playlist.description && (
              <p className="mt-3 text-sm text-gray-300">
                {playlist.description}
              </p>
            )}
          </div>
        </div>

        {videos.length > 0 && (
          <Link
            to={`/watch/${videos[0]._id}`}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#6D4AFF] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#5935E8]"
          >
            <Play size={16} fill="currentColor" />
            Play first video
          </Link>
        )}
      </Card>

      {/* Error Message */}
      {error && (
        <p role="alert" className="text-sm text-red-400">
          {error}
        </p>
      )}

      {/* Empty Playlist */}
      {videos.length === 0 ? (
        <EmptyState
          icon={ListVideo}
          title="This playlist is empty"
          description="Save videos to see them here."
        />
      ) : (
        /* Playlist Videos */
        <div className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold text-white">
            Playlist videos
          </h2>

          {videos.map((video) => (
            <Card
              key={video._id}
              padding="sm"
              className="relative flex items-start gap-2 !rounded-2xl transition-colors hover:!border-[#6D4AFF]/40"
            >
              {/* Video Content */}
              <Link
                to={`/watch/${video._id}`}
                className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row"
              >
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  loading="lazy"
                  className="aspect-video w-full shrink-0 self-start rounded-xl bg-[#2A2840] object-cover sm:w-56"
                />

                <div className="flex min-w-0 gap-3">
                  <Avatar
                    src={video.owner?.avatar}
                    name={video.owner?.fullName || "Creator"}
                    size="sm"
                  />

                  <div className="min-w-0">
                    <h3 className="line-clamp-2 font-semibold text-white">
                      {video.title}
                    </h3>

                    <p className="mt-1 truncate text-sm text-gray-400">
                      {video.owner?.fullName ||
                        video.owner?.username ||
                        "Unknown creator"}
                    </p>

                    <p className="my-1 text-xs text-gray-500">
                      {Number(video.views ?? 0).toLocaleString("en-IN")} views
                    </p>

                    <Badge variant="primary" size="sm">
                      {video.genre || "Other"}
                    </Badge>
                  </div>
                </div>
              </Link>

              {/* Remove Video */}
              {isOwner && (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => setRemoving(video)}
                  aria-label="Remove from playlist"
                  title="Remove from playlist"
                  className="
                    absolute right-5 top-5 z-10
                    rounded-full bg-black/70 p-2
                    text-white shadow-lg
                    transition hover:bg-[#E5484D]
                    disabled:pointer-events-none disabled:opacity-50
                    sm:static sm:shrink-0
                    sm:rounded-xl sm:border sm:border-white/10
                    sm:bg-[#2A2840] sm:text-gray-300
                    sm:shadow-none
                  "
                >
                  <Trash2 size={16} />
                </button>
              )}
            </Card>
          ))}
        </div>
      )}

      {/* Remove Confirmation */}
      <ConfirmDialog
        isOpen={Boolean(removing)}
        onClose={() => !busy && setRemoving(null)}
        onConfirm={remove}
        isLoading={busy}
        title="Remove video?"
        message={`Remove "${removing?.title}" from this playlist?`}
        confirmText="Remove"
      />
    </section>
  );
}
