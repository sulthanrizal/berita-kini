"use client";

import { useEffect, useState } from "react";

/** Tahun berjalan — dihitung di client agar halaman tetap bisa statis */
export default function FooterYear() {
  const [year, setYear] = useState<number | null>(null);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <>© {year ?? ""} Berita Kini. All Rights Reserved.</>;
}
