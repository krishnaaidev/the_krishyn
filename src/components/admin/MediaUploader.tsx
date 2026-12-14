"use client";

import { useState } from "react";
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import { Upload, Loader2 } from "lucide-react";
import { getFirebaseStorage } from "@/lib/firebase/client";

interface MediaUploaderProps {
  folder: "projects" | "services" | "photography" | "films" | "site";
  accept?: string;
  maxSizeMb?: number;
  multiple?: boolean;
  onUploaded: (urls: string[]) => void;
}

export function MediaUploader({
  folder,
  accept = "image/jpeg,image/png,image/webp,image/avif",
  maxSizeMb = 15,
  multiple = false,
  onUploaded,
}: MediaUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setError(null);

    const storage = getFirebaseStorage();
    if (!storage) {
      setError("Firebase Storage is not configured. Paste a direct URL instead.");
      return;
    }

    const maxBytes = maxSizeMb * 1024 * 1024;
    const fileArray = Array.from(files);

    for (const file of fileArray) {
      if (file.size > maxBytes) {
        setError(`"${file.name}" exceeds ${maxSizeMb}MB limit.`);
        return;
      }
    }

    setUploading(true);
    try {
      const urls: string[] = [];
      for (const file of fileArray) {
        const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
        const storageRef = ref(storage, `${folder}/${safeName}`);
        const task = uploadBytesResumable(storageRef, file, {
          contentType: file.type,
        });
        await task;
        const url = await getDownloadURL(storageRef);
        urls.push(url);
      }
      onUploaded(urls);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Upload failed. Check Storage rules."
      );
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-[#0B0B0D] px-4 py-2.5 text-xs font-semibold text-[#F5F3EF] transition-colors hover:border-[#C5F467] hover:text-[#C5F467]">
        {uploading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Uploading...
          </>
        ) : (
          <>
            <Upload className="h-4 w-4" />
            {multiple ? "Upload Files to Storage" : "Upload File to Storage"}
          </>
        )}
        <input
          type="file"
          accept={accept}
          multiple={multiple}
          disabled={uploading}
          onChange={(e) => handleFiles(e.target.files)}
          className="hidden"
        />
      </label>
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}
