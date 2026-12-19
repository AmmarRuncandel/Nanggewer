import type { Metadata, Viewport } from "next";
import { Gabarito, Hanken_Grotesk } from "next/font/google";
import { Gerak } from "@/components/ui/Gerak";
import "./globals.css";

const gabarito = Gabarito({ subsets: ["latin"], variable: "--font-gabarito" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken" });

export const metadata: Metadata = {
  title: {
    default: "Desa Nanggewer, Kecamatan Pagerageung, Tasikmalaya",
    template: "%s | Desa Nanggewer",
  },
  description:
    "Situs resmi Pemerintah Desa Nanggewer, Kecamatan Pagerageung, Kabupaten Tasikmalaya: layanan surat, pengaduan, data penduduk, pemerintahan, wisata, dan UMKM desa.",
  icons: { icon: "/desa/lambang.png" },
};

export const viewport: Viewport = { themeColor: "#f5f3e8" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" data-scroll-behavior="smooth" className={`${gabarito.variable} ${hanken.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <Gerak>{children}</Gerak>
      </body>
    </html>
  );
}
