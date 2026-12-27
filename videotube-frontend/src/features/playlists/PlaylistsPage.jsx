import { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { ListVideo, Plus } from "lucide-react";

import { createPlaylist, deletePlaylist, getUserPlaylists, updatePlaylist } from "./playlistsApi";
import PlaylistCard from "./PlaylistCard";
import PlaylistForm from "./PlaylistForm";
import { Button, ConfirmDialog, EmptyState, ErrorState, Input, Modal, Spinner, Toast } from "../../components/ui";

export default function PlaylistsPage() {
  const userId = useSelector((state) => state.auth.user?._id);
  const [playlists, setPlaylists] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [form, setForm] = useState(null); // null = closed, {} = new
  const [deleting, setDeleting] = useState(null);
  const [busy, setBusy] = useState(false);
  const closeToast = useCallback(() => setError(""), []);

  const load = useCallback(async () => {
    if (!userId) return;
    setLoadError("");
    try {
      const res = await getUserPlaylists(userId, 1, 50);
      setPlaylists(res.data?.playlists || []);
    } catch {
      setLoadError("Unable to load playlists.");
    } finally {
      setIsLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    load();
  }, [load]);

  const run = async (action) => {
    setBusy(true);
    setError("");
    try {
      await action();
      setForm(null);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong.");
    } finally {
      setDeleting(null);
      setBusy(false);
    }
  };

  const save = (data) =>
    run(() => (form._id ? updatePlaylist(form._id, data) : createPlaylist(data)));

  if (isLoading) return <div className="flex justify-center py-24"><Spinner size="lg" /></div>;
  if (loadError) return <ErrorState message={loadError} onRetry={load} />;

  const shown = playlists.filter((p) => p.name.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-4 py-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-white">Your playlists</h1>
        <Button onClick={() => setForm({})}><Plus size={17} /> New playlist</Button>
      </header>

      {playlists.length > 0 && (
        <Input type="search" aria-label="Search playlists" placeholder="Search playlists"
          value={query} onChange={(e) => setQuery(e.target.value)} />
      )}

      {shown.length === 0 ? (
        <EmptyState icon={ListVideo} title="No playlists found" description="Create a playlist to organise your videos." />
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => (
            <PlaylistCard key={p._id} playlist={p} onEdit={setForm} onDelete={setDeleting} />
          ))}
        </div>
      )}

      <Modal isOpen={Boolean(form)} onClose={() => !busy && setForm(null)} title={form?._id ? "Edit playlist" : "New playlist"}>
        <PlaylistForm playlist={form} onSubmit={save} onCancel={() => setForm(null)} isLoading={busy} />
      </Modal>
      <ConfirmDialog isOpen={Boolean(deleting)} onClose={() => setDeleting(null)}
        onConfirm={() => run(() => deletePlaylist(deleting._id))} isLoading={busy}
        title="Delete playlist?" message={`"${deleting?.name}" will be deleted.`} confirmText="Delete" />

      <div className="fixed inset-x-4 bottom-24 z-[60] flex justify-center">
        <Toast message={error} type="error" onClose={closeToast} />
      </div>
    </section>
  );
}