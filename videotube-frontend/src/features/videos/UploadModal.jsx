import { useEffect, useId, useRef, useState } from "react";
import { AlertCircle, Image as ImageIcon, Upload, Video } from "lucide-react";

import api from "../../services/api";
import { Button, Input } from "../../components/ui";
import Modal from "../../components/ui/Modal";
import FilePicker from "../../components/ui/FilePicker";
import { fieldClass } from "../../components/ui/fieldClass";

export default function UploadModal({ isOpen, onClose, onUploaded }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [videoFile, setVideoFile] = useState(null);
  const [thumbnail, setThumbnail] = useState(null);
  const [thumbnailPreview, setThumbnailPreview] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const abortRef = useRef(null);
  const descriptionId = useId();

  useEffect(() => {
    if (!thumbnail) {
      setThumbnailPreview("");
      return;
    }
    const url = URL.createObjectURL(thumbnail);
    setThumbnailPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [thumbnail]);

  useEffect(() => () => abortRef.current?.abort(), []);

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setVideoFile(null);
    setThumbnail(null);
    setProgress(0);
    setError("");
  };

  const handleClose = () => {
    if (isUploading) return;
    resetForm();
    onClose?.();
  };

  const cancelUpload = () => abortRef.current?.abort();

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isUploading) return;

    if (!title.trim() || !description.trim()) {
      setError("Please enter a title and description.");
      return;
    }
    if (!videoFile || !thumbnail) {
      setError("Please select both a video and a thumbnail.");
      return;
    }

    const formData = new FormData();
    formData.append("title", title.trim());
    formData.append("description", description.trim());
    formData.append("videoFile", videoFile);
    formData.append("thumbnail", thumbnail);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      setIsUploading(true);
      setProgress(0);
      setError("");

      const response = await api.post("/videos", formData, {
        signal: controller.signal,
        timeout: 0,
        onUploadProgress: (e) => {
          if (e.total) setProgress(Math.round((e.loaded * 100) / e.total));
        },
      });

      onUploaded?.(response.data.data);
      resetForm();
      onClose?.();
    } catch (err) {
      if (err.code === "ERR_CANCELED" || err.name === "CanceledError") {
        setError("Upload cancelled.");
      } else {
        setError(err.response?.data?.message || "Video upload failed. Please try again.");
      }
    } finally {
      abortRef.current = null;
      setIsUploading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      busy={isUploading}
      title="Upload video"
      description="Share a new video with your audience."
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          label="Video title"
          type="text"
          placeholder="Enter video title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          disabled={isUploading}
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
            disabled={isUploading}
            required
            className={`${fieldClass} resize-y [scrollbar-color:#3A3756_transparent] [scrollbar-width:thin]`}
          />
        </div>

        <FilePicker
          label="Video file"
          kind="video"
          icon={Video}
          file={videoFile}
          hint="MP4, WebM or MOV"
          onChange={setVideoFile}
          onError={setError}
          disabled={isUploading}
        />

        <FilePicker
          label="Thumbnail"
          kind="image"
          icon={ImageIcon}
          file={thumbnail}
          preview={thumbnailPreview}
          hint="Select an image for your video"
          maxSizeMB={10}
          onChange={setThumbnail}
          onError={setError}
          disabled={isUploading}
        />

        {isUploading && (
          <div aria-live="polite">
            <div className="mb-1.5 flex justify-between text-xs text-gray-400">
              <span>{progress >= 100 ? "Processing video..." : "Uploading..."}</span>
              <span className="tabular-nums">{progress}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-[#2A2840]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#7C5CFF] to-[#FF619B] transition-[width] duration-200"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {error && (
          <p role="alert" className="flex items-start gap-2 rounded-lg bg-red-500/10 p-3 text-sm text-red-400">
            <AlertCircle size={16} className="mt-0.5 shrink-0" />
            {error}
          </p>
        )}

        <div className="mt-1 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end sm:gap-3">
          {isUploading ? (
            <Button type="button" variant="secondary" onClick={cancelUpload}>
              Cancel upload
            </Button>
          ) : (
            <Button type="button" variant="secondary" onClick={handleClose}>
              Cancel
            </Button>
          )}
          <Button type="submit" variant="action" disabled={isUploading}>
            <Upload size={16} />
            {isUploading ? "Uploading..." : "Upload video"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}