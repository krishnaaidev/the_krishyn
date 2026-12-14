"use client";

import { useEffect, useState, useCallback } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useAdminAuth } from "@/components/admin/AdminAuthProvider";
import { MediaUploader } from "@/components/admin/MediaUploader";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/FormControls";
import { Badge } from "@/components/ui/Badge";
import { slugify, formatDate } from "@/lib/utils/cn";
import { Plus, Trash2, Edit3, Loader2 } from "lucide-react";
import type { BlogPost } from "@/types";

const EMPTY_BLOG: Omit<BlogPost, "id" | "createdAt" | "updatedAt"> = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  coverImage: "/images/og-cover.svg",
  category: "Engineering & AI",
  tags: [],
  author: "Suman Krishna",
  featured: false,
  published: true,
};

export default function AdminBlogPage() {
  const { authFetch } = useAdminAuth();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_BLOG);
  const [tagsInput, setTagsInput] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  const load = useCallback(async () => {
    const res = await authFetch("/api/admin/crud/blogs");
    if (res.ok) {
      const data = await res.json();
      setPosts(data.items || []);
    }
    setLoading(false);
  }, [authFetch]);

  useEffect(() => {
    let active = true;
    authFetch("/api/admin/crud/blogs")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data) setPosts(data.items || []);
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
        tags: tagsInput
          ? tagsInput
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean)
          : form.tags,
      };
      const res = await authFetch("/api/admin/crud/blogs", {
        method: editingId ? "PATCH" : "POST",
        body: JSON.stringify(
          editingId ? { id: editingId, ...payload } : payload
        ),
      });
      if (res.ok) {
        setMessage(editingId ? "Article updated." : "Article published.");
        setEditingId(null);
        setForm(EMPTY_BLOG);
        setTagsInput("");
        await load();
      } else {
        setMessage("Failed to save article.");
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminShell
      title="Blog & Journal"
      description="Write, edit, publish, and manage articles for /blog."
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <form
          onSubmit={handleSave}
          className="lg:col-span-5 space-y-4 rounded-2xl border border-current/10 bg-[#171719]/60 p-6"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold">
              {editingId ? "Edit Article" : "New Article"}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setForm(EMPTY_BLOG);
                  setTagsInput("");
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
            placeholder="Article Title *"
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
            <Input
              placeholder="Category *"
              required
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            />
            <Input
              placeholder="Author"
              value={form.author}
              onChange={(e) => setForm({ ...form, author: e.target.value })}
            />
          </div>
          <Input
            placeholder="Tags (comma-separated)"
            value={tagsInput}
            onChange={(e) => setTagsInput(e.target.value)}
          />
          <Textarea
            rows={2}
            placeholder="Short Excerpt *"
            required
            value={form.excerpt}
            onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
          />
          <Textarea
            rows={7}
            placeholder="Full Article Content *"
            required
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
          />
          <div className="space-y-2">
            <Input
              placeholder="Cover Image URL"
              value={form.coverImage}
              onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
            />
            <MediaUploader
              folder="site"
              onUploaded={(urls) => {
                if (urls[0]) setForm({ ...form, coverImage: urls[0] });
              }}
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
          </div>
          <Button type="submit" disabled={saving} className="w-full">
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Plus className="h-4 w-4" />
            )}
            {editingId ? "Update Article" : "Publish Article"}
          </Button>
        </form>

        <div className="lg:col-span-7 space-y-3">
          <h2 className="font-display text-lg font-semibold">
            Articles ({posts.length})
          </h2>
          {loading ? (
            <p className="text-sm text-[#8C8C94]">Loading articles...</p>
          ) : posts.length === 0 ? (
            <div className="rounded-2xl border border-current/10 p-8 text-sm text-[#8C8C94]">
              No blog articles yet. Write your first article on the left!
            </div>
          ) : (
            posts.map((post) => (
              <div
                key={post.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-current/10 bg-[#171719]/50 p-5 sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display font-semibold">{post.title}</h3>
                    <Badge variant={post.published ? "lime" : "dark"}>
                      {post.published ? "Published" : "Draft"}
                    </Badge>
                  </div>
                  <p className="text-xs text-[#8C8C94]">
                    {post.category} &bull; {formatDate(post.createdAt)}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setEditingId(post.id);
                      setForm({
                        title: post.title,
                        slug: post.slug,
                        excerpt: post.excerpt,
                        content: post.content,
                        coverImage: post.coverImage || "",
                        category: post.category,
                        tags: post.tags || [],
                        author: post.author || "Suman Krishna",
                        featured: Boolean(post.featured),
                        published: Boolean(post.published),
                      });
                      setTagsInput((post.tags || []).join(", "));
                    }}
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                    Edit
                  </Button>
                  <Button
                    type="button"
                    variant="danger"
                    size="sm"
                    onClick={async () => {
                      if (!window.confirm("Delete this article?")) return;
                      await authFetch(`/api/admin/crud/blogs?id=${post.id}`, {
                        method: "DELETE",
                      });
                      await load();
                    }}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </AdminShell>
  );
}
