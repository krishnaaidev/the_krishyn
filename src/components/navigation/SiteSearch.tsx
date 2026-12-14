"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Search, X, ArrowUpRight } from "lucide-react";

interface SearchResult {
  title: string;
  category: string;
  url: string;
}

export function SiteSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!open || query.trim().length < 2) {
      return;
    }
    const controller = new AbortController();
    const timer = setTimeout(() => {
      fetch(`/api/search?q=${encodeURIComponent(query.trim())}`, {
        signal: controller.signal,
      })
        .then((r) => (r.ok ? r.json() : { results: [] }))
        .then((d) => setResults(d.results || []))
        .catch(() => {});
    }, 180);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search site"
        title="Search (Ctrl/Cmd + K)"
        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#F5F3EF] transition-colors hover:border-[#C5F467] hover:text-[#C5F467] cursor-pointer"
      >
        <Search className="h-4 w-4" />
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site search"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[100] flex items-start justify-center bg-[#0B0B0D]/85 px-4 pt-24 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-[#171719] text-[#F5F3EF] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <Search className="h-4 w-4 text-[#C5F467]" />
              <input
                autoFocus
                type="search"
                value={query}
                onChange={(e) => {
                  const val = e.target.value;
                  setQuery(val);
                  if (val.trim().length < 2) setResults([]);
                }}
                placeholder="Search projects, services, designs, blog..."
                className="flex-1 bg-transparent text-sm text-[#F5F3EF] placeholder:text-[#8C8C94] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close search"
                className="rounded-full p-1 text-[#8C8C94] hover:text-[#F5F3EF] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-3">
              {query.trim().length < 2 ? (
                <p className="p-4 text-center text-xs text-[#8C8C94]">
                  Type at least 2 characters to search...
                </p>
              ) : results.length === 0 ? (
                <p className="p-4 text-center text-xs text-[#8C8C94]">
                  No matching results for &ldquo;{query}&rdquo;.
                </p>
              ) : (
                <ul className="space-y-1">
                  {results.map((item, idx) => (
                    <li key={`${item.url}-${idx}`}>
                      <Link
                        href={item.url}
                        onClick={() => setOpen(false)}
                        className="flex items-center justify-between rounded-xl px-4 py-3 text-sm transition-colors hover:bg-white/5"
                      >
                        <div>
                          <p className="font-medium text-[#F5F3EF]">
                            {item.title}
                          </p>
                          <p className="text-[11px] uppercase tracking-wider text-[#C5F467]">
                            {item.category}
                          </p>
                        </div>
                        <ArrowUpRight className="h-4 w-4 text-[#8C8C94]" />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
