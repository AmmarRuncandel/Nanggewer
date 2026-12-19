const angkaId = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 1 });
const rupiahId = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});
const tanggalId = new Intl.DateTimeFormat("id-ID", { dateStyle: "long", timeZone: "Asia/Jakarta" });

export const angka = (n: number) => angkaId.format(n);
export const rupiah = (n: number) => rupiahId.format(n);
export const tanggal = (iso: string) => tanggalId.format(new Date(iso));
export const persen = (bagian: number, total: number) => (total > 0 ? (bagian / total) * 100 : 0);

/** "0812-3456 789" menjadi "628123456789". Mengembalikan "" bila tidak valid. */
export function nomorWa(masukan: string | null | undefined): string {
  let n = (masukan ?? "").replace(/\D/g, "");
  if (n.startsWith("0")) n = `62${n.slice(1)}`;
  else if (n.startsWith("8")) n = `62${n}`;
  return /^62\d{8,13}$/.test(n) ? n : "";
}

export const tautanWa = (nomor: string, pesan: string) =>
  `https://wa.me/${nomorWa(nomor)}?text=${encodeURIComponent(pesan)}`;

export function keSlug(judul: string): string {
  return judul
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/, "");
}
