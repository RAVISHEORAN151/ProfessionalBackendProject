import Avatar from "../../components/ui/Avatar";
import SubscribeButton from "./SubscribeButton";

const formatCount = (value) => Number(value || 0).toLocaleString("en-IN");
const plural = (n, one, many) => (Number(n) === 1 ? one : many);

export default function ChannelHeader({ channel, isOwnChannel = false, onSubscriptionChange }) {
  if (!channel) return null;

  const {
    _id,
    fullName,
    username,
    avatar,
    coverImage,
    subscribersCount = 0,
    channelsSubscribedToCount = 0,
    isSubscribed = false,
  } = channel;

  const displayName = fullName || username || "User";

  return (
    <section className="w-full">
      <div className="relative h-36 w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#2A2840] via-[#241F45] to-[#3B2A5C] sm:h-48 md:h-60">
        {coverImage && (
          <img
            src={coverImage}
            alt={`${displayName}'s channel cover`}
            className="h-full w-full object-cover"
          />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F0E17]/70 via-transparent to-transparent" />
      </div>

      <div className="relative flex flex-col gap-4 px-2 pb-6 sm:flex-row sm:items-end sm:gap-6 sm:px-4">
        <Avatar
          src={avatar}
          name={displayName}
          size="xl"
          className="-mt-12 !h-24 !w-24 shrink-0 ring-4 ring-[#0F0E17] sm:-mt-16 sm:!h-32 sm:!w-32 sm:!text-3xl"
        />

        <div className="min-w-0 flex-1 sm:pb-2">
          <h1 className="truncate text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {displayName}
          </h1>
          <p className="mt-0.5 truncate text-sm text-gray-400">@{username}</p>

          <dl className="mt-3 flex flex-wrap gap-2 text-xs sm:text-sm">
            <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-gray-300">
              <dt className="sr-only">Subscribers</dt>
              <dd>
                <span className="font-semibold text-white">{formatCount(subscribersCount)}</span>{" "}
                {plural(subscribersCount, "subscriber", "subscribers")}
              </dd>
            </div>
            <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-gray-300">
              <dt className="sr-only">Subscribed channels</dt>
              <dd>
                <span className="font-semibold text-white">{formatCount(channelsSubscribedToCount)}</span>{" "}
                subscribed
              </dd>
            </div>
          </dl>
        </div>

        {!isOwnChannel && (
          <SubscribeButton
            channelId={_id}
            initialIsSubscribed={isSubscribed}
            onChange={onSubscriptionChange}
            className="w-full sm:mb-2 sm:w-44"
          />
        )}
      </div>
    </section>
  );
}