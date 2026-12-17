"use client";

import { useEffect, useState } from "react";

type Tag = { label: string; img: string };

const SLIDES: {
  title: string;
  desc: string;
  tags: Tag[];
  from: string;
  to: string;
}[] = [
  {
    title: "Petualangan Edukatif bersama Malang Mbois City Tour!",
    desc: "Jelajahi museum, taman, dan kampung kota bersama tur edukatif keliling Malang.",
    tags: [
      { label: "Museum Brawijaya", img: "https://picsum.photos/seed/museum-brawijaya/320/240" },
      { label: "Kebun Binatang", img: "https://picsum.photos/seed/kebun-binatang/320/240" },
      { label: "Kampung Kota", img: "https://picsum.photos/seed/kampung-kota/320/240" },
    ],
    from: "#2bc48a",
    to: "#1fae9d",
  },
  {
    title: "Festival Kuliner Nusantara 2027",
    desc: "Sajikan 100 kuliner legendaris dari 34 provinsi dalam satu venue.",
    tags: [
      { label: "Kuliner Legendaris", img: "https://picsum.photos/seed/kuliner/320/240" },
      { label: "Wisata Rasa", img: "https://picsum.photos/seed/wisata-rasa/320/240" },
      { label: "Budaya", img: "https://picsum.photos/seed/budaya/320/240" },
    ],
    from: "#f2994a",
    to: "#e5653b",
  },
  {
    title: "Diskon Bundling Internet + Streaming",
    desc: "Hemat hingga 40% untuk paket internet rumah dan langganan streaming favoritmu.",
    tags: [
      { label: "Internet Rumah", img: "https://picsum.photos/seed/internet/320/240" },
      { label: "Streaming", img: "https://picsum.photos/seed/streaming/320/240" },
      { label: "Hemat 40%", img: "https://picsum.photos/seed/promo/320/240" },
    ],
    from: "#1b87f5",
    to: "#2255c4",
  },
];

/** Banner promo carousel dengan foto + dots — menyerupai panel hijau pada desain */
export default function BannerCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), 7000);
    return () => clearInterval(t);
  }, []);

  const s = SLIDES[index];

  return (
    <section className="mx-auto max-w-[1280px] px-6 pb-16 lg:px-10">
      <div
        className="relative overflow-hidden rounded-card p-10 text-white transition-colors duration-500 md:p-14"
        style={{ background: `linear-gradient(120deg, ${s.from}, ${s.to})` }}
      >
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold leading-tight md:text-4xl">
              {s.title}
            </h2>
            <p className="mt-4 max-w-sm text-sm opacity-90">{s.desc}</p>
          </div>
          <div className="hidden justify-end gap-4 md:flex">
            {s.tags.map((t, i) => (
              <span
                key={t.label}
                className={`relative block h-28 w-44 overflow-hidden rounded-xl shadow-lg ${
                  i % 2 ? "translate-y-4" : ""
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={t.img}
                  alt={t.label}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-3 pb-2 pt-6 text-xs font-medium">
                  {t.label}
                </span>
              </span>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="mt-10 flex justify-center gap-2">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              aria-label={`Banner ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all ${
                i === index ? "w-6 bg-white" : "w-2 bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
