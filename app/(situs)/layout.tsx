import { ambil, ambilProfil } from "@/lib/data/publik";
import { Bantuan } from "@/components/situs/Bantuan";
import { KakiSitus } from "@/components/situs/KakiSitus";
import { KepalaSitus } from "@/components/situs/KepalaSitus";

export default async function LayoutSitus({ children }: { children: React.ReactNode }) {
  const [profil, faq] = await Promise.all([ambilProfil(), ambil("faq")]);

  return (
    <>
      <a href="#isi" className="tombol tombol-padi fixed left-4 top-3 z-60 -translate-y-20 focus:translate-y-0">
        Lewati ke isi
      </a>
      <KepalaSitus nama={profil.nama} kecamatan={profil.kecamatan} />
      <main id="isi" className="flex-1">
        {children}
      </main>
      <KakiSitus profil={profil} />
      {faq.length > 0 && <Bantuan faq={faq} />}
    </>
  );
}
