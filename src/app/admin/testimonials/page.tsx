"use client";

import { useEffect, useState, useCallback } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useAdminAuth } from "@/components/admin/AdminAuthProvider";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/FormControls";
import { Badge } from "@/components/ui/Badge";
import { Plus, Trash2, Edit3 } from "lucide-react";
import type { Testimonial } from "@/types";

export default function AdminTestimonialsPage() {
  const { authFetch } = useAdminAuth();
  const [items, setItems] = useState<Testimonial[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [clientName, setClientName] = useState("");
  const [role, setRole] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [published, setPublished] = useState(true);

  const load = useCallback(async () => {
    const res = await authFetch("/api/admin/crud/testimonials");
    if (res.ok) {
      const data = await res.json();
      setItems(data.items || []);
    }
  }, [authFetch]);

  useEffect(() => {
    let active = true;
    authFetch("/api/admin/crud/testimonials")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data) setItems(data.items || []);
      });
    return () => {
      active = false;
    };
  }, [authFetch]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      clientName,
      role,
      company,
      message,
      photo: "",
      published,
    };
    await authFetch("/api/admin/crud/testimonials", {
      method: editingId ? "PATCH" : "POST",
      body: JSON.stringify(editingId ? { id: editingId, ...payload } : payload),
    });
    setEditingId(null);
    setClientName("");
    setRole("");
    setCompany("");
    setMessage("");
    await load();
  };

  return (
    <AdminShell
      title="Testimonials"
      description="Add authentic, client-approved testimonials only."
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <form
          onSubmit={handleCreate}
          className="lg:col-span-5 space-y-4 rounded-2xl border border-current/10 bg-[#171719]/60 p-6"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold">
              {editingId ? "Edit Testimonial" : "Add Testimonial"}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setClientName("");
                  setRole("");
                  setCompany("");
                  setMessage("");
                }}
                className="text-xs text-[#8C8C94] hover:text-[#F5F3EF]"
              >
                Cancel
              </button>
            )}
          </div>
          <Input
            placeholder="Client Name *"
            required
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
          />
          <Input
            placeholder="Role *"
            required
            value={role}
            onChange={(e) => setRole(e.target.value)}
          />
          <Input
            placeholder="Company"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
          <Textarea
            rows={4}
            placeholder="Testimonial Quote *"
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <label className="flex items-center gap-2 text-xs cursor-pointer">
            <input
              type="checkbox"
              checked={published}
              onChange={(e) => setPublished(e.target.checked)}
            />
            Published
          </label>
          <Button type="submit" className="w-full">
            <Plus className="h-4 w-4" />
            {editingId ? "Update Testimonial" : "Save Testimonial"}
          </Button>
        </form>

        <div className="lg:col-span-7 space-y-3">
          {items.length === 0 ? (
            <div className="rounded-2xl border border-current/10 p-8 text-sm text-[#8C8C94]">
              No testimonials added yet.
            </div>
          ) : (
            items.map((t) => (
              <div
                key={t.id}
                className="flex items-start justify-between gap-4 rounded-2xl border border-current/10 bg-[#171719]/50 p-5"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <h3 className="font-display font-semibold">
                      {t.clientName}
                    </h3>
                    <Badge variant={t.published ? "lime" : "dark"}>
                      {t.published ? "Published" : "Hidden"}
                    </Badge>
                  </div>
                  <p className="text-xs text-[#8C8C94]">
                    {t.role} {t.company ? `at ${t.company}` : ""}
                  </p>
                  <p className="text-sm text-[#F5F3EF]/80">&ldquo;{t.message}&rdquo;</p>
                </div>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setEditingId(t.id);
                      setClientName(t.clientName);
                      setRole(t.role);
                      setCompany(t.company || "");
                      setMessage(t.message);
                      setPublished(Boolean(t.published));
                    }}
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    type="button"
                    variant="danger"
                    size="sm"
                    onClick={async () => {
                      if (!window.confirm("Delete this testimonial?")) return;
                      await authFetch(`/api/admin/crud/testimonials?id=${t.id}`, {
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
