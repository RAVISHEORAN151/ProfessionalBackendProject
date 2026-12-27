import { useCallback, useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";

import api from "../../services/api";
import { Spinner, ErrorState, EmptyState, ConfirmDialog, Toast } from "../../components/ui";
import TweetForm from "./TweetForm";
import TweetCard from "./TweetCard";

export default function CommunityTab({ channelId, currentUser }) {
  const [tweets, setTweets] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isBusy, setIsBusy] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const closeToast = useCallback(() => setError(""), []);

  const fetchTweets = useCallback(async () => {
    setLoadError("");
    try {
      const res = await api.get(`/tweets/user/${channelId}`, { params: { limit: 50 } });
      setTweets(res.data.data.tweets || []);
    } catch (err) {
      setLoadError(err.response?.data?.message || "Unable to load posts.");
    } finally {
      setIsLoading(false);
    }
  }, [channelId]);

  useEffect(() => {
    fetchTweets();
  }, [fetchTweets]);

  const run = async (action) => {
    setError("");
    try {
      await action();
      return true;
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong.");
      return false;
    }
  };

  const create = async (content) => {
    setIsBusy(true);
    const ok = await run(async () => {
      await api.post("/tweets", { content });
      await fetchTweets();
    });
    setIsBusy(false);
    return ok;
  };

  const like = (id) =>
    run(async () => {
      const res = await api.post(`/likes/toggle/t/${id}`);
      const { isLiked } = res.data.data;
      setTweets((list) =>
        list.map((t) =>
          t._id === id
            ? { ...t, isLiked, likesCount: Math.max(0, (t.likesCount || 0) + (isLiked ? 1 : -1)) }
            : t
        )
      );
    });

  const edit = (id, content) =>
    run(async () => {
      await api.patch(`/tweets/${id}`, { updatedContent: content });
      setTweets((list) => list.map((t) => (t._id === id ? { ...t, content } : t)));
    });

  const remove = async () => {
    setIsBusy(true);
    await run(async () => {
      await api.delete(`/tweets/${deletingId}`);
      setTweets((list) => list.filter((t) => t._id !== deletingId));
    });
    setDeletingId(null);
    setIsBusy(false);
  };

  if (isLoading) {
    return <div className="flex justify-center py-16"><Spinner size="lg" /></div>;
  }

  if (loadError) return <ErrorState message={loadError} onRetry={fetchTweets} />;

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4">
      {currentUser?._id === channelId && (
        <TweetForm user={currentUser} onSubmit={create} isLoading={isBusy} />
      )}

      {tweets.length === 0 ? (
        <EmptyState icon={MessageCircle} title="No posts yet" description="Community posts will appear here." />
      ) : (
        tweets.map((tweet) => (
          <TweetCard key={tweet._id} tweet={tweet} currentUser={currentUser}
            onLike={like} onEdit={edit} onDelete={setDeletingId} />
        ))
      )}

      <ConfirmDialog
        isOpen={Boolean(deletingId)}
        onClose={() => setDeletingId(null)}
        onConfirm={remove}
        isLoading={isBusy}
        title="Delete post?"
        confirmText="Delete"
      />
      <div className="fixed inset-x-4 bottom-24 z-50 flex justify-center">
        <Toast message={error} type="error" onClose={closeToast} />
      </div>
    </div>
  );
}