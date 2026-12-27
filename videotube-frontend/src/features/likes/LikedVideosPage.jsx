import { useCallback, useEffect, useRef, useState } from "react";
import VideoList from "../../components/common/VideoList";
import { getErrorMessage, getLikedVideos, toggleVideoLike } from "./LikeApi";

const PAGE_LIMIT = 100;
const BATCH_SIZE = 5;

export default function LikedVideosPage() {
  const [videos, setVideos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [error, setError] = useState("");
  const requestId = useRef(0);

  const load = useCallback(async () => {
    const id = ++requestId.current;
    setIsLoading(true);
    setLoadError("");

    try {
      const res = await getLikedVideos(1, PAGE_LIMIT);
      if (id !== requestId.current) return;

      const items = res?.data?.likedVideos ?? [];
      setVideos(
        items
          .filter((item) => item?.likedVideo)
          .map((item) => ({ ...item.likedVideo, listedAt: item.createdAt }))
      );
    } catch (err) {
      if (id !== requestId.current) return;
      setLoadError(getErrorMessage(err, "Unable to load liked videos."));
    } finally {
      if (id === requestId.current) setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
    return () => {
      requestId.current++;
    };
  }, [load]);

  const unlike = useCallback(async (ids) => {
    setError("");
    const removed = new Set();

    for (let i = 0; i < ids.length; i += BATCH_SIZE) {
      const batch = ids.slice(i, i + BATCH_SIZE);
      const results = await Promise.allSettled(batch.map((id) => toggleVideoLike(id)));

      results.forEach((result, index) => {
        // Only remove when the server confirms the video is now unliked
        if (result.status === "fulfilled" && result.value?.data?.isLiked === false) {
          removed.add(batch[index]);
        }
      });
    }

    setVideos((previous) => previous.filter((v) => !removed.has(v._id)));

    const failed = ids.length - removed.size;
    if (failed > 0) {
      setError(
        failed === 1
          ? "1 video could not be removed."
          : `${failed} videos could not be removed.`
      );
    }
  }, []);

  return (
    <VideoList
      title="Liked videos"
      videos={videos}
      isLoading={isLoading}
      loadError={loadError}
      onRetry={load}
      error={error}
      onCloseError={() => setError("")}
      removeLabel="Unlike"
      onRemove={(id) => unlike([id])}
      onRemoveAll={() => unlike(videos.map((v) => v._id))}
    />
  );
}