import { useState } from "react";
import { useSelector } from "react-redux";
import { Check, ListPlus, Plus } from "lucide-react";

import { addVideoToPlaylist, createPlaylist, getUserPlaylists } from "./playlistsApi";
import { Button, Input, Modal, Spinner } from "../../components/ui";

export default function AddToPlaylistMenu({ videoId }) {
  const userId = useSelector((state) => state.auth.user?._id);
  const [isOpen, setIsOpen] = useState(false);
  const [playlists, setPlaylists] = useState([]);
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const run = async (action) => {
    setBusy(true);
    setError("");
    try {
      await action();
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong.");
    } finally {
      setBusy(false);
    }
  };

  const open = () => {
    setIsOpen(true);
    run(async () => {
      const res = await getUserPlaylists(userId, 1, 50);
      setPlaylists(res.data?.playlists || []);
    });
  };

  const hasVideo = (p) => (p.playlistVideos || []).some((v) => v._id === videoId);

  const add = (id) =>
    run(async () => {
      await addVideoToPlaylist(videoId, id);
      setPlaylists((list) =>
        list.map((p) => (p._id === id ? { ...p, playlistVideos: [...(p.playlistVideos || []), { _id: videoId }] } : p))
      );
    });

  const create = (event) => {
    event.preventDefault();
    run(async () => {
      const res = await createPlaylist({ name: name.trim() });
      await addVideoToPlaylist(videoId, res.data._id);
      setPlaylists((list) => [{ ...res.data, playlistVideos: [{ _id: videoId }] }, ...list]);
      setName("");
    });
  };

  return (
    <>
      <Button variant="secondary" onClick={open}>
        <ListPlus size={17} /> Save
      </Button>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Save to playlist" size="sm">
        {error && <p role="alert" className="mb-3 text-sm text-red-400">{error}</p>}

        <div className="flex max-h-60 flex-col gap-1 overflow-y-auto">
          {playlists.map((p) => (
            <button key={p._id} type="button" onClick={() => add(p._id)} disabled={busy || hasVideo(p)}
              className="flex items-center justify-between gap-3 rounded-xl px-3 py-3 text-left text-sm text-gray-200 hover:bg-white/5">
              <span className="truncate">{p.name}</span>
              {hasVideo(p) && <Check size={16} className="shrink-0 text-[#14B8A6]" />}
            </button>
          ))}
        </div>
        {busy && <div className="flex justify-center py-3"><Spinner /></div>}

        <form onSubmit={create} className="mt-4 flex gap-2 border-t border-white/10 pt-4">
          <Input aria-label="New playlist name" placeholder="New playlist name" value={name} onChange={(e) => setName(e.target.value)} />
          <Button type="submit" disabled={busy || !name.trim()} aria-label="Create playlist">
            <Plus size={18} />
          </Button>
        </form>
      </Modal>
    </>
  );
}