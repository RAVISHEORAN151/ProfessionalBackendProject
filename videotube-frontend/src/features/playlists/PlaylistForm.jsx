
import { useState } from "react";
import { Button, Input } from "../../components/ui";
import { fieldClass } from "../../components/ui/fieldClass";

export default function PlaylistForm({
  playlist,
  onSubmit,
  onCancel,
  isLoading = false,
}) {
  const [name, setName] = useState(playlist?.name || "");
  const [description, setDescription] = useState(
    playlist?.description || ""
  );

  const submit = (event) => {
    event.preventDefault();

    onSubmit({
      name: name.trim(),
      description: description.trim(),
    });
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      <Input
        label="Playlist name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        maxLength={100}
        required
      />

      <label className="flex flex-col gap-2 text-sm font-medium text-gray-200">
        Description

        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          maxLength={500}
          className={`${fieldClass} resize-none`}
        />
      </label>

      <div className="flex justify-end gap-3">
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
          disabled={isLoading}
        >
          Cancel
        </Button>

        <Button
          type="submit"
          isLoading={isLoading}
          disabled={!name.trim() || isLoading}
        >
          {playlist?._id ? "Save changes" : "Create playlist"}
        </Button>
      </div>
    </form>
  );
}
