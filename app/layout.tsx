import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "./components/SiteHeader";
import { SiteFooter } from "./components/SiteFooter";
import { VillageAssistant } from "./components/VillageAssistant";

export const metadata: Metadata = {
  title: "Portal Resmi Desa Nanggewer | Layanan Mandiri & Informasi Publik",
  description:
    "Website resmi Pemerintah Desa Nanggewer — pusat informasi desa, transparansi APBDes, statistik kependudukan, lapak UMKM, dan layanan administrasi mandiri warga.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-secondary/40 selection:text-foreground">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <VillageAssistant />
      </body>
    </html>
  );
}
