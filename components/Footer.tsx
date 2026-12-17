import Link from "next/link";
import { LogoMark } from "@/components/Navbar";
import FooterYear from "@/components/FooterYear";
import { CATEGORIES, KATEGORI_LABEL } from "@/lib/api";

const BANTUAN = ["Kontak Kami", "Laporan Pembajakan", "Kebijakan"];

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-6 py-14 md:grid-cols-2 lg:grid-cols-4 lg:px-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2.5">
            <LogoMark className="h-10 w-10" color="#FFFFFF" />
            <span className="text-2xl font-medium">
              Berita <span className="font-bold">Kini</span>
            </span>
          </div>
          <p className="mt-4 text-sm opacity-80">
            <FooterYear />
          </p>
          <p className="mt-8 font-semibold">Ikuti Kami</p>
          <div className="mt-3 flex gap-3">
            {[
              /* YouTube */
              <svg key="yt" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M23 12s0-3.85-.49-5.69a2.9 2.9 0 0 0-2.05-2.05C18.62 3.75 12 3.75 12 3.75s-6.62 0-8.46.51A2.9 2.9 0 0 0 1.49 6.3C1 8.15 1 12 1 12s0 3.85.49 5.69a2.9 2.9 0 0 0 2.05 2.05c1.84.51 8.46.51 8.46.51s6.62 0 8.46-.51a2.9 2.9 0 0 0 2.05-2.05C23 15.85 23 12 23 12ZM9.75 15.5v-7l6 3.5-6 3.5Z"/></svg>,
              /* Instagram */
              <svg key="ig" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="0.5" fill="currentColor"/></svg>,
              /* Facebook */
              <svg key="fb" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M24 12a12 12 0 1 0-13.88 11.85v-8.38H7.08V12h3.04V9.36c0-3 1.79-4.67 4.53-4.67 1.31 0 2.68.23 2.68.23v2.95H15.8c-1.49 0-1.95.92-1.95 1.87V12h3.32l-.53 3.47h-2.79v8.38A12 12 0 0 0 24 12Z"/></svg>,
            ].map((icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Media sosial"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 transition-colors hover:bg-white/20"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* Telusuri */}
        <div>
          <p className="text-lg font-semibold">Telusuri</p>
          <ul className="mt-4 space-y-3 text-sm opacity-90">
            <li><Link href="/" className="hover:underline">Beranda</Link></li>
            {CATEGORIES.map((k) => (
              <li key={k}>
                <Link href={`/${k}`} className="hover:underline">
                  {KATEGORI_LABEL[k]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Bantuan */}
        <div>
          <p className="text-lg font-semibold">Bantuan</p>
          <ul className="mt-4 space-y-3 text-sm opacity-90">
            {BANTUAN.map((b) => (
              <li key={b}>
                <a href="#" className="hover:underline">{b}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <p className="text-lg font-semibold">Berlangganan Berita Terbaru</p>
          <form className="mt-4 flex overflow-hidden rounded-lg bg-white p-1" action="#" onSubmit={undefined}>
            <input
              type="email"
              required
              placeholder="Masukan email"
              className="w-full bg-transparent px-3 text-sm text-ink outline-none placeholder:text-ink-3"
            />
            <button
              type="submit"
              aria-label="Berlangganan"
              className="flex h-9 w-11 shrink-0 items-center justify-center rounded-md bg-primary text-white transition-colors hover:bg-primary-dark"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4"><path d="m2 21 21-9L2 3v7l15 2-15 2v7Z"/></svg>
            </button>
          </form>
        </div>
      </div>
    </footer>
  );
}
