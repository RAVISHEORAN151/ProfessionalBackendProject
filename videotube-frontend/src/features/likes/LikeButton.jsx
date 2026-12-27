import { useEffect, useRef, useState } from "react";
import { ThumbsUp } from "lucide-react";

import { Button } from "../../components/ui";
import { toggleVideoLike } from "./LikeApi";

export default function LikeButton({
  videoId,
  initialIsLiked = false,
  initialLikesCount = 0,
  onChange,
  className = "",
}) {
  const [isLiked, setIsLiked] = useState(initialIsLiked);
  const [likesCount, setLikesCount] = useState(initialLikesCount);
  const [isPending, setIsPending] = useState(false);
  const [hasError, setHasError] = useState(false);
  const pendingRef = useRef(false);

  // Re-sync when the parent loads fresh data or switches videos
  useEffect(() => {
    setIsLiked(initialIsLiked);
    setLikesCount(initialLikesCount);
    setHasError(false);
  }, [videoId, initialIsLiked, initialLikesCount]);

  const handleLike = async () => {
    if (pendingRef.current) return;
    pendingRef.current = true;

    const prevLiked = isLiked;
    const prevCount = likesCount;
    const optimisticLiked = !prevLiked;

    setIsPending(true);
    setHasError(false);
    setIsLiked(optimisticLiked);
    setLikesCount(Math.max(0, prevCount + (optimisticLiked ? 1 : -1)));

    try {
      const response = await toggleVideoLike(videoId);
      const serverLiked = response?.data?.isLiked;
      const serverCount = response?.data?.likesCount;

      if (typeof serverLiked !== "boolean") throw new Error("Invalid response");

      const finalCount =
        typeof serverCount === "number"
          ? serverCount
          : Math.max(0, prevCount + (serverLiked ? 1 : 0) - (prevLiked ? 1 : 0));

      setIsLiked(serverLiked);
      setLikesCount(finalCount);
      onChange?.({ videoId, isLiked: serverLiked, likesCount: finalCount });
    } catch (error) {
      setIsLiked(prevLiked);
      setLikesCount(prevCount);
      setHasError(true);
      console.error("Like error:", error.response?.data || error.message);
    } finally {
      pendingRef.current = false;
      setIsPending(false);
    }
  };

  return (
    <Button
      variant={isLiked ? "action" : "secondary"}
      onClick={handleLike}
      disabled={isPending}
      aria-pressed={isLiked}
      aria-busy={isPending}
      aria-label={isLiked ? "Unlike video" : "Like video"}
      title={hasError ? "Couldn't update. Try again." : undefined}
      className={`${hasError ? "!border-[#E5484D]" : ""} ${className}`}
    >
      <ThumbsUp size={17} fill={isLiked ? "currentColor" : "none"} />
      <span>{likesCount.toLocaleString("en-IN")}</span>
    </Button>
  );
}