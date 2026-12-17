import Link from "next/link";
import { Article, detailHref, formatTanggal } from "@/lib/api";

/** Card berita untuk grid "Rekomendasi Untuk Anda" & "Berita Terkait" */
export default function NewsCard({ article }: { article: Article }) {
  return (
    <Link
      href={detailHref(article)}
      className="group flex flex-col gap-3"
      title={article.title}
    >
      <div className="aspect-video w-full overflow-hidden rounded-lg bg-surface">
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
      <h3 className="clamp-3 font-semibold leading-snug text-ink transition-colors group-hover:text-primary">
        {article.title}
      </h3>
      <p className="text-xs text-ink-3">
        <span className="font-medium text-primary">{article.source}</span>
        <span className="mx-2">•</span>
        {formatTanggal(article.date)}
      </p>
    </Link>
  );
}
