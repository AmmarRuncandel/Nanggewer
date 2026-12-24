import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Desa Nanggewer, Kecamatan Pagerageung, Kabupaten Tasikmalaya";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const lambang = await readFile(join(process.cwd(), "public/desa/lambang.png"));
  const src = `data:image/png;base64,${lambang.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", alignItems: "center", gap: 56,
          padding: "0 88px", background: "#f5f3e8", color: "#143a22",
          borderBottom: "24px solid #2f7a3e",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" width={240} height={240} style={{ objectFit: "contain" }} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 34, color: "#536051" }}>Situs Resmi Pemerintah Desa</div>
          <div style={{ fontSize: 96, fontWeight: 700, lineHeight: 1.05, marginTop: 8 }}>Desa Nanggewer</div>
          <div style={{ fontSize: 38, marginTop: 18, color: "#235f30" }}>Kecamatan Pagerageung</div>
          <div style={{ fontSize: 38, color: "#235f30" }}>Kabupaten Tasikmalaya, Jawa Barat</div>
        </div>
      </div>
    ),
    size,
  );
}
