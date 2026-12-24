import type { MetadataRoute } from "next";
import { DESKRIPSI_UTAMA } from "@/lib/situs";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Desa Nanggewer, Tasikmalaya",
    short_name: "Nanggewer",
    description: DESKRIPSI_UTAMA,
    lang: "id",
    start_url: "/",
    display: "standalone",
    background_color: "#f5f3e8",
    theme_color: "#143a22",
    icons: [{ src: "/desa/lambang.png", sizes: "any", type: "image/png" }],
  };
}
