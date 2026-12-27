import { useCallback, useEffect, useState } from "react";
import api from "../../services/api";
import { getWatchHistory } from "./HistoryApi";
import VideoList from "../../components/common/VideoList";

export default function HistoryPage() {
  const [videos, setVideos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setIsLoading(true);
    setLoadError("");
    try {
      const res = await getWatchHistory();
      setVideos(res?.data || []);
    } catch {
      setLoadError("Unable to load watch history.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const remove = async (id) => {
    try {
      await api.delete(id ? `/users/history/${id}` : "/users/history");
      setVideos((previous) => (id ? previous.filter((v) => v._id !== id) : []));
    } catch {
      setError("Unable to update watch history.");
    }
  };

  return (
    <VideoList
      title="Watch history"
      videos={videos}
      isLoading={isLoading}
      loadError={loadError}
      onRetry={load}
      error={error}
      onCloseError={() => setError("")}
      removeLabel="Remove from history"
      onRemove={remove}
      onRemoveAll={() => remove()}
    />
  );
}