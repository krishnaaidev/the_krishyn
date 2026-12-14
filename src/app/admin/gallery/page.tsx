"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { AdminShell } from "@/components/admin/AdminShell";
import { useAdminAuth } from "@/components/admin/AdminAuthProvider";
import { MediaUploader } from "@/components/admin/MediaUploader";
import { Button } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/FormControls";
import { Badge } from "@/components/ui/Badge";
import { Plus, Trash2, Eye, EyeOff, Edit3 } from "lucide-react";
import type { PhotoCategory, PhotoItem } from "@/types";

const CATEGORIES: PhotoCategory[] = [
  "Portraits",
  "Street",
  "Nature",
  "Travel",
  "Lifestyle",
  "Events",
];

export default function AdminGalleryPage() {
  const { authFetch } = useAdminAuth();
  const [photos, setPhotos] = useState<PhotoItem[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [category, setCategory] = useState<PhotoCategory>("Street");
  const [caption, setCaption] = useState("");
  const [camera, setCamera] = useState("");
  const [lens, setLens] = useState("");
  const [location, setLocation] = useState("");
  const [sortOrder, setSortOrder] = useState(1);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    const res = await authFetch("/api/admin/crud/photography");
    if (res.ok) {
      const data = await res.json();
      const sorted = ((data.items || []) as PhotoItem[]).sort(
        (a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0)
      );
      setPhotos(sorted);
    }
  }, [authFetch]);

  useEffect(() => {
    let active = true;
    authFetch("/api/admin/crud/photography")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data) {
          const sorted = ((data.items || []) as PhotoItem[]).sort(
            (a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0)
          );
          setPhotos(sorted);
        }
      });
    return () => {
      active = false;
    };
  }, [authFetch]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageUrl) return;
    setSaving(true);
    try {
      const payload = {
        title: title || "Untitled Frame",
        imageUrl,
        thumbnailUrl: imageUrl,
        category,
        caption,
        camera,
        lens,
        location,
        featured: false,
        published: true,
        sortOrder,
      };
      await authFetch("/api/admin/crud/photography", {
        method: editingId ? "PATCH" : "POST",
        body: JSON.stringify(
          editingId ? { id: editingId, ...payload } : payload
        ),
      });
      setEditingId(null);
      setTitle("");
      setImageUrl("");
      setCaption("");
      setCamera("");
      setLens("");
      setLocation("");
      await load();
    } finally {
      setSaving(false);
    }
  };

  const handleBatchUpload = async (urls: string[]) => {
    if (urls.length === 1) {
      setImageUrl(urls[0]);
      return;
    }
    for (let i = 0; i < urls.length; i++) {
      await authFetch("/api/admin/crud/photography", {
        method: "POST",
        body: JSON.stringify({
          title: title || `Frame ${photos.length + i + 1}`,
          imageUrl: urls[i],
          thumbnailUrl: urls[i],
          category,
          caption,
          featured: false,
          published: true,
          sortOrder: photos.length + i + 1,
        }),
      });
    }
    await load();
  };

  const togglePublish = async (photo: PhotoItem) => {
    await authFetch("/api/admin/crud/photography", {
      method: "PATCH",
      body: JSON.stringify({ id: photo.id, published: !photo.published }),
    });
    await load();
  };

  const updateOrder = async (photo: PhotoItem, nextOrder: number) => {
    await authFetch("/api/admin/crud/photography", {
      method: "PATCH",
      body: JSON.stringify({ id: photo.id, sortOrder: nextOrder }),
    });
    await load();
  };

  return (
    <AdminShell
      title="Photography Gallery"
      description="Upload single or multiple photographs, categorize, reorder, and publish."
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <form
          onSubmit={handleCreate}
          className="lg:col-span-4 space-y-4 rounded-2xl border border-current/10 bg-[#171719]/60 p-6"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold">
              {editingId ? "Edit Photograph" : "Upload / Add Photograph"}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setTitle("");
                  setImageUrl("");
                  setCaption("");
                  setCamera("");
                  setLens("");
                  setLocation("");
                }}
                className="text-xs text-[#8C8C94] hover:text-[#F5F3EF]"
              >
                Cancel
              </button>
            )}
          </div>
          <Input
            placeholder="Title *"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <Select
            value={category}
            onChange={(e) => setCategory(e.target.value as PhotoCategory)}
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </Select>
          <Input
            placeholder="Image URL *"
            required
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
          />
          <MediaUploader
            folder="photography"
            multiple
            onUploaded={handleBatchUpload}
          />
          <Textarea
            rows={2}
            placeholder="Caption"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
          />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Input
              placeholder="Camera (optional)"
              value={camera}
              onChange={(e) => setCamera(e.target.value)}
            />
            <Input
              placeholder="Lens (optional)"
              value={lens}
              onChange={(e) => setLens(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Input
              placeholder="Location (optional)"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
            <Input
              type="number"
              placeholder="Order"
              value={sortOrder}
              onChange={(e) => setSortOrder(Number(e.target.value) || 1)}
            />
          </div>
          <Button type="submit" disabled={saving} className="w-full">
            <Plus className="h-4 w-4" />
            {editingId ? "Update Photograph" : "Save Photograph"}
          </Button>
        </form>

        <div className="lg:col-span-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {photos.map((photo) => (
            <div
              key={photo.id}
              className="overflow-hidden rounded-2xl border border-current/10 bg-[#171719]/50"
            >
              <div className="relative aspect-[4/3] bg-[#0B0B0D]">
                <Image
                  src={photo.thumbnailUrl || photo.imageUrl}
                  alt={photo.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display font-semibold truncate">
                    {photo.title}
                  </h3>
                  <Badge variant={photo.published ? "lime" : "dark"}>
                    {photo.category}
                  </Badge>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs text-[#8C8C94]">
                    <span>Order:</span>
                    <input
                      type="number"
                      className="w-14 rounded border border-white/15 bg-[#0B0B0D] px-2 py-1 text-xs text-[#F5F3EF]"
                      defaultValue={photo.sortOrder}
                      onBlur={(e) =>
                        updateOrder(photo, Number(e.target.value) || 1)
                      }
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setEditingId(photo.id);
                        setTitle(photo.title);
                        setImageUrl(photo.imageUrl);
                        setCategory(photo.category);
                        setCaption(photo.caption || "");
                        setCamera(photo.camera || "");
                        setLens(photo.lens || "");
                        setLocation(photo.location || "");
                        setSortOrder(photo.sortOrder || 1);
                      }}
                      aria-label="Edit photograph"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => togglePublish(photo)}
                      aria-label={photo.published ? "Unpublish" : "Publish"}
                    >
                      {photo.published ? (
                        <Eye className="h-3.5 w-3.5" />
                      ) : (
                        <EyeOff className="h-3.5 w-3.5" />
                      )}
                    </Button>
                    <Button
                      type="button"
                      variant="danger"
                      size="sm"
                      onClick={async () => {
                        if (!window.confirm("Delete this photograph?")) return;
                        await authFetch(
                          `/api/admin/crud/photography?id=${photo.id}`,
                          { method: "DELETE" }
                        );
                        await load();
                      }}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
