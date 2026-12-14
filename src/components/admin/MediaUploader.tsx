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

async function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    const objectUrl = URL.createObjectURL(file);

    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      const maxDim = 1400;
      let { width, height } = img;
      if (width > maxDim || height > maxDim) {
        const ratio = Math.min(maxDim / width, maxDim / height);
        width = Math.round(width * ratio);
        height = Math.round(height * ratio);
      }

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        reject(new Error("Canvas unavailable"));
        return;
      }
      ctx.drawImage(img, 0, 0, width, height);

      let quality = 0.82;
      let dataUrl = canvas.toDataURL("image/webp", quality);
      if (!dataUrl.startsWith("data:image/webp")) {
        dataUrl = canvas.toDataURL("image/jpeg", quality);
      }

      // Keep well below Firestore's 1MB document limit
      while (dataUrl.length > 750_000 && quality > 0.4) {
        quality -= 0.1;
        dataUrl = canvas.toDataURL("image/jpeg", quality);
      }

      if (dataUrl.length > 850_000) {
        reject(new Error("Image is too large even after compression."));
        return;
      }
      resolve(dataUrl);
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("Could not read image file."));
    };

    img.src = objectUrl;
  });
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
  const [info, setInfo] = useState<string | null>(null);

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setError(null);
    setInfo(null);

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
      const storage = getFirebaseStorage();
      const urls: string[] = [];
      let usedInlineCompression = false;

      for (const file of fileArray) {
        const isImage = file.type.startsWith("image/");
        let uploadedUrl: string | null = null;

        // 1. Try Cloudinary unsigned upload if configured (free 25GB CDN for images & videos)
        const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
        const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;
        if (cloudName && uploadPreset) {
          try {
            const formData = new FormData();
            formData.append("file", file);
            formData.append("upload_preset", uploadPreset);
            formData.append("folder", `the-krishyn/${folder}`);
            const resourceType = isImage ? "image" : "video";
            const res = await fetch(
              `https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/upload`,
              { method: "POST", body: formData }
            );
            if (res.ok) {
              const data = (await res.json()) as { secure_url?: string };
              if (data.secure_url) uploadedUrl = data.secure_url;
            }
          } catch {
            uploadedUrl = null;
          }
        }

        // 2. Try Firebase Storage if enabled
        if (!uploadedUrl && storage) {
          try {
            const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
            const storageRef = ref(storage, `${folder}/${safeName}`);
            await uploadBytesResumable(storageRef, file, {
              contentType: file.type,
            });
            uploadedUrl = await getDownloadURL(storageRef);
          } catch {
            // Firebase Storage not enabled on Spark plan; fall back for images
            uploadedUrl = null;
          }
        }

        if (!uploadedUrl) {
          if (isImage) {
            uploadedUrl = await compressImageToDataUrl(file);
            usedInlineCompression = true;
          } else {
            throw new Error(
              "Firebase Storage is not enabled. Please paste a YouTube, Vimeo, or external MP4 URL instead."
            );
          }
        }

        urls.push(uploadedUrl);
      }

      if (usedInlineCompression) {
        setInfo(
          "Image optimized and ready — click Save to publish it to Firestore."
        );
      }
      onUploaded(urls);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Upload failed. Paste an image URL instead."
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
            Processing...
          </>
        ) : (
          <>
            <Upload className="h-4 w-4" />
            {multiple ? "Upload Image(s)" : "Upload File"}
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
      {info && <p className="text-xs text-[#C5F467]">{info}</p>}
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}
