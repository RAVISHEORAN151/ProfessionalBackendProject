import { useEffect, useRef, useState } from "react";
import { Bell, BellRing } from "lucide-react";

import { Button } from "../../components/ui";
import { toggleSubscription } from "./channelApi";

export default function SubscribeButton({
  channelId,
  initialIsSubscribed = false,
  onChange,
  className = "",
}) {
  const [isSubscribed, setIsSubscribed] = useState(initialIsSubscribed);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const pendingRef = useRef(false);

  useEffect(() => {
    setIsSubscribed(initialIsSubscribed);
    setError("");
  }, [channelId, initialIsSubscribed]);

  const handleClick = async () => {
    if (pendingRef.current) return;
    pendingRef.current = true;

    const previous = isSubscribed;
    setIsLoading(true);
    setError("");
    setIsSubscribed(!previous);

    try {
      const response = await toggleSubscription(channelId);
      const next = response?.data?.isSubscribed;
      const finalValue = typeof next === "boolean" ? next : !previous;

      setIsSubscribed(finalValue);
      if (finalValue !== previous) onChange?.(finalValue);
    } catch (err) {
      setIsSubscribed(previous);
      setError(
        err.response?.data?.message ||
          `Request failed (${err.response?.status || "no response"})`
      );
    } finally {
      pendingRef.current = false;
      setIsLoading(false);
    }
  };

  return (
    <div className={className}>
      <Button
        variant={isSubscribed ? "secondary" : "primary"}
        onClick={handleClick}
        disabled={isLoading}
        aria-pressed={isSubscribed}
        aria-busy={isLoading}
        className="h-11 w-full whitespace-nowrap !px-4"
      >
        {isSubscribed ? <BellRing size={17} /> : <Bell size={17} />}
        {isSubscribed ? "Subscribed" : "Subscribe"}
      </Button>
      {error && (
        <p role="alert" className="mt-1.5 text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}