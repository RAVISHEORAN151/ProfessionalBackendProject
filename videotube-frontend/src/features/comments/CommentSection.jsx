import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { X } from "lucide-react";

import CommentForm from "./CommentForm";
import CommentList from "./CommentList";
import { getVideoComments, addComment, updateComment, deleteComment } from "./commentsApi";
import { Button } from "../../components/ui";

const COMMENTS_PER_PAGE = 10;

const getTotal = (data) => data?.totalDocs ?? data?.totalComments ?? null;
const getMessage = (error, fallback) => error?.response?.data?.message || fallback;

function CommentSkeleton() {
  return (
    <div className="flex animate-pulse gap-3" aria-hidden="true">
      <div className="h-10 w-10 shrink-0 rounded-full bg-[#2A2840]" />
      <div className="flex-1 space-y-2.5 pt-1">
        <div className="h-3 w-1/3 rounded bg-[#2A2840]" />
        <div className="h-3 w-full rounded bg-[#2A2840]" />
        <div className="h-3 w-2/3 rounded bg-[#2A2840]" />
      </div>
    </div>
  );
}

export default function CommentSection({ videoId }) {
  const currentUser = useSelector((state) => state.auth.user);

  const [comments, setComments] = useState([]);
  const [total, setTotal] = useState(null);
  const [page, setPage] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  const videoRef = useRef(videoId);
  videoRef.current = videoId;

  const fetchPage = useCallback(
    async (pageNumber) => {
      const response = await getVideoComments(videoId, pageNumber, COMMENTS_PER_PAGE);
      return response?.data ?? {};
    },
    [videoId]
  );

  // Load the first page whenever the video changes
  useEffect(() => {
    if (!videoId) return;
    let ignore = false;

    setIsLoading(true);
    setComments([]);
    setTotal(null);
    setPage(1);
    setHasNextPage(false);
    setEditingId(null);
    setLoadFailed(false);
    setError("");

    (async () => {
      try {
        const data = await fetchPage(1);
        if (ignore) return;
        setComments(data.comments || []);
        setHasNextPage(data.hasNextPage ?? false);
        setTotal(getTotal(data));
      } catch (err) {
        if (ignore) return;
        console.error("Fetch Comments Error:", err);
        setLoadFailed(true);
        setError(getMessage(err, "Unable to load comments."));
      } finally {
        if (!ignore) setIsLoading(false);
      }
    })();

    return () => {
      ignore = true;
    };
  }, [videoId, fetchPage, reloadKey]);

  // Merge fresh first-page data in without discarding pages already loaded
  const refreshFirstPage = async () => {
    const vid = videoRef.current;
    const data = await fetchPage(1);
    if (videoRef.current !== vid) return;

    const fresh = data.comments || [];
    const freshIds = new Set(fresh.map((c) => c._id));
    setComments((previous) => [...fresh, ...previous.filter((c) => !freshIds.has(c._id))]);

    const freshTotal = getTotal(data);
    if (freshTotal !== null) setTotal(freshTotal);
    if (page === 1) setHasNextPage(data.hasNextPage ?? false);
  };

  const handleAdd = async (content) => {
    setIsSubmitting(true);
    setError("");
    try {
      await addComment(videoId, content);
      await refreshFirstPage();
    } catch (err) {
      console.error("Add Comment Error:", err);
      setError(getMessage(err, "Unable to submit comment."));
      throw err; // keeps the typed text in the form
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveEdit = async (content) => {
    if (!editingId) return;
    setIsSubmitting(true);
    setError("");
    try {
      const response = await updateComment(editingId, content);
      const updatedAt = response?.data?.updatedAt ?? new Date().toISOString();
      setComments((previous) =>
        previous.map((c) => (c._id === editingId ? { ...c, content, updatedAt } : c))
      );
      setEditingId(null);
    } catch (err) {
      console.error("Update Comment Error:", err);
      setError(getMessage(err, "Unable to update comment."));
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (comment) => {
    if (!window.confirm("Delete this comment? This can't be undone.")) return;
    setError("");
    try {
      await deleteComment(comment._id);
      setComments((previous) => previous.filter((c) => c._id !== comment._id));
      setTotal((previous) => (previous === null ? null : Math.max(0, previous - 1)));
      if (editingId === comment._id) setEditingId(null);
    } catch (err) {
      console.error("Delete Comment Error:", err);
      setError(getMessage(err, "Unable to delete comment."));
    }
  };

  const handleLoadMore = async () => {
    if (!hasNextPage || isLoadingMore) return;
    const vid = videoRef.current;
    setIsLoadingMore(true);
    setError("");
    try {
      const data = await fetchPage(page + 1);
      if (videoRef.current !== vid) return;
      const incoming = data.comments || [];
      setComments((previous) => {
        const ids = new Set(previous.map((c) => c._id));
        return [...previous, ...incoming.filter((c) => !ids.has(c._id))];
      });
      setHasNextPage(data.hasNextPage ?? false);
      setPage((previous) => previous + 1);
    } catch (err) {
      console.error("Load More Error:", err);
      setError(getMessage(err, "Unable to load more comments."));
    } finally {
      setIsLoadingMore(false);
    }
  };

  const count = total ?? comments.length;

  return (
    <section className="mt-8" aria-labelledby="comments-heading">
      <h2 id="comments-heading" className="mb-5 flex items-baseline gap-2 text-lg font-semibold text-white sm:text-xl">
        Comments
        {!isLoading && !loadFailed && (
          <span className="text-sm font-normal text-gray-500">
            {count.toLocaleString("en-IN")}
          </span>
        )}
      </h2>

      <div className="mb-6 sm:mb-8">
        {currentUser ? (
          <CommentForm
            user={currentUser}
            onSubmit={handleAdd}
            isSubmitting={isSubmitting && !editingId}
          />
        ) : (
          <p className="rounded-xl border border-white/[0.07] bg-[#1B1A27] px-4 py-3 text-sm text-gray-400">
            <Link to="/login" className="font-semibold text-[#A991FF] hover:underline">
              Sign in
            </Link>{" "}
            to join the conversation.
          </p>
        )}
      </div>

      {error && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-3 rounded-xl border border-[#E5484D]/20 bg-[#E5484D]/10 p-3 text-sm text-[#FF8085]"
        >
          <p className="min-w-0 flex-1 break-words">{error}</p>
          {loadFailed ? (
            <button
              type="button"
              onClick={() => setReloadKey((key) => key + 1)}
              className="shrink-0 font-semibold underline-offset-2 hover:underline"
            >
              Retry
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setError("")}
              aria-label="Dismiss error"
              className="shrink-0 rounded p-0.5 hover:bg-white/10"
            >
              <X size={16} />
            </button>
          )}
        </div>
      )}

      {isLoading ? (
        <div className="flex flex-col gap-6">
          {[0, 1, 2].map((i) => (
            <CommentSkeleton key={i} />
          ))}
        </div>
      ) : (
        !loadFailed && (
          <>
            <CommentList
              comments={comments}
              currentUser={currentUser}
              editingId={editingId}
              isSubmitting={isSubmitting}
              onEdit={(comment) => setEditingId(comment._id)}
              onCancelEdit={() => setEditingId(null)}
              onSubmitEdit={handleSaveEdit}
              onDelete={handleDelete}
            />

            {hasNextPage && (
              <div className="mt-8 flex justify-center">
                <Button
                  variant="secondary"
                  onClick={handleLoadMore}
                  disabled={isLoadingMore}
                  className="w-full sm:w-auto"
                >
                  {isLoadingMore ? "Loading..." : "Show more comments"}
                </Button>
              </div>
            )}
          </>
        )
      )}
    </section>
  );
}