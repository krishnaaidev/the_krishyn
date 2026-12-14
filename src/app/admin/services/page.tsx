"use client";

import { useEffect, useState, useCallback } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useAdminAuth } from "@/components/admin/AdminAuthProvider";
import { MediaUploader } from "@/components/admin/MediaUploader";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/FormControls";
import { Badge } from "@/components/ui/Badge";
import { slugify } from "@/lib/utils/cn";
import { Plus, Trash2, Edit3 } from "lucide-react";
import type { ServiceItem } from "@/types";

const EMPTY_SERVICE: Omit<ServiceItem, "id"> = {
  title: "",
  slug: "",
  tagline: "",
  description: "",
  longDescription: "",
  coverImage: "/images/service-web.svg",
  features: [],
  deliverables: [],
  processSteps: [],
  published: true,
  sortOrder: 1,
};

export default function AdminServicesPage() {
  const { authFetch } = useAdminAuth();
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_SERVICE);
  const [featuresText, setFeaturesText] = useState("");
  const [deliverablesText, setDeliverablesText] = useState("");
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    const res = await authFetch("/api/admin/crud/services");
    if (res.ok) {
      const data = await res.json();
      setServices(data.items || []);
    }
  }, [authFetch]);

  useEffect(() => {
    let active = true;
    authFetch("/api/admin/crud/services")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data) setServices(data.items || []);
      });
    return () => {
      active = false;
    };
  }, [authFetch]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        slug: form.slug || slugify(form.title),
        features: featuresText
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
        deliverables: deliverablesText
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
      };
      const res = await authFetch("/api/admin/crud/services", {
        method: editingId ? "PATCH" : "POST",
        body: JSON.stringify(
          editingId ? { id: editingId, ...payload } : payload
        ),
      });
      if (res.ok) {
        setEditingId(null);
        setForm(EMPTY_SERVICE);
        setFeaturesText("");
        setDeliverablesText("");
        await load();
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminShell
      title="Services"
      description="Manage agency service offerings, descriptions, and sort order."
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <form
          onSubmit={handleSave}
          className="lg:col-span-5 space-y-4 rounded-2xl border border-current/10 bg-[#171719]/60 p-6"
        >
          <h2 className="font-display text-lg font-semibold">
            {editingId ? "Edit Service" : "Add Service"}
          </h2>
          <Input
            placeholder="Service Title *"
            required
            value={form.title}
            onChange={(e) =>
              setForm({
                ...form,
                title: e.target.value,
                slug: editingId ? form.slug : slugify(e.target.value),
              })
            }
          />
          <Input
            placeholder="Slug"
            value={form.slug}
            onChange={(e) => setForm({ ...form, slug: e.target.value })}
          />
          <Input
            placeholder="Tagline"
            value={form.tagline}
            onChange={(e) => setForm({ ...form, tagline: e.target.value })}
          />
          <Textarea
            rows={2}
            placeholder="Short Description *"
            required
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <Textarea
            rows={3}
            placeholder="Long Description"
            value={form.longDescription}
            onChange={(e) =>
              setForm({ ...form, longDescription: e.target.value })
            }
          />
          <Textarea
            rows={3}
            placeholder="Features (one per line)"
            value={featuresText}
            onChange={(e) => setFeaturesText(e.target.value)}
          />
          <Textarea
            rows={3}
            placeholder="Deliverables (one per line)"
            value={deliverablesText}
            onChange={(e) => setDeliverablesText(e.target.value)}
          />
          <div className="space-y-2">
            <Input
              placeholder="Cover Image URL"
              value={form.coverImage}
              onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
            />
            <MediaUploader
              folder="services"
              onUploaded={(urls) => {
                if (urls[0]) setForm({ ...form, coverImage: urls[0] });
              }}
            />
          </div>
          <div className="flex items-center justify-between gap-4">
            <Input
              type="number"
              placeholder="Sort Order"
              value={form.sortOrder}
              onChange={(e) =>
                setForm({ ...form, sortOrder: Number(e.target.value) || 1 })
              }
            />
            <label className="flex items-center gap-2 text-xs whitespace-nowrap cursor-pointer">
              <input
                type="checkbox"
                checked={form.published}
                onChange={(e) =>
                  setForm({ ...form, published: e.target.checked })
                }
              />
              Published
            </label>
          </div>
          <Button type="submit" disabled={saving} className="w-full">
            <Plus className="h-4 w-4" />
            {editingId ? "Update Service" : "Save Service"}
          </Button>
        </form>

        <div className="lg:col-span-7 space-y-3">
          {services.map((s) => (
            <div
              key={s.id}
              className="flex items-center justify-between gap-4 rounded-2xl border border-current/10 bg-[#171719]/50 p-5"
            >
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-display font-semibold">{s.title}</h3>
                  <Badge variant={s.published ? "lime" : "dark"}>
                    {s.published ? "Published" : "Hidden"}
                  </Badge>
                </div>
                <p className="mt-1 text-xs text-[#8C8C94]">
                  Order: {s.sortOrder} &bull; /{s.slug}
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setEditingId(s.id);
                    setForm({ ...s });
                    setFeaturesText((s.features || []).join("\n"));
                    setDeliverablesText((s.deliverables || []).join("\n"));
                  }}
                >
                  <Edit3 className="h-3.5 w-3.5" />
                </Button>
                <Button
                  type="button"
                  variant="danger"
                  size="sm"
                  onClick={async () => {
                    if (!window.confirm("Delete this service?")) return;
                    await authFetch(`/api/admin/crud/services?id=${s.id}`, {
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
