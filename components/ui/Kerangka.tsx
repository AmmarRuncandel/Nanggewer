/** Kotak penanda isi yang sedang dimuat. Berkedip pelan; diam bila pengguna memilih mengurangi gerak. */
export function Kerangka({ className = "" }: { className?: string }) {
  return <div aria-hidden className={`rounded-xl bg-pasir motion-safe:animate-pulse ${className}`} />;
}

export function KerangkaTeks({ baris = 3, className = "" }: { baris?: number; className?: string }) {
  return (
    <div aria-hidden className={`grid gap-2.5 ${className}`}>
      {Array.from({ length: baris }, (_, i) => (
        <Kerangka key={i} className={`h-4 ${i === baris - 1 ? "w-2/3" : "w-full"}`} />
      ))}
    </div>
  );
}

/** Pembungkus untuk pembaca layar: mengumumkan "memuat" sekali, bukan setiap kotak. */
export function SedangMemuat({ children, label = "Memuat halaman" }: { children: React.ReactNode; label?: string }) {
  return (
    <div role="status" aria-live="polite" aria-busy="true">
      <span className="sr-only">{label}</span>
      {children}
    </div>
  );
}
