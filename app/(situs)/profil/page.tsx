import type { Metadata } from "next";
import Image from "next/image";
import { JudulHalaman } from "@/components/situs/JudulHalaman";
import { ambil, ambilProfil } from "@/lib/data/publik";
import type { Fasilitas } from "@/lib/data/tipe";
import { angka } from "@/lib/format";
import { metaHalaman } from "@/lib/situs";

export const metadata: Metadata = metaHalaman({
  judul: "Profil Desa Nanggewer",
  deskripsi:
    "Sejarah, visi misi, lambang, batas wilayah, luas, dan sarana Desa Nanggewer, Kecamatan Pagerageung, Kabupaten Tasikmalaya, Jawa Barat.",
  jalur: "/profil",
});

const artiLambang = [
  ["Pintu air bendungan", "berwarna biru"],
  ["Pohon aren (enau)", "di tengah perisai"],
  ["Biji dan kembang aren", "mengapit batang pohon"],
  ["Bingkai relief", "berwarna kuning"],
];

export default async function HalamanProfil() {
  const [profil, riwayat, fasilitas] = await Promise.all([
    ambilProfil(), ambil("riwayat_kades"), ambil("fasilitas"),
  ]);
  const sekolah = fasilitas.filter((f) => f.kategori === "Pendidikan");
  const lain = (["Kesehatan", "Ibadah", "Ekonomi"] as Fasilitas["kategori"][])
    .map((k) => ({ kategori: k, isi: fasilitas.filter((f) => f.kategori === k) }))
    .filter((k) => k.isi.length > 0);
  const kampungSekolah = [...new Set(sekolah.map((s) => s.lokasi ?? "Lainnya"))];

  return (
    <>
      <JudulHalaman judul={`${profil.nama}, berdiri sejak ${profil.tahun_berdiri}`}>
        Desa di perbukitan Kecamatan {profil.kecamatan}, Kabupaten {profil.kabupaten}, {profil.provinsi}.
      </JudulHalaman>

      {profil.sejarah && (
        <section id="sejarah" className="wadah grid gap-12 pb-20 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          <div>
            <h2 className="judul-bagian">Asal-usul</h2>
            <div className="mt-6 max-w-[42rem] space-y-5 text-lg leading-relaxed">
              {profil.sejarah.split(/\n{2,}/).map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
            </div>
            <p className="mt-5 text-lumut">Disusun berdasarkan cerita lisan para orang tua.</p>
          </div>
          <aside className="self-start rounded-panel bg-gading p-7">
            <Image src="/desa/lambang.png" alt="Lambang Desa Nanggewer" width={412} height={502} className="mx-auto h-56 w-auto" />
            <h3 className="mt-6 text-2xl">{profil.motto}</h3>
            {profil.arti_motto && <p className="mt-1 text-lumut">{profil.arti_motto}</p>}
            <ul className="mt-5 divide-y divide-garis border-t border-garis">
              {artiLambang.map(([apa, di]) => (
                <li key={apa} className="py-2.5"><span className="font-medium">{apa}</span> <span className="text-lumut">{di}</span></li>
              ))}
            </ul>
          </aside>
        </section>
      )}

      {(profil.visi || profil.misi.length > 0) && (
        <section id="visi-misi" className="bg-jerami py-18 md:py-24">
          <div className="wadah grid gap-10 lg:grid-cols-2 lg:gap-16">
            {profil.visi && <div><h2 className="judul-bagian">Visi</h2><p className="mt-4 text-xl leading-relaxed">{profil.visi}</p></div>}
            {profil.misi.length > 0 && (
              <div>
                <h2 className="judul-bagian">Misi</h2>
                <ol className="mt-4 list-decimal space-y-3 pl-6 marker:font-semibold marker:text-daun-tua">
                  {profil.misi.map((m) => <li key={m}>{m}</li>)}
                </ol>
              </div>
            )}
          </div>
        </section>
      )}

      {riwayat.length > 0 && (
        <section id="kepala-desa" className="bg-hutan py-18 text-tulang md:py-24">
          <div className="wadah">
            <h2 className="judul-bagian">Kuwu dan kepala desa dari masa ke masa</h2>
            <ol className="mt-10 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
              {riwayat.map((r) => (
                <li key={r.id} className={`border-t py-4 ${r.selesai ? "border-tulang/25" : "border-padi"}`}>
                  <span className={`tabular-nums ${r.selesai ? "text-tulang/75" : "text-padi"}`}>
                    {r.selesai === String(r.mulai) ? r.mulai : `${r.mulai} sampai ${r.selesai ?? "sekarang"}`}
                  </span>
                  <span className="mt-1 block font-judul text-xl font-semibold">{r.nama}</span>
                  {r.keterangan && <span className="block text-tulang/75">{r.keterangan}</span>}
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      <section id="wilayah" className="wadah grid gap-12 py-18 md:py-26 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        {profil.peta_url && (
          <a href={profil.peta_url} target="_blank" rel="noopener noreferrer" className="block self-start overflow-hidden rounded-panel border border-garis">
            <Image src={profil.peta_url} alt="Peta wilayah Desa Nanggewer. Buka gambar ukuran penuh" width={1358} height={1417} sizes="(min-width: 1024px) 55vw, 100vw" className="w-full" />
          </a>
        )}
        <div>
          <h2 className="judul-bagian">Wilayah</h2>
          <p className="mt-4 text-lg">
            Luas desa {angka(profil.luas_ha)} hektare, sebagian besar berupa permukiman, sawah, serta kebun dan hutan. Bentang alamnya berbukit-bukit dan dilalui aliran sungai.
          </p>
          <dl className="mt-6 divide-y divide-garis border-y border-garis">
            {[
              ["Utara", profil.batas_utara], ["Timur", profil.batas_timur],
              ["Selatan", profil.batas_selatan], ["Barat", profil.batas_barat],
              ["Ketinggian", profil.ketinggian_mdpl && `± ${angka(profil.ketinggian_mdpl)} mdpl`],
              ["Suhu harian", profil.suhu], ["Curah hujan", profil.curah_hujan],
              ["Ke ibu kota kecamatan", profil.jarak_kecamatan],
              ["Ke ibu kota kabupaten", profil.jarak_kabupaten],
              ["Ke ibu kota provinsi", profil.jarak_provinsi],
            ].map(([k, v]) => v && (
              <div key={k} className="grid grid-cols-[2fr_3fr] sm:grid-cols-[10rem_1fr] gap-4 py-2.5"><dt className="text-lumut">{k}</dt><dd className="font-medium">{v}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      {fasilitas.length > 0 && (
        <section id="sarana" className="bg-pasir py-18 md:py-24">
          <div className="wadah">
            <h2 className="judul-bagian">Sarana desa</h2>
            <div className="mt-8 grid gap-10 md:grid-cols-3">
              {lain.map((k) => (
                <div key={k.kategori}>
                  <h3 className="text-xl">{k.kategori}</h3>
                  <ul className="mt-3 divide-y divide-[#d0ceb8] border-t border-[#d0ceb8]">
                    {k.isi.map((f) => (
                      <li key={f.id} className="flex justify-between gap-4 py-2.5"><span>{f.nama}</span><span className="font-semibold tabular-nums">{angka(f.jumlah)} {f.satuan === "orang" ? "orang" : ""}</span></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            {sekolah.length > 0 && (
              <>
                <h3 className="mt-14 text-xl">Sekolah di tiap kampung</h3>
                <div className="mt-4 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-5">
                  {kampungSekolah.map((k) => (
                    <div key={k}>
                      <h4 className="font-semibold text-daun-tua">{k}</h4>
                      <ul className="mt-1.5 space-y-1">{sekolah.filter((s) => (s.lokasi ?? "Lainnya") === k).map((s) => <li key={s.id}>{s.nama}</li>)}</ul>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      )}
    </>
  );
}
