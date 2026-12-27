import { useCallback, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Plus, RefreshCw } from "lucide-react";

import api from "../../services/api";
import { Button, ConfirmDialog, ErrorState, Spinner, Toast } from "../../components/ui";

import StatsCards from "./StatsCards";
import ViewsChart from "./ViewsChart";
import VideosTable from "./VideosTable";
import UploadModal from "../videos/UploadModal";
import EditVideoModal from "../videos/EditVideoModal";

export default function StudioPage() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingVideo, setEditingVideo] = useState(null);
  const [deletingVideo, setDeletingVideo] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const closeToast = useCallback(() => setError(""), []);

  const load = useCallback(async () => {
    setIsLoading(true);
    setError("");
    try {
      const [stats, videos] = await Promise.all([
        api.get("/dashboard/stats"),
        api.get("/dashboard/videos", { params: { limit: 100 } }),
      ]);
      setData({ stats: stats.data.data, videos: videos.data.data.videos });
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load your studio.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const deleteVideo = async () => {
    setIsDeleting(true);
    try {
      await api.delete(`/videos/${deletingVideo._id}`);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete the video.");
    } finally {
      setDeletingVideo(null);
      setIsDeleting(false);
    }
  };

  if (!data) {
    return isLoading ? (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Spinner size="lg" />
      </div>
    ) : (
      <div className="p-4">
        <ErrorState message={error} onRetry={load} />
      </div>
    );
  }

  const chartData = data.videos
    .slice(0, 10)
    .reverse()
    .map((video) => ({
      date: new Date(video.createdAt).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
      }),
      views: video.views ?? 0,
    }));

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 p-4 md:p-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Channel Studio</h1>
          <p className="mt-1 text-sm text-gray-400">
            Manage your videos and track performance.
          </p>
        </div>

        <div className="flex gap-3">
          <Button variant="secondary" onClick={load} disabled={isLoading}>
            <RefreshCw size={16} className={isLoading ? "animate-spin" : ""} />
            Refresh
          </Button>
          <Button onClick={() => navigate("/upload")}>
            <Plus size={16} /> Upload video
          </Button>
        </div>
      </header>

      <StatsCards stats={data.stats} />
      <ViewsChart data={chartData} />
      <VideosTable videos={data.videos} onDelete={setDeletingVideo} onEdit={setEditingVideo} />

      <ConfirmDialog
        isOpen={Boolean(deletingVideo)}
        onClose={() => setDeletingVideo(null)}
        onConfirm={deleteVideo}
        isLoading={isDeleting}
        title="Delete video?"
        message={`"${deletingVideo?.title}" will be permanently deleted.`}
        confirmText="Delete"
      />
      <UploadModal
        isOpen={pathname === "/upload"}
        onClose={() => navigate("/studio", { replace: true })}
        onUploaded={load}
      />
      <EditVideoModal
        isOpen={Boolean(editingVideo)}
        video={editingVideo}
        onClose={() => setEditingVideo(null)}
        onUpdated={load}
      />

      <div className="fixed inset-x-4 bottom-24 z-50 flex justify-center">
        <Toast message={error} type="error" onClose={closeToast} />
      </div>
    </div>
  );
}