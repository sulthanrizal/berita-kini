import Link from "next/link";
import { formatTanggal, getNews, type Kategori } from "@/lib/api";
import Comments from "@/components/Comments";
import PopularList from "@/components/PopularList";
import SectionTitle from "@/components/SectionTitle";
import NewsCard from "@/components/NewsCard";

const CAT_TO_SLUG: Record<string, Kategori> = {
  Terbaru: "terbaru",
  Nasional: "nasional",
  Internasional: "internasional",
  Ekonomi: "ekonomi",
  Olahraga: "olahraga",
  Teknologi: "teknologi",
  Hiburan: "hiburan",
  "Gaya Hidup": "gaya-hidup",
};

function first(v: string | string[] | undefined): string {
  return Array.isArray(v) ? v[0] ?? "" : v ?? "";
}

export default async function DetailContent({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const url = first(sp.url);
  const title = first(sp.title);
  const img = first(sp.img);
  const date = first(sp.date);
  const cat = first(sp.cat);
  const snip = first(sp.snip);
  const src = first(sp.src) || "CNN Indonesia";

  if (!url || !title) {
    return (
      <main className="mx-auto max-w-[1280px] px-6 py-24 text-center lg:px-10">
        <p className="text-lg font-semibold text-ink">Berita tidak ditemukan</p>
        <p className="mt-2 text-sm text-ink-3">
          Link berita tidak valid atau sudah kedaluwarsa.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-white hover:bg-primary-dark"
        >
          Kembali ke Beranda
        </Link>
      </main>
    );
  }

  const kategori = (cat && CAT_TO_SLUG[cat]) || "terbaru";
  const related = (await getNews(kategori))
    .filter((a) => a.link !== url)
    .slice(0, 3);
  const popular = (await getNews("terbaru")).slice(0, 3);

  const host = (() => {
    try {
      return new URL(url).hostname.replace(/^www\./, "");
    } catch {
      return src;
    }
  })();

  return (
    <main className="bg-white">
      {/* Breadcrumb */}
      <nav className="mx-auto max-w-[1280px] px-6 pt-6 lg:px-10">
        <ol className="flex items-center gap-2 text-xs text-ink-3">
          <li>
            <Link href="/" className="flex items-center gap-1 hover:text-primary">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5">
                <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1V10Z" />
              </svg>
              Beranda
            </Link>
          </li>
          <li aria-hidden>›</li>
          {cat ? (
            <>
              <li>
                <Link href={`/${kategori}`} className="hover:text-primary">{cat}</Link>
              </li>
              <li aria-hidden>›</li>
            </>
          ) : null}
          <li className="text-ink-2">Detail</li>
        </ol>
      </nav>

      <div className="mx-auto grid max-w-[1280px] gap-12 px-6 py-10 lg:grid-cols-[1fr_320px] lg:px-10">
        {/* Artikel */}
        <article>
          <h1 className="text-3xl font-bold leading-tight text-ink md:text-[40px]">
            {title}
          </h1>
          <p className="mt-4 text-sm">
            <span className="font-medium text-primary">{cat || src}</span>
            {date ? (
              <>
                <span className="mx-2 text-ink-3">•</span>
                <span className="text-ink-3">{formatTanggal(date)}</span>
              </>
            ) : null}
          </p>

          {img ? (
            <figure className="mt-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img}
                alt={title}
                className="aspect-video w-full rounded-xl object-cover"
              />
              <figcaption className="mt-3 text-xs text-ink-3">
                Gambar: {host}
              </figcaption>
            </figure>
          ) : null}

          <div className="mt-8 space-y-5 leading-relaxed text-ink-2">
            <p className="text-base">{snip || "Ringkasan berita tidak tersedia."}</p>
            <p className="text-base">
              Selengkapnya tentang berita ini dapat dibaca langsung pada sumber
              aslinya. Klik tombol di bawah untuk membuka artikel lengkap di{" "}
              <span className="font-medium text-ink">{host}</span>.
            </p>
          </div>

          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-primary-dark"
          >
            Baca artikel lengkap di {src}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-4 w-4">
              <path d="M7 17 17 7M9 7h8v8" />
            </svg>
          </a>

          {/* Komentar */}
          <Comments articleUrl={url} />
        </article>

        {/* Sidebar */}
        <aside>
          <SectionTitle>Berita Terpopuler</SectionTitle>
          <div className="mt-2">
            <PopularList articles={popular} layout="column" />
          </div>
        </aside>
      </div>

      {/* Berita Terkait */}
      <section className="mx-auto max-w-[1280px] px-6 pb-16 lg:px-10">
        <div className="flex items-center justify-between">
          <SectionTitle>Berita Terkait</SectionTitle>
          <Link
            href={`/${kategori}`}
            className="rounded-lg border border-primary/40 px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary/5"
          >
            Lihat Semua
          </Link>
        </div>
        {related.length > 0 ? (
          <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((a, i) => (
              <NewsCard key={a.link + i} article={{ ...a, category: cat }} />
            ))}
          </div>
        ) : (
          <p className="mt-8 text-sm text-ink-3">Berita terkait tidak tersedia.</p>
        )}
      </section>
    </main>
  );
}
