"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { AdminShell } from "@/components/admin/AdminShell";
import { useAdminAuth } from "@/components/admin/AdminAuthProvider";
import { MediaUploader } from "@/components/admin/MediaUploader";
import { Button } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/FormControls";
import { Badge } from "@/components/ui/Badge";
import { Plus, Trash2, Edit3, Eye, EyeOff } from "lucide-react";
import type { DesignCategory, DesignItem } from "@/types";

const DESIGN_CATEGORIES: DesignCategory[] = [
  "Brand Identity",
  "UI/UX",
  "Posters",
  "Social & Print",
  "Motion & 3D",
];

export default function AdminDesignsPage() {
  const { authFetch } = useAdminAuth();
  const [designs, setDesigns] = useState<DesignItem[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [category, setCategory] = useState<DesignCategory>("Brand Identity");
  const [client, setClient] = useState("");
  const [year, setYear] = useState("2026");
  const [toolsInput, setToolsInput] = useState("");
  const [sortOrder, setSortOrder] = useState(1);
  const [featured, setFeatured] = useState(false);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    const res = await authFetch("/api/admin/crud/designs");
    if (res.ok) {
      const data = await res.json();
      const sorted = ((data.items || []) as DesignItem[]).sort(
        (a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0)
      );
      setDesigns(sorted);
    }
  }, [authFetch]);

  useEffect(() => {
    let active = true;
    authFetch("/api/admin/crud/designs")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data) {
          const sorted = ((data.items || []) as DesignItem[]).sort(
            (a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0)
          );
          setDesigns(sorted);
        }
      });
    return () => {
      active = false;
    };
  }, [authFetch]);

  const resetForm = () => {
    setEditingId(null);
    setTitle("");
    setDescription("");
    setImageUrl("");
    setClient("");
    setToolsInput("");
    setFeatured(false);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageUrl) return;
    setSaving(true);
    try {
      const payload = {
        title,
        description,
        imageUrl,
        category,
        client,
        year,
        tools: toolsInput
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        featured,
        published: true,
        sortOrder,
      };
      await authFetch("/api/admin/crud/designs", {
        method: editingId ? "PATCH" : "POST",
        body: JSON.stringify(
          editingId ? { id: editingId, ...payload } : payload
        ),
      });
      resetForm();
      await load();
    } finally {
      setSaving(false);
    }
  };

  const togglePublish = async (item: DesignItem) => {
    await authFetch("/api/admin/crud/designs", {
      method: "PATCH",
      body: JSON.stringify({ id: item.id, published: !item.published }),
    });
    await load();
  };

  return (
    <AdminShell
      title="Designs & Brand Work"
      description="Upload graphic design, brand identity, UI/UX, and poster artwork — shown on /designs and /work."
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <form
          onSubmit={handleSave}
          className="lg:col-span-5 space-y-4 rounded-2xl border border-current/10 bg-[#171719]/60 p-6"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold">
              {editingId ? "Edit Design" : "Add Design"}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="text-xs text-[#8C8C94] hover:text-[#F5F3EF]"
              >
                Cancel
              </button>
            )}
          </div>

          <Input
            placeholder="Design Title *"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <Select
            value={category}
            onChange={(e) => setCategory(e.target.value as DesignCategory)}
          >
            {DESIGN_CATEGORIES.map((c) => (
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
            folder="projects"
            onUploaded={(urls) => {
              if (urls[0]) setImageUrl(urls[0]);
            }}
          />
          <Textarea
            rows={3}
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Input
              placeholder="Client (optional)"
              value={client}
              onChange={(e) => setClient(e.target.value)}
            />
            <Input
              placeholder="Year"
              value={year}
              onChange={(e) => setYear(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Input
              placeholder="Tools (comma-separated)"
              value={toolsInput}
              onChange={(e) => setToolsInput(e.target.value)}
            />
            <Input
              type="number"
              placeholder="Order"
              value={sortOrder}
              onChange={(e) => setSortOrder(Number(e.target.value) || 1)}
            />
          </div>
          <label className="flex items-center gap-2 text-xs cursor-pointer">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
            />
            Featured Design
          </label>
          <Button type="submit" disabled={saving} className="w-full">
            <Plus className="h-4 w-4" />
            {editingId ? "Update Design" : "Save Design"}
          </Button>
        </form>

        <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {designs.length === 0 ? (
            <div className="sm:col-span-2 rounded-2xl border border-current/10 p-8 text-sm text-[#8C8C94]">
              No designs added yet. Upload your first design on the left!
            </div>
          ) : (
            designs.map((item) => (
              <div
                key={item.id}
                className="overflow-hidden rounded-2xl border border-current/10 bg-[#171719]/50"
              >
                <div className="relative aspect-[4/3] bg-[#0B0B0D]">
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display font-semibold truncate">
                      {item.title}
                    </h3>
                    <Badge variant={item.published ? "lime" : "dark"}>
                      {item.category}
                    </Badge>
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setEditingId(item.id);
                        setTitle(item.title);
                        setDescription(item.description || "");
                        setImageUrl(item.imageUrl);
                        setCategory(item.category);
                        setClient(item.client || "");
                        setYear(item.year || "2026");
                        setToolsInput((item.tools || []).join(", "));
                        setSortOrder(item.sortOrder || 1);
                        setFeatured(Boolean(item.featured));
                      }}
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => togglePublish(item)}
                    >
                      {item.published ? (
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
                        if (!window.confirm("Delete this design?")) return;
                        await authFetch(
                          `/api/admin/crud/designs?id=${item.id}`,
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
            ))
          )}
        </div>
      </div>
    </AdminShell>
  );
}
