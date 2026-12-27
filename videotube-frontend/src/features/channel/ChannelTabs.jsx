import { Tabs } from "../../components/ui";

const channelTabs = [
  { label: "Videos", value: "videos" },
  { label: "Playlists", value: "playlists" },
  { label: "Community", value: "community" },
  { label: "About", value: "about" },
];

export default function ChannelTabs({ activeTab, onTabChange }) {
  return (
    <div className="overflow-x-auto">
      <Tabs tabs={channelTabs} activeTab={activeTab} onChange={onTabChange} />
    </div>
  );
}