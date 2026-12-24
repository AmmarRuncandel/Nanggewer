import { ambil, ambilProfil } from "@/lib/data/publik";
import { Bantuan } from "@/components/situs/Bantuan";
import { DataTerstruktur } from "@/components/situs/DataTerstruktur";
import { KakiSitus } from "@/components/situs/KakiSitus";
import { KepalaSitus } from "@/components/situs/KepalaSitus";
import { kreditTerpakai } from "@/lib/kredit";

export default async function LayoutSitus({ children }: { children: React.ReactNode }) {
  const [profil, faq, kredit] = await Promise.all([ambilProfil(), ambil("faq"), kreditTerpakai()]);
  const layananAktif = Boolean(profil.layanan_warga_aktif);
  const faqTampil = faq.filter((f) => {
    const mode = f.tampil_di ?? (f.tautan?.startsWith("/layanan") ? "layanan" : "keduanya");
    return layananAktif ? mode !== "non-layanan" : mode !== "layanan";
  });

  return (
    <>
      <DataTerstruktur profil={profil} />
      <a href="#isi" className="tombol tombol-padi fixed left-4 top-3 z-60 -translate-y-20 focus:translate-y-0">
        Lewati ke isi
      </a>
      <KepalaSitus nama={profil.nama} kecamatan={profil.kecamatan} layananAktif={layananAktif} />
      <main id="isi" className="flex-1">
        {children}
      </main>
      <KakiSitus profil={profil} layananAktif={layananAktif} adaKredit={kredit.length > 0} />
      {faqTampil.length > 0 && <Bantuan faq={faqTampil} />}
    </>
  );
}
