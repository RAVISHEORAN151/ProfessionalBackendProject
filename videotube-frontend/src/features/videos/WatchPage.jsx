import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Calendar, Check, Eye, Link2 } from "lucide-react";

import api from "../../services/api";
import { Avatar, Button, Card, Spinner, ErrorState } from "../../components/ui";

import LikeButton from "../likes/LikeButton";
import CommentSection from "../comments/CommentSection";
import AddToPlaylistMenu from "../playlists/AddToPlaylistMenu";

const compact = new Intl.NumberFormat("en-IN", { notation: "compact", maximumFractionDigits: 1 });

export default function WatchPage() {
  const { videoId } = useParams();

  const [video, setVideo] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let ignore = false;

    (async () => {
      try {
        setIsLoading(true);
        setError("");
        setVideo(null);
        setExpanded(false);

        const response = await api.get(`/videos/${videoId}`);
        if (!ignore) setVideo(response.data.data);
      } catch (err) {
        if (!ignore) setError(err.response?.data?.message || "Unable to load this video.");
      } finally {
        if (!ignore) setIsLoading(false);
      }
    })();

    return () => {
      ignore = true;
    };
  }, [videoId, reloadKey]);

  useEffect(() => {
    if (!video?.title) return;
    const previous = document.title;
    document.title = video.title;
    return () => {
      document.title = previous;
    };
  }, [video?.title]);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(timer);
  }, [copied]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (error || !video) {
    return (
      <div className="mx-auto max-w-4xl p-6">
        <ErrorState
          message={error || "This video may not exist."}
          onRetry={() => setReloadKey((key) => key + 1)}
        />
      </div>
    );
  }

  const owner = video.owner || {};
  const ownerName = owner.fullName || owner.username || "Unknown channel";
  const description = video.description || "";
  const isLong = description.length > 200 || description.split("\n").length > 3;

  const formattedDate = video.createdAt
    ? new Date(video.createdAt).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 p-4 md:p-6">
      <div className="-mx-4 -mt-4 overflow-hidden bg-black sm:mx-0 sm:mt-0 sm:rounded-2xl sm:shadow-xl sm:shadow-black/40">
        <video
          key={video._id}
          src={video.videoFile}
          poster={video.thumbnail}
          controls
          autoPlay
          playsInline
          className="aspect-video w-full"
        >
          Your browser does not support video playback.
        </video>
      </div>

      <h1 className="break-words text-lg font-bold leading-snug tracking-tight text-white md:text-2xl">
        {video.title}
      </h1>

      <Card padding="md">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {owner.username ? (
            <Link to={`/channel/${owner.username}`} className="flex min-w-0 items-center gap-3">
              <Avatar src={owner.avatar} name={ownerName} size="lg" />
              <div className="min-w-0">
                <h2 className="truncate font-semibold text-white">{ownerName}</h2>
                <p className="truncate text-sm text-gray-400">@{owner.username}</p>
              </div>
            </Link>
          ) : (
            <div className="flex min-w-0 items-center gap-3">
              <Avatar src={owner.avatar} name={ownerName} size="lg" />
              <h2 className="truncate font-semibold text-white">{ownerName}</h2>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2">
            <LikeButton
              videoId={video._id}
              initialIsLiked={Boolean(video.isLiked)}
              initialLikesCount={video.likesCount || 0}
            />

            <AddToPlaylistMenu videoId={video._id} />

            <Button type="button" variant="secondary" onClick={copyLink} aria-label="Copy video link">
              {copied ? <Check size={16} className="text-green-400" /> : <Link2 size={16} />}
              {copied ? "Copied" : "Share"}
            </Button>
          </div>
        </div>
      </Card>

      <Card padding="md">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-gray-300 sm:text-sm">
          <span className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1">
            <Eye size={15} />
            {compact.format(video.views || 0)} views
          </span>

          {formattedDate && (
            <span className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1">
              <Calendar size={15} />
              {formattedDate}
            </span>
          )}
        </div>

        <p
          className={`whitespace-pre-wrap break-words text-sm leading-6 text-gray-300 ${
            isLong && !expanded ? "line-clamp-3" : ""
          }`}
        >
          {description || "No description provided."}
        </p>

        {isLong && (
          <button
            type="button"
            onClick={() => setExpanded((previous) => !previous)}
            aria-expanded={expanded}
            className="mt-2 text-sm font-semibold text-[#A991FF] hover:underline"
          >
            {expanded ? "Show less" : "Show more"}
          </button>
        )}
      </Card>

      <CommentSection videoId={video._id} />
    </div>
  );
}