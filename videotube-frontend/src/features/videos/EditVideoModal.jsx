import { useEffect, useId, useState } from "react";
import { AlertCircle, Image as ImageIcon, Save } from "lucide-react";

import api from "../../services/api";
import { Button, Input } from "../../components/ui";
import Modal from "../../components/ui/Modal";
import FilePicker from "../../components/ui/FilePicker";
import { fieldClass } from "../../components/ui/fieldClass";

export default function EditVideoModal({ isOpen, onClose, video, onUpdated }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [thumbnail, setThumbnail] = useState(null);
  const [newPreview, setNewPreview] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const descriptionId = useId();

  useEffect(() => {
    if (!isOpen || !video) return;
    setTitle(video.title || "");
    setDescription(video.description || "");
    setThumbnail(null);
    setError("");
  }, [isOpen, video?._id]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!thumbnail) {
      setNewPreview("");
      return;
    }
    const url = URL.createObjectURL(thumbnail);
    setNewPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [thumbnail]);

  if (!isOpen || !video) return null;

  const hasChanges =
    title.trim() !== (video.title || "") ||
    description.trim() !== (video.description || "") ||
    Boolean(thumbnail);

  const handleClose = () => {
    if (!isSaving) onClose?.();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSaving) return;

    if (!title.trim() || !description.trim()) {
      setError("Title and description are required.");
      return;
    }

    const formData = new FormData();
    formData.append("title", title.trim());
    formData.append("description", description.trim());
    if (thumbnail) formData.append("thumbnail", thumbnail);

    try {
      setIsSaving(true);
      setError("");
      const response = await api.patch(`/videos/${video._id}`, formData);
      onUpdated?.(response.data.data);
      onClose?.();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update this video.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      busy={isSaving}
      title="Edit video"
      description="Update your video information."
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          label="Video title"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Enter video title"
          required
        />

        <div>
          <label htmlFor={descriptionId} className="mb-1.5 block text-sm font-medium text-gray-300">
            Description
          </label>
          <textarea
            id={descriptionId}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Tell viewers about your video"
            rows={4}
            required
            className={`${fieldClass} resize-y [scrollbar-color:#3A3756_transparent] [scrollbar-width:thin]`}
          />
        </div>

        <FilePicker
          label="Thumbnail"
          kind="image"
          icon={ImageIcon}
          wide
          file={thumbnail}
          preview={newPreview || video.thumbnail}
          hint="Leave unchanged to keep the current thumbnail"
          maxSizeMB={10}
          onChange={setThumbnail}
          onError={setError}
          disabled={isSaving}
        />

        {error && (
          <p role="alert" className="flex items-start gap-2 rounded-lg bg-red-500/10 p-3 text-sm text-red-400">
            <AlertCircle size={16} className="mt-0.5 shrink-0" />
            {error}
          </p>
        )}

        <div className="mt-1 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end sm:gap-3">
          <Button type="button" variant="secondary" onClick={handleClose} disabled={isSaving}>
            Cancel
          </Button>
          <Button type="submit" variant="action" disabled={isSaving || !hasChanges}>
            <Save size={16} />
            {isSaving ? "Saving..." : "Save changes"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}