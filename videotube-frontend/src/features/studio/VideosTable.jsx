import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, Heart, Pencil, Trash2, Video } from "lucide-react";
import { Badge, Button, Card, EmptyState, Input, Select } from "../../components/ui";

const sorters = {
  newest: (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
  views: (a, b) => (b.views ?? 0) - (a.views ?? 0),
  likes: (a, b) => (b.likesCount ?? 0) - (a.likesCount ?? 0),
};

const options = [
  { value: "newest", label: "Newest" },
  { value: "views", label: "Most viewed" },
  { value: "likes", label: "Most liked" },
];

export default function VideosTable({ videos = [], onDelete, onEdit }) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("newest");

  if (videos.length === 0) {
    return <EmptyState icon={Video} title="No videos uploaded" description="Your videos will appear here." />;
  }

  const shown = videos
    .filter((v) => v.title.toLowerCase().includes(query.trim().toLowerCase()))
    .sort(sorters[sort]);

  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-lg font-semibold text-white">Your videos</h2>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Input type="search" aria-label="Search your videos" placeholder="Search your videos"
          value={query} onChange={(e) => setQuery(e.target.value)} />
        <div className="shrink-0 sm:w-48">
          <Select aria-label="Sort by" options={options} value={sort} onChange={(e) => setSort(e.target.value)} />
        </div>
      </div>

      {shown.length === 0 && <p className="py-8 text-center text-gray-400">No matching videos.</p>}

      {shown.map((video) => (
        <Card key={video._id} padding="sm" className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link to={`/watch/${video._id}`} className="shrink-0">
            <img src={video.thumbnail} alt={video.title} className="aspect-video w-full rounded-xl object-cover sm:w-40" />
          </Link>

          <div className="min-w-0 flex-1">
            <p className="truncate font-semibold text-white">{video.title}</p>
            <p className="line-clamp-1 text-sm text-gray-400">{video.description || "No description"}</p>
            <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-gray-400">
              <Badge variant={video.isPublished ? "success" : "warning"} size="sm">
                {video.isPublished ? "Published" : "Private"}
              </Badge>
              <span className="flex items-center gap-1"><Eye size={14} /> {video.views ?? 0}</span>
              <span className="flex items-center gap-1"><Heart size={14} /> {video.likesCount ?? 0}</span>
              <span>{new Date(video.createdAt).toLocaleDateString("en-IN")}</span>
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <Button variant="secondary" className="!p-2.5" onClick={() => onEdit(video)} aria-label="Edit video">
              <Pencil size={16} />
            </Button>
            <Button variant="secondary" className="!p-2.5 !text-red-400" onClick={() => onDelete(video)} aria-label="Delete video">
              <Trash2 size={16} />
            </Button>
          </div>
        </Card>
      ))}
    </section>
  );
}