// API layer — primary: berita-indo-api-next (satyawikananda)
// fallback: api-berita-indonesia (renomureza)
export type Article = {
  title: string;
  link: string;
  snippet: string;
  date: string; // ISO string
  image: string;
  source: string; // "CNN Indonesia" | "CNBC Indonesia" | ...
  category: string;
};

const API1 = "https://berita-indo-api-next.vercel.app/api";
const API2 = "https://api-berita-indonesia-iota.vercel.app";

export const CATEGORIES = [
  "terbaru",
  "nasional",
  "internasional",
  "ekonomi",
  "olahraga",
  "teknologi",
  "hiburan",
  "gaya-hidup",
] as const;

export type Kategori = (typeof CATEGORIES)[number];

export const KATEGORI_LABEL: Record<Kategori, string> = {
  terbaru: "Terbaru",
  nasional: "Nasional",
  internasional: "Internasional",
  ekonomi: "Ekonomi",
  olahraga: "Olahraga",
  teknologi: "Teknologi",
  hiburan: "Hiburan",
  "gaya-hidup": "Gaya Hidup",
};

// API1: CNN Indonesia sebagai sumber utama per kategori
const API1_PATH: Record<Kategori, string> = {
  terbaru: "cnn-news",
  nasional: "cnn-news/nasional",
  internasional: "cnn-news/internasional",
  ekonomi: "cnn-news/ekonomi",
  olahraga: "cnn-news/olahraga",
  teknologi: "cnn-news/teknologi",
  hiburan: "cnn-news/hiburan",
  "gaya-hidup": "cnn-news/gaya-hidup",
};

// API2: backup — CNN Indonesia juga, path beda format
const API2_PATH: Record<Kategori, string> = {
  terbaru: "cnn/terbaru",
  nasional: "cnn/nasional",
  internasional: "cnn/internasional",
  ekonomi: "cnn/ekonomi",
  olahraga: "cnn/olahraga",
  teknologi: "cnn/teknologi",
  hiburan: "cnn/hiburan",
  "gaya-hidup": "cnn/gayaHidup",
};

const REVALIDATE = 600; // cache 10 menit

async function getJson(url: string): Promise<unknown> {
  const res = await fetch(url, { next: { revalidate: REVALIDATE } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function fromApi1(json: any): Article[] {
  const rows = Array.isArray(json?.data) ? json.data : [];
  return rows
    .filter((r: Record<string, unknown>) => r?.title && r?.link)
    .map((r: Record<string, any>) => ({
      title: String(r.title),
      link: String(r.link),
      snippet: String(r.contentSnippet ?? ""),
      date: String(r.isoDate ?? ""),
      image: String(r.image?.large || r.image?.small || ""),
      source: "CNN Indonesia",
      category: "",
    }));
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function fromApi2(json: any): Article[] {
  const posts = Array.isArray(json?.data?.posts) ? json.data.posts : [];
  return posts
    .filter((r: Record<string, unknown>) => r?.title && r?.link)
    .map((r: Record<string, any>) => ({
      title: String(r.title),
      link: String(r.link),
      snippet: String(r.description ?? ""),
      date: String(r.pubDate ?? ""),
      image: String(r.thumbnail ?? ""),
      source: "CNN Indonesia",
      category: "",
    }));
}

/** Ambil berita satu kategori: API utama dulu, gagal → API backup. */
export async function getNews(kategori: Kategori): Promise<Article[]> {
  try {
    return fromApi1(await getJson(`${API1}/${API1_PATH[kategori]}`));
  } catch {
    /* fallback di bawah */
  }
  try {
    return fromApi2(await getJson(`${API2}/${API2_PATH[kategori]}/`));
  } catch {
    return [];
  }
}

/** Ambil berita dari sumber lain (API1) untuk section Terpopuler. */
export async function getOtherSource(path: string, source: string): Promise<Article[]> {
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const json: any = await getJson(`${API1}/${path}`);
    const rows = Array.isArray(json?.data) ? json.data : [];
    return rows
      .filter((r: Record<string, unknown>) => r?.title && r?.link)
      .map((r: Record<string, any>) => ({
        title: String(r.title),
        link: String(r.link),
        snippet: String(r.contentSnippet ?? ""),
        date: String(r.isoDate ?? ""),
        image: String(r.image?.large || r.image?.small || ""),
        source,
        category: "",
      }));
  } catch {
    return [];
  }
}

/** Format tanggal ke bahasa Indonesia, mis. "22 Januari 2024" */
export function formatTanggal(iso: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return "";
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(d);
}

/** Buat URL halaman detail dari sebuah artikel */
export function detailHref(a: Article): string {
  const p = new URLSearchParams({
    url: a.link,
    title: a.title,
    img: a.image,
    date: a.date,
    cat: a.category || "",
    snip: a.snippet,
    src: a.source,
  });
  return `/detail?${p.toString()}`;
}
