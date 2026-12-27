import { useEffect, useState } from "react";
import { Camera, ImagePlus } from "lucide-react";
import { Avatar, Button } from "../../components/ui";

export default function ImageUpload({ type = "avatar", currentImage = "", name, onUpload, isLoading = false }) {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  const isAvatar = type === "avatar";
  const image = preview || currentImage;

  useEffect(() => {
    if (!file) return setPreview("");
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const pick = (event) => {
    const next = event.target.files?.[0];
    event.target.value = "";
    if (!next) return;
    if (!next.type.startsWith("image/")) return setError("Choose an image file.");
    if (next.size > 5 * 1024 * 1024) return setError("The image must be under 5 MB.");
    setError("");
    setFile(next);
  };

  const upload = async () => {
    if (await onUpload(file)) setFile(null);
  };

  const picker = (
    <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/10 bg-[#2A2840] px-4 py-2.5 text-sm font-semibold text-white focus-within:ring-2 focus-within:ring-[#6D4AFF] hover:bg-[#35324D]">
      {isAvatar ? <Camera size={16} /> : <ImagePlus size={16} />}
      {isAvatar ? "Change photo" : "Change cover"}
      <input type="file" accept="image/*" onChange={pick} disabled={isLoading} className="sr-only" />
    </label>
  );

  return (
    <div className="flex flex-col gap-3">
      {isAvatar ? (
        <div className="flex flex-wrap items-center gap-4">
          <Avatar src={image} name={name} size="xl" className="!h-24 !w-24 ring-4 ring-[#6D4AFF]/40" />
          {picker}
        </div>
      ) : (
        <>
          <div className="aspect-[3/1] w-full overflow-hidden rounded-xl bg-gradient-to-r from-[#6D4AFF] to-[#FF4D8D]">
            {image && <img src={image} alt="Cover preview" className="h-full w-full object-cover" />}
          </div>
          <div>{picker}</div>
        </>
      )}

      {error && <p role="alert" className="text-sm text-[#E5484D]">{error}</p>}

      {file && (
        <div className="flex flex-wrap justify-end gap-3">
          <Button variant="secondary" onClick={() => setFile(null)} disabled={isLoading}>Cancel</Button>
          <Button variant="action" onClick={upload} isLoading={isLoading}>Upload</Button>
        </div>
      )}
    </div>
  );
}