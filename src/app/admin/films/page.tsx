"use client";

import { useEffect, useState, useCallback } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useAdminAuth } from "@/components/admin/AdminAuthProvider";
import { MediaUploader } from "@/components/admin/MediaUploader";
import { Button } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/FormControls";
import { Badge } from "@/components/ui/Badge";
import { Plus, Trash2, Edit3 } from "lucide-react";
import type { FilmCategory, FilmItem } from "@/types";

const FILM_CATS: FilmCategory[] = [
  "Cinematography",
  "Reels & Short-Form",
  "Editing & Color",
  "Commercial",
  "Experimental",
];

export default function AdminFilmsPage() {
  const { authFetch } = useAdminAuth();
  const [films, setFilms] = useState<FilmItem[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [thumbnail, setThumbnail] = useState("/images/film-1.svg");
  const [videoUrl, setVideoUrl] = useState("");
  const [category, setCategory] = useState<FilmCategory>("Cinematography");
  const [duration, setDuration] = useState("");
  const [year, setYear] = useState("2026");
  const [role, setRole] = useState("");
  const [featured, setFeatured] = useState(false);

  const load = useCallback(async () => {
    const res = await authFetch("/api/admin/crud/films");
    if (res.ok) {
      const data = await res.json();
      setFilms(data.items || []);
    }
  }, [authFetch]);

  useEffect(() => {
    let active = true;
    authFetch("/api/admin/crud/films")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data) setFilms(data.items || []);
      });
    return () => {
      active = false;
    };
  }, [authFetch]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      title,
      description,
      thumbnail,
      videoUrl,
      category,
      duration,
      year,
      role,
      featured,
      published: true,
    };
    await authFetch("/api/admin/crud/films", {
      method: editingId ? "PATCH" : "POST",
      body: JSON.stringify(editingId ? { id: editingId, ...payload } : payload),
    });
    setEditingId(null);
    setTitle("");
    setDescription("");
    setVideoUrl("");
    setDuration("");
    setRole("");
    setFeatured(false);
    await load();
  };

  return (
    <AdminShell
      title="Films & Videography"
      description="Manage YouTube, Vimeo, and self-hosted film showcases."
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <form
          onSubmit={handleCreate}
          className="lg:col-span-5 space-y-4 rounded-2xl border border-current/10 bg-[#171719]/60 p-6"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold">
              {editingId ? "Edit Film" : "Add Film"}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setTitle("");
                  setDescription("");
                  setVideoUrl("");
                  setDuration("");
                  setRole("");
                  setFeatured(false);
                }}
                className="text-xs text-[#8C8C94] hover:text-[#F5F3EF]"
              >
                Cancel
              </button>
            )}
          </div>
          <Input
            placeholder="Film Title *"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <Select
            value={category}
            onChange={(e) => setCategory(e.target.value as FilmCategory)}
          >
            {FILM_CATS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </Select>
          <Textarea
            rows={3}
            placeholder="Description *"
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <Input
            placeholder="Video URL (YouTube, Vimeo, or MP4) *"
            required
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
          />
          <MediaUploader
            folder="films"
            accept="video/mp4,video/webm,video/quicktime"
            maxSizeMb={150}
            onUploaded={(urls) => {
              if (urls[0]) setVideoUrl(urls[0]);
            }}
          />
          <Input
            placeholder="Thumbnail Image URL *"
            required
            value={thumbnail}
            onChange={(e) => setThumbnail(e.target.value)}
          />
          <MediaUploader
            folder="films"
            onUploaded={(urls) => {
              if (urls[0]) setThumbnail(urls[0]);
            }}
          />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <Input
              placeholder="Duration"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
            />
            <Input
              placeholder="Year"
              value={year}
              onChange={(e) => setYear(e.target.value)}
            />
            <Input
              placeholder="Role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            />
          </div>
          <label className="flex items-center gap-2 text-xs cursor-pointer">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
            />
            Set as Featured Film
          </label>
          <Button type="submit" className="w-full">
            <Plus className="h-4 w-4" />
            {editingId ? "Update Film" : "Save Film"}
          </Button>
        </form>

        <div className="lg:col-span-7 space-y-3">
          {films.map((f) => (
            <div
              key={f.id}
              className="flex items-center justify-between gap-4 rounded-2xl border border-current/10 bg-[#171719]/50 p-5"
            >
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-display font-semibold">{f.title}</h3>
                  <Badge variant={f.featured ? "lime" : "dark"}>
                    {f.category}
                  </Badge>
                </div>
                <p className="mt-1 text-xs text-[#8C8C94]">
                  {f.duration || "—"} &bull; {f.year || "—"}
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setEditingId(f.id);
                    setTitle(f.title);
                    setDescription(f.description);
                    setThumbnail(f.thumbnail);
                    setVideoUrl(f.videoUrl);
                    setCategory(f.category);
                    setDuration(f.duration || "");
                    setYear(f.year || "2026");
                    setRole(f.role || "");
                    setFeatured(Boolean(f.featured));
                  }}
                >
                  <Edit3 className="h-3.5 w-3.5" />
                </Button>
                <Button
                  type="button"
                  variant="danger"
                  size="sm"
                  onClick={async () => {
                    if (!window.confirm("Delete this film?")) return;
                    await authFetch(`/api/admin/crud/films?id=${f.id}`, {
                      method: "DELETE",
                    });
                    await load();
                  }}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
