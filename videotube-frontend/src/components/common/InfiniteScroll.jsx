import { useEffect, useRef } from "react";
import { Spinner } from "../ui";

export default function InfiniteScroll({ hasMore, isLoading, onLoadMore }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!hasMore || isLoading || !ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          onLoadMore();
        }
      },
      { rootMargin: "300px" }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [hasMore, isLoading, onLoadMore]);

  return (
    <div ref={ref} className="flex min-h-10 justify-center py-6">
      {isLoading && <Spinner size="md" />}
    </div>
  );
}