import { getNews, getOtherSource } from "@/lib/api";
import HeroCarousel from "@/components/HeroCarousel";
import PopularList from "@/components/PopularList";
import SearchGrid from "@/components/SearchGrid";
import BannerCarousel from "@/components/BannerCarousel";
import SectionTitle from "@/components/SectionTitle";

export default async function HomePage() {
  // Sumber 1 (utama): CNN Indonesia via API utama; Terpopuler dari CNBC + Tempo (sumber berbeda)
  const [headlines, popularCnbc, popularTempo] = await Promise.all([
    getNews("terbaru"),
    getOtherSource("cnbc-news", "CNBC Indonesia"),
    getOtherSource("tempo-news", "Tempo"),
  ]);

  // Gabungkan dua sumber untuk Terpopuler, ambil 3 teratas (dengan dedup berdasarkan judul)
  const seen = new Set<string>();
  const popular = [...popularCnbc.slice(0, 2), ...popularTempo.slice(0, 2)]
    .filter((a) => {
      const k = a.title.toLowerCase().slice(0, 40);
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    })
    .slice(0, 3);

  return (
    <main>
      <HeroCarousel articles={headlines} />

      {/* Berita Terpopuler */}
      <section className="mx-auto max-w-[1280px] px-6 py-14 lg:px-10">
        <SectionTitle>Berita Terpopuler</SectionTitle>
        <div className="mt-4">
          {popular.length > 0 ? (
            <PopularList articles={popular} layout="row" />
          ) : (
            <p className="py-8 text-sm text-ink-3">Berita populer tidak tersedia.</p>
          )}
        </div>
      </section>

      {/* Rekomendasi Untuk Anda — grid + search + pagination */}
      <SearchGrid title="Rekomendasi Untuk Anda" articles={headlines} />

      {/* Banner promo carousel */}
      <BannerCarousel />
    </main>
  );
}
