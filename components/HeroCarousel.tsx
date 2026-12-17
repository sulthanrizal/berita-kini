"use client";

import { useEffect, useState } from "react";
import { Article, detailHref, formatTanggal } from "@/lib/api";

/** Hero headline carousel: teks kiri + gambar kanan, kontrol ‹ 1 dari N › */
export default function HeroCarousel({ articles }: { articles: Article[] }) {
  const slides = articles.slice(0, 5);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // Auto-advance tiap 6 detik
  useEffect(() => {
    if (paused || slides.length <= 1) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [paused, slides.length]);

  if (slides.length === 0) {
    return (
      <div className="mx-auto max-w-[1280px] px-6 py-16 text-center text-sm text-ink-3 lg:px-10">
        Berita sedang tidak tersedia — coba muat ulang halaman.
      </div>
    );
  }

  const a = slides[index];

  return (
    <section
      className="mx-auto max-w-[1280px] px-6 pt-10 lg:px-10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="grid items-center gap-8 md:grid-cols-2">
        <div key={a.link} className="min-w-0">
          <p className="text-xs font-medium text-primary">Headline</p>
          <a href={detailHref(a)} className="group block">
            <h1 className="clamp-3 mt-3 text-3xl font-bold leading-tight text-ink transition-colors group-hover:text-primary md:text-4xl">
              {a.title}
            </h1>
          </a>
          <p className="clamp-2 mt-4 text-sm leading-relaxed text-ink-2">
            {a.snippet}
          </p>
          <p className="mt-4 flex items-center gap-2 text-xs text-ink-3">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5">
              <rect x="3" y="5" width="18" height="16" rx="2" />
              <path d="M8 3v4M16 3v4M3 10h18" />
            </svg>
            {formatTanggal(a.date)}
          </p>
          <a
            href={detailHref(a)}
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            Baca Selengkapnya
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-3.5 w-3.5">
              <path d="M7 17 17 7M9 7h8v8" />
            </svg>
          </a>
        </div>

        <a href={detailHref(a)} className="block overflow-hidden rounded-xl bg-surface shadow-card">
          {a.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={a.image}
              alt={a.title}
              className="aspect-video h-full w-full object-cover"
            />
          ) : (
            <div className="aspect-video w-full" />
          )}
        </a>
      </div>

      {/* Kontrol ‹ 1 dari 5 › */}
      <div className="mt-8 flex items-center justify-center gap-5 text-sm text-ink-2">
        <button
          aria-label="Sebelumnya"
          onClick={() => setIndex((i) => (i - 1 + slides.length) % slides.length)}
          className="text-ink-3 transition-colors hover:text-primary"
        >
          ‹
        </button>
        <span>
          <span className="font-semibold text-ink">{index + 1}</span>
          <span className="mx-2 text-ink-3">dari</span>
          {slides.length}
        </span>
        <button
          aria-label="Berikutnya"
          onClick={() => setIndex((i) => (i + 1) % slides.length)}
          className="text-ink-3 transition-colors hover:text-primary"
        >
          ›
        </button>
      </div>
    </section>
  );
}
