import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CATEGORIES, KATEGORI_LABEL, getNews, type Kategori } from "@/lib/api";
import SearchGrid from "@/components/SearchGrid";
import PopularList from "@/components/PopularList";
import SectionTitle from "@/components/SectionTitle";

type Props = { params: Promise<{ kategori: string }> };

export function generateStaticParams() {
  return CATEGORIES.map((k) => ({ kategori: k }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { kategori } = await params;
  const label = KATEGORI_LABEL[kategori as Kategori];
  return { title: label ? `Berita ${label}` : "Berita" };
}

export default async function KategoriPage({ params }: Props) {
  const { kategori } = await params;
  if (!CATEGORIES.includes(kategori as Kategori)) notFound();

  const k = kategori as Kategori;
  const articles = (await getNews(k)).map((a) => ({
    ...a,
    category: KATEGORI_LABEL[k],
  }));

  // Terpopuler per kategori: 3 teratas dari daftar yang sama
  const popular = articles.slice(0, 3);

  return (
    <main>
      {/* Header kategori */}
      <section className="border-b border-divider bg-white">
        <div className="mx-auto max-w-[1280px] px-6 py-10 lg:px-10">
          <p className="text-xs font-medium text-primary">Kategori</p>
          <h1 className="mt-2 text-3xl font-bold text-ink md:text-4xl">
            Berita {KATEGORI_LABEL[k]}
          </h1>
          <p className="mt-2 text-sm text-ink-3">
            {articles.length} berita terbaru dari CNN Indonesia
          </p>
        </div>
      </section>

      {/* Terpopuler kategori */}
      {popular.length > 0 && (
        <section className="mx-auto max-w-[1280px] px-6 pt-12 lg:px-10">
          <SectionTitle>Berita Terpopuler</SectionTitle>
          <div className="mt-4">
            <PopularList articles={popular} layout="row" />
          </div>
        </section>
      )}

      {/* Grid kategori + search + pagination */}
      <SearchGrid
        title={`Berita ${KATEGORI_LABEL[k]}`}
        articles={articles}
      />
    </main>
  );
}
