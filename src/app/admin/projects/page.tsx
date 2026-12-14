"use client";

import { useEffect, useState, useCallback } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useAdminAuth } from "@/components/admin/AdminAuthProvider";
import { MediaUploader } from "@/components/admin/MediaUploader";
import { Button } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/FormControls";
import { Badge } from "@/components/ui/Badge";
import { slugify } from "@/lib/utils/cn";
import { Plus, Trash2, Edit3, Loader2 } from "lucide-react";
import type { Project, ProjectCategory, ProjectType } from "@/types";

const EMPTY_PROJECT: Omit<Project, "id" | "createdAt" | "updatedAt"> = {
  title: "",
  slug: "",
  category: "Development",
  year: new Date().getFullYear().toString(),
  shortDescription: "",
  description: "",
  problemStatement: "",
  objectives: [],
  creativeApproach: "",
  process: "",
  outcome: "",
  coverImage: "/images/project-dev.svg",
  gallery: [],
  technologies: [],
  liveUrl: "",
  githubUrl: "",
  projectType: "Completed",
  isDemo: false,
  featured: false,
  published: true,
};

export default function AdminProjectsPage() {
  const { authFetch } = useAdminAuth();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_PROJECT);
  const [techInput, setTechInput] = useState("");
  const [galleryInput, setGalleryInput] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  const loadProjects = useCallback(async () => {
    const res = await authFetch("/api/admin/crud/projects");
    if (res.ok) {
      const data = await res.json();
      setProjects(data.items || []);
    }
    setLoading(false);
  }, [authFetch]);

  useEffect(() => {
    let active = true;
    authFetch("/api/admin/crud/projects")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data) setProjects(data.items || []);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [authFetch]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      const payload = {
        ...form,
        slug: form.slug || slugify(form.title),
        technologies: techInput
          ? techInput
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean)
          : form.technologies,
        gallery: galleryInput
          ? galleryInput
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean)
          : form.gallery,
      };

      const res = await authFetch("/api/admin/crud/projects", {
        method: editingId ? "PATCH" : "POST",
        body: JSON.stringify(
          editingId ? { id: editingId, ...payload } : payload
        ),
      });

      if (res.ok) {
        setMessage(editingId ? "Project updated." : "Project created.");
        setEditingId(null);
        setForm(EMPTY_PROJECT);
        setTechInput("");
        setGalleryInput("");
        await loadProjects();
      } else {
        setMessage("Failed to save project.");
      }
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (p: Project) => {
    setEditingId(p.id);
    setForm({
      title: p.title,
      slug: p.slug,
      category: p.category,
      year: p.year,
      shortDescription: p.shortDescription,
      description: p.description,
      problemStatement: p.problemStatement || "",
      objectives: p.objectives || [],
      creativeApproach: p.creativeApproach || "",
      process: p.process || "",
      outcome: p.outcome || "",
      coverImage: p.coverImage,
      gallery: p.gallery || [],
      technologies: p.technologies || [],
      liveUrl: p.liveUrl || "",
      githubUrl: p.githubUrl || "",
      projectType: p.projectType,
      isDemo: Boolean(p.isDemo),
      featured: Boolean(p.featured),
      published: Boolean(p.published),
    });
    setTechInput((p.technologies || []).join(", "));
    setGalleryInput((p.gallery || []).join(", "));
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this project permanently?")) return;
    const res = await authFetch(`/api/admin/crud/projects?id=${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      await loadProjects();
    }
  };

  return (
    <AdminShell
      title="Projects & Case Studies"
      description="Create, edit, publish, and organize portfolio projects."
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Form */}
        <form
          onSubmit={handleSave}
          className="lg:col-span-5 space-y-4 rounded-2xl border border-current/10 bg-[#171719]/60 p-6"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold">
              {editingId ? "Edit Project" : "New Project"}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setForm(EMPTY_PROJECT);
                  setTechInput("");
                  setGalleryInput("");
                }}
                className="text-xs text-[#8C8C94] hover:text-[#F5F3EF]"
              >
                Cancel Edit
              </button>
            )}
          </div>

          {message && (
            <p className="rounded-lg bg-[#C5F467]/15 px-3 py-2 text-xs text-[#C5F467]">
              {message}
            </p>
          )}

          <Input
            placeholder="Project Title *"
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
            placeholder="URL Slug"
            value={form.slug}
            onChange={(e) => setForm({ ...form, slug: e.target.value })}
          />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Select
              value={form.category}
              onChange={(e) =>
                setForm({ ...form, category: e.target.value as ProjectCategory })
              }
            >
              {(["Development", "AI", "Design", "Photography", "Film"] as const).map(
                (c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                )
              )}
            </Select>

            <Select
              value={form.projectType}
              onChange={(e) =>
                setForm({ ...form, projectType: e.target.value as ProjectType })
              }
            >
              {(
                [
                  "Completed",
                  "Client",
                  "Personal",
                  "Experimental",
                  "In Progress",
                  "Sample Demo",
                ] as const
              ).map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </Select>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Input
              placeholder="Year (e.g. 2026)"
              value={form.year}
              onChange={(e) => setForm({ ...form, year: e.target.value })}
            />
            <Input
              placeholder="Technologies (comma-separated)"
              value={techInput}
              onChange={(e) => setTechInput(e.target.value)}
            />
          </div>

          <Textarea
            rows={2}
            placeholder="Short Description *"
            required
            value={form.shortDescription}
            onChange={(e) =>
              setForm({ ...form, shortDescription: e.target.value })
            }
          />
          <Textarea
            rows={4}
            placeholder="Full Case Study Overview *"
            required
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <Textarea
            rows={2}
            placeholder="Problem Statement (optional)"
            value={form.problemStatement}
            onChange={(e) =>
              setForm({ ...form, problemStatement: e.target.value })
            }
          />
          <Textarea
            rows={2}
            placeholder="Outcome (optional)"
            value={form.outcome}
            onChange={(e) => setForm({ ...form, outcome: e.target.value })}
          />

          <div className="space-y-2">
            <Input
              placeholder="Cover Image URL *"
              required
              value={form.coverImage}
              onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
            />
            <MediaUploader
              folder="projects"
              onUploaded={(urls) => {
                if (urls[0]) setForm({ ...form, coverImage: urls[0] });
              }}
            />
          </div>

          <div className="space-y-2">
            <Input
              placeholder="Gallery Image URLs (comma-separated)"
              value={galleryInput}
              onChange={(e) => setGalleryInput(e.target.value)}
            />
            <MediaUploader
              folder="projects"
              multiple
              onUploaded={(urls) => {
                const combined = [
                  ...galleryInput
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean),
                  ...urls,
                ];
                setGalleryInput(combined.join(", "));
              }}
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Input
              placeholder="Live URL (optional)"
              value={form.liveUrl}
              onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
            />
            <Input
              placeholder="GitHub URL (optional)"
              value={form.githubUrl}
              onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
            />
          </div>

          <div className="flex flex-wrap gap-5 pt-1 text-xs">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.published}
                onChange={(e) =>
                  setForm({ ...form, published: e.target.checked })
                }
              />
              Published
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) =>
                  setForm({ ...form, featured: e.target.checked })
                }
              />
              Featured
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.isDemo}
                onChange={(e) => setForm({ ...form, isDemo: e.target.checked })}
              />
              Sample Demo
            </label>
          </div>

          <Button type="submit" disabled={saving} className="w-full">
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Plus className="h-4 w-4" />
            )}
            {editingId ? "Update Project" : "Create Project"}
          </Button>
        </form>

        {/* List */}
        <div className="lg:col-span-7 space-y-4">
          <h2 className="font-display text-lg font-semibold">
            Existing Projects ({projects.length})
          </h2>
          {loading ? (
            <p className="text-sm text-[#8C8C94]">Loading projects...</p>
          ) : projects.length === 0 ? (
            <div className="rounded-2xl border border-current/10 p-8 text-sm text-[#8C8C94]">
              No Firestore projects yet. Public pages currently display default
              sample projects until you create your first project here.
            </div>
          ) : (
            <div className="space-y-3">
              {projects.map((p) => (
                <div
                  key={p.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-current/10 bg-[#171719]/50 p-5 sm:flex-row sm:items-center"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display font-semibold">{p.title}</h3>
                      <Badge variant={p.published ? "lime" : "dark"}>
                        {p.published ? "Published" : "Draft"}
                      </Badge>
                      {p.featured && <Badge variant="default">Featured</Badge>}
                    </div>
                    <p className="text-xs text-[#8C8C94]">
                      {p.category} &bull; {p.projectType} &bull; {p.year}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(p)}
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      Edit
                    </Button>
                    <Button
                      type="button"
                      variant="danger"
                      size="sm"
                      onClick={() => handleDelete(p.id)}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AdminShell>
  );
}
