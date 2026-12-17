"use client";

import { useState } from "react";

/** Pagination ala desain: "Showing x to y of z results" + Previous/[n]/…/Next */
export default function Pagination({
  page,
  totalPages,
  onChange,
}: {
  page: number;
  totalPages: number;
  onChange: (p: number) => void;
}) {
  if (totalPages <= 1) return null;

  // Susun daftar halaman: 1 … sekitar(page) … terakhir
  const pages: (number | "…")[] = [];
  const push = (v: number | "…") => pages.push(v);
  push(1);
  if (page > 3) push("…");
  for (let p = Math.max(2, page - 1); p <= Math.min(totalPages - 1, page + 1); p++) push(p);
  if (page < totalPages - 2) push("…");
  if (totalPages > 1) push(totalPages);

  const btn =
    "flex h-9 min-w-9 items-center justify-center rounded-lg px-2 text-sm transition-colors";

  return (
    <div className="flex items-center justify-center gap-2">
      <button
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        className={`${btn} gap-1.5 text-ink-2 hover:text-primary disabled:opacity-40`}
      >
        <span aria-hidden>←</span> Previous
      </button>

      {pages.map((p, i) =>
        p === "…" ? (
          <span key={`dots-${i}`} className="px-1 text-ink-3">…</span>
        ) : (
          <button
            key={p}
            onClick={() => onChange(p)}
            aria-current={p === page ? "page" : undefined}
            className={`${btn} ${
              p === page
                ? "bg-primary font-semibold text-white"
                : "text-ink-2 hover:text-primary"
            }`}
          >
            {p}
          </button>
        )
      )}

      <button
        onClick={() => onChange(page + 1)}
        disabled={page === totalPages}
        className={`${btn} gap-1.5 text-ink-2 hover:text-primary disabled:opacity-40`}
      >
        Next <span aria-hidden>→</span>
      </button>
    </div>
  );
}

/** Hook kecil untuk grid + search + pagination (dipakai SearchGrid) */
export function usePaged<T>(items: T[], perPage: number, query: string, match: (t: T) => string) {
  const [page, setPage] = useState(1);
  const filtered = query.trim()
    ? items.filter((it) =>
        match(it).toLowerCase().includes(query.trim().toLowerCase())
      )
    : items;
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const safePage = Math.min(page, totalPages);
  const paged = filtered.slice((safePage - 1) * perPage, safePage * perPage);
  return { page: safePage, totalPages, paged, total: filtered.length, setPage };
}
