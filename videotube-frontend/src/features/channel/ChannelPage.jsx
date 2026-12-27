import { useCallback, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";

import VideoCard from "../videos/VideoCard";
import PlaylistCard from "../playlists/PlaylistCard";
import CommunityTab from "../tweets/CommunityTab";

import ChannelHeader from "./ChannelHeader";
import ChannelTabs from "./ChannelTabs";
import { getChannelProfile, getChannelVideos, getChannelPlaylists } from "./channelApi";

import { Button, Spinner, EmptyState, ErrorState } from "../../components/ui";

const CONTENT_TABS = ["videos", "playlists"];
const PAGE_LIMIT = 50;

export default function ChannelPage() {
  const { username } = useParams();
  // a new key resets all state when you open another channel
  return <Channel key={username} username={username} />;
}

function Channel({ username }) {
  const currentUser = useSelector((state) => state.auth.user);

  const [channel, setChannel] = useState(null);
  const [activeTab, setActiveTab] = useState("videos");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  // { tab, items, error } so content can never be shown under the wrong tab
  const [contentState, setContentState] = useState({ tab: null, items: [], error: "" });
  const [contentReloadKey, setContentReloadKey] = useState(0);

  useEffect(() => {
    if (!username) return;
    let ignore = false;

    (async () => {
      try {
        setIsLoading(true);
        setError("");
        const response = await getChannelProfile(username);
        if (!ignore) setChannel(response.data);
      } catch (err) {
        if (ignore) return;
        console.error("Channel Error:", err);
        setError(err.response?.data?.message || "Unable to load this channel.");
      } finally {
        if (!ignore) setIsLoading(false);
      }
    })();

    return () => {
      ignore = true;
    };
  }, [username, reloadKey]);

  const channelId = channel?._id;

  useEffect(() => {
    if (!channelId || !CONTENT_TABS.includes(activeTab)) return;
    let ignore = false;

    (async () => {
      try {
        const fetcher = activeTab === "videos" ? getChannelVideos : getChannelPlaylists;
        const response = await fetcher(channelId, 1, PAGE_LIMIT);
        if (!ignore) {
          setContentState({ tab: activeTab, items: response.data?.[activeTab] || [], error: "" });
        }
      } catch (err) {
        if (ignore) return;
        console.error("Channel Content Error:", err);
        setContentState({
          tab: activeTab,
          items: [],
          error: err.response?.data?.message || `Unable to load ${activeTab}.`,
        });
      }
    })();

    return () => {
      ignore = true;
    };
  }, [channelId, activeTab, contentReloadKey]);

  const handleTabChange = useCallback((tab) => setActiveTab(tab), []);

  const handleSubscriptionChange = useCallback((nowSubscribed) => {
    setChannel((prev) =>
      prev
        ? {
            ...prev,
            isSubscribed: nowSubscribed,
            subscribersCount: Math.max(0, (prev.subscribersCount || 0) + (nowSubscribed ? 1 : -1)),
          }
        : prev
    );
  }, []);

  const retryContent = () => {
    setContentState({ tab: null, items: [], error: "" });
    setContentReloadKey((k) => k + 1);
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (error || !channel) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center gap-4">
        <ErrorState
          title="Channel not found"
          message={error || "This channel may not exist."}
        />
        <Button variant="secondary" onClick={() => setReloadKey((k) => k + 1)}>
          Try again
        </Button>
      </div>
    );
  }

  const isContentTab = CONTENT_TABS.includes(activeTab);
  const isContentLoading = isContentTab && contentState.tab !== activeTab;
  const { items, error: contentError } = contentState;

  return (
    <main className="min-h-screen bg-[#0F0E17] px-4 py-6 text-white sm:px-6">
      <div className="mx-auto max-w-7xl">
        <ChannelHeader
          channel={channel}
          isOwnChannel={currentUser?._id === channel._id}
          onSubscriptionChange={handleSubscriptionChange}
        />

        <ChannelTabs activeTab={activeTab} onTabChange={handleTabChange} />

        <section className="py-6">
          {activeTab === "about" ? (
            <div className="max-w-2xl rounded-2xl border border-white/[0.07] bg-[#1B1A27] p-5">
              <h2 className="mb-3 text-lg font-semibold">About</h2>
              <p className="whitespace-pre-wrap text-sm leading-7 text-gray-400">
                {channel.description || "This channel has no description yet."}
              </p>
            </div>
          ) : activeTab === "community" ? (
            <CommunityTab channelId={channel._id} currentUser={currentUser} />
          ) : isContentLoading ? (
            <div className="flex justify-center py-16">
              <Spinner size="lg" />
            </div>
          ) : contentError ? (
            <div className="flex flex-col items-center gap-4 py-12">
              <ErrorState title="Something went wrong" message={contentError} />
              <Button variant="secondary" onClick={retryContent}>
                Retry
              </Button>
            </div>
          ) : items.length === 0 ? (
            <EmptyState
              title={`No ${activeTab} yet`}
              description={`This channel hasn't shared any ${activeTab} yet.`}
            />
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {items.map((item) =>
                activeTab === "videos" ? (
                  <VideoCard key={item._id} video={item} />
                ) : (
                  <PlaylistCard key={item._id} playlist={item} />
                )
              )}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}