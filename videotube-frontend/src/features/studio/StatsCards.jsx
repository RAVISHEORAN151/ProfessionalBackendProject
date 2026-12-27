import { Eye, Heart, Users, Video } from "lucide-react";
import { Card } from "../../components/ui";

const cards = [
  ["totalVideos", "Videos", Video, "bg-[#6D4AFF]/15 text-[#A991FF]"],
  ["totalViews", "Views", Eye, "bg-[#14B8A6]/15 text-[#14B8A6]"],
  ["totalLikes", "Likes", Heart, "bg-[#FF4D8D]/15 text-[#FF4D8D]"],
  ["totalSubscribers", "Subscribers", Users, "bg-[#F59E0B]/15 text-[#F59E0B]"],
];

const format = new Intl.NumberFormat("en-IN", { notation: "compact", maximumFractionDigits: 1 });

export default function StatsCards({ stats = {} }) {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
      {cards.map(([key, title, Icon, color]) => (
        <Card key={key}>
          <span className={`inline-flex rounded-xl p-2.5 ${color}`}>
            <Icon size={20} />
          </span>
          <p className="mt-4 text-3xl font-bold tabular-nums text-white">
            {format.format(stats[key] ?? 0)}
          </p>
          <p className="text-sm text-gray-400">{title}</p>
        </Card>
      ))}
    </div>
  );
}