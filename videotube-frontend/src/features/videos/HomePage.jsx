import { useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";

import api from "../../services/api";
import { EmptyState, ErrorState } from "../../components/ui";
import VideoSkeleton from "../../components/ui/Skeleton";
import InfiniteScroll from "../../components/common/InfiniteScroll";
import VideoCard from "./VideoCard";

const PAGE_SIZE = 12;
const grid = "grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4";

export default function HomePage() {
  const [searchParams] = useSearchParams();
  const search = searchParams.get("search")?.trim() || "";

  const [videos, setVideos] = useState([]);
  const [page, setPage] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState("");
  const latest = useRef(0);

  const fetchVideos = useCallback(
    async (pageNumber) => {
      const request = ++latest.current;
      if (pageNumber === 1) setIsLoading(true);
      else setIsLoadingMore(true);
      setError("");

      try {
        const res = await api.get("/videos", {
          params: { page: pageNumber, limit: PAGE_SIZE, query: search || undefined },
        });
        if (request !== latest.current) return; // an older search, ignore it

        const data = res.data.data;
        const incoming = data.videos || [];

        setVideos((previous) => {
          if (pageNumber === 1) return incoming;
          const ids = new Set(previous.map((v) => v._id));
          return [...previous, ...incoming.filter((v) => !ids.has(v._id))];
        });
        setHasNextPage(Boolean(data.hasNextPage));
        setPage(pageNumber);
      } catch (err) {
        if (request === latest.current) {
          setError(err.response?.data?.message || "Unable to load videos.");
        }
      } finally {
        if (request === latest.current) {
          setIsLoading(false);
          setIsLoadingMore(false);
        }
      }
    },
    [search]
  );

  useEffect(() => {
    window.scrollTo({ top: 0 });
    fetchVideos(1);
  }, [fetchVideos]);

  const loadMore = useCallback(() => {
    if (isLoading || isLoadingMore || !hasNextPage) return;
    fetchVideos(page + 1);
  }, [fetchVideos, page, isLoading, isLoadingMore, hasNextPage]);

  return (
    <div className="mx-auto w-full max-w-[1600px] p-4 md:p-6">
      <header className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-white">
          {search ? `Results for "${search}"` : "Explore videos"}
        </h1>
        {!search && (
          <p className="mt-1 text-sm text-gray-400">Fresh uploads from creators you might like.</p>
        )}
      </header>

      {isLoading ? (
        <div className={grid}>
          {Array.from({ length: PAGE_SIZE }, (_, i) => (
            <VideoSkeleton key={i} />
          ))}
        </div>
      ) : (
        <>
          {videos.length > 0 && (
            <div className={grid}>
              {videos.map((video) => (
                <VideoCard key={video._id} video={video} />
              ))}
            </div>
          )}

          {error ? (
            <ErrorState
              message={error}
              onRetry={() => fetchVideos(videos.length ? page + 1 : 1)}
            />
          ) : videos.length === 0 ? (
            <EmptyState
              title="No videos found"
              description={
                search
                  ? `Nothing matched "${search}". Try different keywords.`
                  : "Nothing here yet. Be the first to upload one."
              }
            />
          ) : (
            <InfiniteScroll hasMore={hasNextPage} isLoading={isLoadingMore} onLoadMore={loadMore} />
          )}
        </>
      )}
    </div>
  );
}