"use client";

import { useMemo, useState } from "react";
import { Article } from "@/lib/api";
import NewsCard from "@/components/NewsCard";
import Pagination, { usePaged } from "@/components/Pagination";

const PER_PAGE = 8;

/** Section "Rekomendasi Untuk Anda": heading + search + grid 4 kolom + pagination */
export default function SearchGrid({
  title,
  articles,
}: {
  title: string;
  articles: Article[];
}) {
  const [query, setQuery] = useState("");
  const { page, totalPages, paged, total, setPage } = usePaged(
    articles,
    PER_PAGE,
    query,
    (a) => a.title
  );

  const from = total === 0 ? 0 : (page - 1) * PER_PAGE + 1;
  const to = Math.min(page * PER_PAGE, total);

  return (
    <section className="mx-auto max-w-[1280px] px-6 py-10 lg:px-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="section-bar text-xl font-bold text-ink md:text-2xl">
          {title}
        </h2>
        <label className="relative block w-full max-w-xs">
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Cari disini..."
            className="h-11 w-full rounded-lg border border-divider bg-white px-4 pr-10 text-sm text-ink outline-none transition-colors placeholder:text-ink-3 focus:border-primary"
          />
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-3"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
        </label>
      </div>

      {paged.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {paged.map((a, i) => (
            <NewsCard key={a.link + i} article={a} />
          ))}
        </div>
      ) : (
        <p className="py-16 text-center text-sm text-ink-3">
          Tidak ada berita yang cocok dengan pencarian &ldquo;{query}&rdquo;.
        </p>
      )}

      <div className="mt-10 flex flex-col items-center justify-between gap-4 md:flex-row">
        <p className="text-sm text-ink-2">
          Showing {from} to {to} of {total} results
        </p>
        <Pagination page={page} totalPages={totalPages} onChange={setPage} />
      </div>
    </section>
  );
}
