import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "Berita Kini — Portal Berita Terkini Indonesia",
    template: "%s | Berita Kini",
  },
  description:
    "Berita Kini — portal berita terkini Indonesia: nasional, internasional, ekonomi, olahraga, teknologi, hiburan, dan gaya hidup.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body className={`${inter.variable} antialiased`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
