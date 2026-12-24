import type { Metadata, Viewport } from "next";
import { Gabarito, Hanken_Grotesk } from "next/font/google";
import { Gerak } from "@/components/ui/Gerak";
import { StatusSinyal } from "@/components/ui/StatusSinyal";
import { DESKRIPSI_UTAMA, GAMBAR_BAGIKAN, JUDUL_UTAMA, KATA_KUNCI, NAMA_SITUS, URL_SITUS } from "@/lib/situs";
import "./globals.css";

const gabarito = Gabarito({ subsets: ["latin"], variable: "--font-gabarito" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken" });

const verifikasiGoogle = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
const verifikasiBing = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(URL_SITUS),
  title: {
    default: JUDUL_UTAMA,
    template: "%s | Desa Nanggewer, Tasikmalaya",
  },
  description: DESKRIPSI_UTAMA,
  applicationName: NAMA_SITUS,
  keywords: KATA_KUNCI,
  authors: [{ name: "Pemerintah Desa Nanggewer", url: URL_SITUS }],
  creator: "Pemerintah Desa Nanggewer",
  publisher: "Pemerintah Desa Nanggewer",
  category: "government",
  alternates: { canonical: "/" },
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Desa Nanggewer, Tasikmalaya",
    url: "/",
    title: JUDUL_UTAMA,
    description: DESKRIPSI_UTAMA,
    images: [GAMBAR_BAGIKAN],
  },
  twitter: { card: "summary", title: JUDUL_UTAMA, description: DESKRIPSI_UTAMA, images: [GAMBAR_BAGIKAN.url] },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  verification: {
    google: verifikasiGoogle || undefined,
    other: verifikasiBing ? { "msvalidate.01": verifikasiBing } : undefined,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/desa/ikon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/desa/ikon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/desa/ikon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/desa/ikon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/desa/ikon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/desa/ikon-apple-180.png", sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = { themeColor: "#f5f3e8" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" data-scroll-behavior="smooth" className={`${gabarito.variable} ${hanken.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <Gerak>{children}</Gerak>
        <StatusSinyal />
      </body>
    </html>
  );
}
