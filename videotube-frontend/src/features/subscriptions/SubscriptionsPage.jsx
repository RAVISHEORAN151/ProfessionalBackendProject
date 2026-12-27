import { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Eye, RefreshCw, Users } from "lucide-react";

import api from "../../services/api";
import { Avatar, Button, Card, EmptyState, ErrorState, Input, Spinner } from "../../components/ui";
import SubscribeButton from "../channel/SubscribeButton";

export default function SubscriptionsPage() {
  const userId = useSelector((state) => state.auth.user?._id);
  const navigate = useNavigate();
  const [channels, setChannels] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");

  const load = useCallback(async () => {
    if (!userId) return;
    setIsLoading(true);
    setError("");
    try {
      const res = await api.get(`/subscriptions/u/${userId}`);
      const list = res.data.data?.subscribedChannels || [];
      setChannels(list.map((item) => item.channel).filter(Boolean));
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load your subscriptions.");
    } finally {
      setIsLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    load();
  }, [load]);

  const text = query.trim().toLowerCase();
  const shown = channels.filter((c) =>
    `${c.fullName} ${c.username}`.toLowerCase().includes(text)
  );

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 p-4 md:p-8">
      <header className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-white">Subscriptions</h1>
        <Button variant="secondary" onClick={load} disabled={isLoading}>
          <RefreshCw size={16} /> Refresh
        </Button>
      </header>

      <Input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search channels"
        aria-label="Search channels"
      />

      {isLoading ? (
        <div className="flex justify-center py-20"><Spinner size="lg" /></div>
      ) : error ? (
        <ErrorState message={error} onRetry={load} />
      ) : shown.length === 0 ? (
        <EmptyState icon={Users} title="No channels found" description="Channels you subscribe to appear here." />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {shown.map((channel) => (
            <Card key={channel._id}>
              <div className="flex items-center gap-4">
                <Avatar src={channel.avatar} name={channel.fullName} size="xl" />
                <div className="min-w-0">
                  <h2 className="truncate font-semibold text-white">{channel.fullName}</h2>
                  <p className="truncate text-sm text-gray-400">@{channel.username}</p>
                </div>
              </div>

               <div className="mt-5 grid grid-cols-2 gap-3">
                <SubscribeButton channelId={channel._id} initialIsSubscribed />

                <Button
                  className="h-11 w-full whitespace-nowrap !px-2"
                  onClick={() => navigate(`/channel/${channel.username}`)}
                >
                  <Eye size={17} className="shrink-0" />
                  View channel
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}