"use client";

import { useEffect, useState } from "react";

const SLIDES = [
  {
    title: "Petualangan Edukatif bersama Malang Mbois City Tour!",
    desc: "Jelajahi museum, taman, dan kampung kota bersama tur edukatif keliling Malang.",
    tags: ["Museum Brawijaya", "Kebun Binatang", "Kampung Kota"],
    from: "#2bc48a",
    to: "#1fae9d",
  },
  {
    title: "Festival Kuliner Nusantara 2027",
    desc: "Sajikan 100 kuliner legendaris dari 34 provinsi dalam satu venue.",
    tags: ["Kuliner", "Wisata", " Budaya"],
    from: "#f2994a",
    to: "#e5653b",
  },
  {
    title: "Diskon Bundling Internet + Streaming",
    desc: "Hemat hingga 40% untuk paket internet rumah dan langganan streaming favoritmu.",
    tags: ["Promo", "Digital", "Hemat"],
    from: "#1b87f5",
    to: "#2255c4",
  },
];

/** Banner promo carousel dengan dots — menyerupai panel hijau pada desain */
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
                key={t}
                className={`flex h-24 w-40 items-end rounded-xl bg-white/15 p-3 text-xs font-medium backdrop-blur ${
                  i % 2 ? "translate-y-4" : ""
                }`}
              >
                {t}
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
