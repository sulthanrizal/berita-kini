"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CATEGORIES, KATEGORI_LABEL } from "@/lib/api";

export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  // Ikon knot/benang olah — menyerupai logo "Berita Kini" pada desain
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden>
      <path
        d="M14 14c6-6 14-6 20 0s6 14 0 20-14 6-20 0-6-14 0-20Z"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M14 34c6-14 14-14 20-20M34 34c-6-6-14-6-20-20"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

const NAV = [
  { href: "/", label: "Beranda" },
  ...CATEGORIES.map((k) => ({
    href: `/${k}`,
    label: KATEGORI_LABEL[k],
  })),
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || pathname !== "/";

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        solid
          ? "bg-primary text-white shadow-md"
          : "bg-white text-ink shadow-[0_1px_0_#eee]"
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-[1280px] items-center justify-between px-6 lg:px-10">
        <Link href="/" className="flex items-center gap-2.5">
          <LogoMark className={`h-9 w-9 ${solid ? "text-white" : "text-primary"}`} />
          <span className="text-xl font-medium tracking-tight">
            Berita <span className="font-bold">Kini</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-6 text-sm lg:flex">
          {NAV.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`transition-colors hover:opacity-80 ${
                    active ? "font-semibold" : "opacity-90"
                  }`}
                  style={active && !solid ? { color: "var(--color-primary)" } : undefined}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Menu mobile */}
        <details className="relative lg:hidden">
          <summary className="cursor-pointer list-none">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </summary>
          <ul
            className={`absolute right-0 top-12 z-50 w-56 rounded-xl p-2 shadow-lg ${
              solid ? "bg-primary text-white" : "bg-white text-ink"
            }`}
          >
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="block rounded-lg px-3 py-2 hover:bg-black/5">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </details>
      </nav>
    </header>
  );
}
