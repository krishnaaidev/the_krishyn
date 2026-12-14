"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useAdminAuth } from "@/components/admin/AdminAuthProvider";
import { Input, Select } from "@/components/ui/FormControls";
import { Badge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils/cn";
import { SERVICE_FORM_OPTIONS } from "@/config/site";
import { X, ExternalLink } from "lucide-react";
import type { Enquiry, EnquiryStatus } from "@/types";

const STATUS_OPTIONS: EnquiryStatus[] = [
  "pending",
  "contacted",
  "in_progress",
  "completed",
  "archived",
];

export default function AdminEnquiriesPage() {
  const { authFetch } = useAdminAuth();
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [search, setSearch] = useState("");
  const [serviceFilter, setServiceFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selected, setSelected] = useState<Enquiry | null>(null);

  const load = useCallback(async () => {
    const res = await authFetch("/api/admin/crud/enquiries");
    if (res.ok) {
      const data = await res.json();
      setEnquiries(data.items || []);
    }
  }, [authFetch]);

  useEffect(() => {
    let active = true;
    authFetch("/api/admin/crud/enquiries")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data) setEnquiries(data.items || []);
      });
    return () => {
      active = false;
    };
  }, [authFetch]);

  const filtered = useMemo(() => {
    return enquiries.filter((item) => {
      if (serviceFilter !== "All" && item.service !== serviceFilter)
        return false;
      if (statusFilter !== "All" && item.status !== statusFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        if (
          !item.name.toLowerCase().includes(q) &&
          !item.email.toLowerCase().includes(q)
        ) {
          return false;
        }
      }
      return true;
    });
  }, [enquiries, search, serviceFilter, statusFilter]);

  const updateStatus = async (id: string, status: EnquiryStatus) => {
    await authFetch("/api/admin/crud/enquiries", {
      method: "PATCH",
      body: JSON.stringify({ id, status }),
    });
    if (selected?.id === id) setSelected({ ...selected, status });
    await load();
  };

  return (
    <AdminShell
      title="Project Enquiries"
      description="Search, filter, inspect, and update client enquiry statuses."
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Input
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Select
            value={serviceFilter}
            onChange={(e) => setServiceFilter(e.target.value)}
          >
            <option value="All">All Services</option>
            {SERVICE_FORM_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </Select>
          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>
            {STATUS_OPTIONS.map((st) => (
              <option key={st} value={st}>
                {st.replace("_", " ")}
              </option>
            ))}
          </Select>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-current/10 p-10 text-center text-sm text-[#8C8C94]">
            No enquiries match your current filters.
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-current/10 bg-[#171719]/50 p-5 sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelected(item)}
                      className="font-display text-base font-semibold hover:text-[#C5F467] cursor-pointer text-left"
                    >
                      {item.name}
                    </button>
                    <Badge
                      variant={item.status === "pending" ? "lime" : "default"}
                    >
                      {item.status.replace("_", " ")}
                    </Badge>
                  </div>
                  <p className="text-xs text-[#8C8C94]">
                    {item.email} &bull; {item.service} &bull;{" "}
                    {formatDate(item.createdAt)}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Select
                    value={item.status}
                    onChange={(e) =>
                      updateStatus(item.id, e.target.value as EnquiryStatus)
                    }
                    className="py-2 text-xs w-36"
                  >
                    {STATUS_OPTIONS.map((st) => (
                      <option key={st} value={st}>
                        {st.replace("_", " ")}
                      </option>
                    ))}
                  </Select>
                  <button
                    type="button"
                    onClick={() => setSelected(item)}
                    className="rounded-lg border border-current/15 px-3 py-2 text-xs font-semibold hover:border-[#C5F467] cursor-pointer"
                  >
                    Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-xl rounded-3xl border border-white/15 bg-[#171719] p-6 sm:p-8 text-[#F5F3EF] space-y-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#C5F467]">
                  {selected.service}
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold">
                  {selected.name}
                </h2>
                <p className="text-xs text-[#8C8C94]">{selected.email}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-full border border-white/15 p-2 hover:border-[#C5F467]"
                aria-label="Close details"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl bg-[#0B0B0D] p-3">
                <span className="text-[#8C8C94]">Company</span>
                <p className="mt-1 font-medium">{selected.company || "—"}</p>
              </div>
              <div className="rounded-xl bg-[#0B0B0D] p-3">
                <span className="text-[#8C8C94]">Budget</span>
                <p className="mt-1 font-medium">{selected.budget || "—"}</p>
              </div>
              <div className="rounded-xl bg-[#0B0B0D] p-3">
                <span className="text-[#8C8C94]">Timeline</span>
                <p className="mt-1 font-medium">{selected.timeline || "—"}</p>
              </div>
              <div className="rounded-xl bg-[#0B0B0D] p-3">
                <span className="text-[#8C8C94]">Received</span>
                <p className="mt-1 font-medium">
                  {formatDate(selected.createdAt)}
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-[#0B0B0D] p-4 space-y-2">
              <span className="text-xs text-[#8C8C94]">Description</span>
              <p className="text-sm leading-relaxed whitespace-pre-wrap">
                {selected.description}
              </p>
            </div>

            {selected.referenceUrl && (
              <a
                href={selected.referenceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C5F467] hover:underline"
              >
                Reference Link
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      )}
    </AdminShell>
  );
}
