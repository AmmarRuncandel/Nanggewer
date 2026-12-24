"use client";

/** Cadangan terakhir bila tata letak utama sendiri yang gagal. Harus memuat <html> dan gaya sendiri. */
export default function GalatGlobal({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="id">
      <body style={{ margin: 0, background: "#f5f3e8", color: "#18291d", fontFamily: "system-ui, sans-serif" }}>
        <main style={{ maxWidth: 560, margin: "0 auto", padding: "20vh 24px", lineHeight: 1.6 }}>
          <p style={{ fontSize: 72, fontWeight: 700, margin: 0, color: "#dda81a" }}>500</p>
          <h1 style={{ color: "#143a22", margin: "8px 0" }}>Situs sedang bermasalah</h1>
          <p>Terjadi gangguan saat memuat situs Desa Nanggewer. Coba muat ulang beberapa saat lagi.</p>
          <button
            type="button"
            onClick={() => retry()}
            style={{ marginTop: 12, padding: "12px 20px", border: 0, borderRadius: 12, background: "#2f7a3e", color: "#fbfaf3", fontWeight: 600, fontSize: 16, cursor: "pointer" }}
          >
            Coba lagi
          </button>
        </main>
      </body>
    </html>
  );
}
