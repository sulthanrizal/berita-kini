# Berita Kini 📰

Implementasi desain high-fidelity Figma ["Example Project — Website Berita"](https://www.figma.com/design/8S0WY7A17MxAe08rCha7XN/Example-Project) menjadi website statik — Technical Test Front End Development Magang.

## Stack

- **Next.js 16** (App Router) + **React 19**
- **Tailwind CSS 4** dengan design tokens dari Figma (warna, tipografi Inter, shadow, radius)
- **TypeScript**
- Deploy: **Vercel**

## Fitur

- **Home**: hero headline carousel (‹ 1 dari 5 ›), Berita Terpopuler, Rekomendasi Untuk Anda (grid + pencarian + pagination), banner promo carousel, footer berlangganan
- **Halaman kategori** (8): Terbaru, Nasional, Internasional, Ekonomi, Olahraga, Teknologi, Hiburan, Gaya Hidup
- **Detail berita**: breadcrumb, artikel, komentar (tersimpan di localStorage, bisa dibalas), Berita Terpopuler di sidebar, Berita Terkait
- **Navbar adaptif**: putih saat di atas → solid biru saat scroll (sesuai desain)
- Responsif (desktop/tablet/mobile)

## API

| Peran | API |
|---|---|
| Utama | https://berita-indo-api-next.vercel.app/ (CNN Indonesia, CNBC, Tempo) |
| Backup | https://api-berita-indonesia-iota.vercel.app/ |

Data di-fetch server-side dengan cache 10 menit (`revalidate`). Jika API utama gagal pada suatu kategori, otomatis fallback ke API backup. Digunakan **dua sumber atau lebih**: CNN Indonesia (headline/kategori), CNBC Indonesia + Tempo (Berita Terpopuler).

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build produksi
```

## Struktur

```
app/
  page.tsx           # Home
  [kategori]/        # 8 halaman kategori
  detail/            # Halaman detail berita (?url=&title=&img=...)
components/          # Navbar, Footer, HeroCarousel, SearchGrid, ...
lib/api.ts           # Fetcher API + fallback + normalisasi
```
