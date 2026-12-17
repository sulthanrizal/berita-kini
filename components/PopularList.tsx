import Link from "next/link";
import { Article, detailHref, formatTanggal } from "@/lib/api";

/** Item "Berita Terpopuler": badge nomor + thumbnail + judul + kategori/tanggal */
export function PopularItem({
  article,
  rank,
  withDivider = true,
}: {
  article: Article;
  rank: number;
  withDivider?: boolean;
}) {
  return (
    <Link
      href={detailHref(article)}
      className={`group flex gap-4 py-5 ${withDivider ? "border-b border-divider md:border-b-0 md:border-l md:border-divider md:pl-6 md:first:border-l-0 md:first:pl-0" : ""}`}
    >
      <div className="relative h-20 w-24 shrink-0">
        <div className="h-full w-full overflow-hidden rounded-md bg-surface">
          {article.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={article.image}
              alt={article.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : null}
        </div>
        <span className="absolute -left-2 -top-2 flex h-6 w-6 items-center justify-center rounded-md bg-navy text-xs font-bold text-white">
          {rank}
        </span>
      </div>
      <div className="min-w-0">
        <h3 className="clamp-3 text-sm font-semibold leading-snug text-ink transition-colors group-hover:text-primary">
          {article.title}
        </h3>
        <p className="mt-1.5 text-xs text-ink-3">
          <span className="font-medium text-primary">{article.source}</span>
          <span className="mx-1.5">•</span>
          {formatTanggal(article.date)}
        </p>
      </div>
    </Link>
  );
}

/** Section Berita Terpopuler — dipakai di Home (horizontal) & Detail (sidebar vertikal) */
export default function PopularList({
  articles,
  layout = "row",
}: {
  articles: Article[];
  layout?: "row" | "column";
}) {
  return (
    <div
      className={
        layout === "row"
          ? "grid gap-x-6 md:grid-cols-3"
          : "flex flex-col divide-y divide-divider"
      }
    >
      {articles.slice(0, 3).map((a, i) => (
        <PopularItem
          key={a.link + i}
          article={a}
          rank={i + 1}
          withDivider={layout === "row"}
        />
      ))}
    </div>
  );
}
