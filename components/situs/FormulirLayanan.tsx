"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, LoaderCircle, Search } from "lucide-react";
import { type FormEvent, type ReactNode, startTransition, useActionState, useState } from "react";
import { Kolom } from "@/components/ui/Kolom";
import type { LayananSurat } from "@/lib/data/tipe";
import { rupiah, tanggal } from "@/lib/format";
import { bacaIsian } from "@/lib/isian-surat";
import { ajukanSurat, cekPbb, kirimPengaduan, lacakTiket, type HasilKirim } from "@/lib/layanan/aksi";

/** Memanggil aksi tanpa mengosongkan isian saat ada galat. */
const kirim = (aksi: (f: FormData) => void) => (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  const data = new FormData(e.currentTarget);
  startTransition(() => aksi(data));
};

function TombolKirim({ proses, children, className = "tombol-utama" }: { proses: boolean; children: ReactNode; className?: string }) {
  return (
    <button type="submit" disabled={proses} className={`tombol ${className}`}>
      {proses && <LoaderCircle aria-hidden className="size-5 animate-spin" />}
      {children}
    </button>
  );
}

function Galat({ pesan }: { pesan?: string }) {
  return (
    <div role="alert">
      {pesan && <p className="rounded-xl border border-bahaya/40 bg-bahaya/8 px-4 py-3 text-bahaya">{pesan}</p>}
    </div>
  );
}

/** Tidak terlihat manusia; bot yang mengisinya akan ditolak. */
const Jebakan = () => (
  <input type="text" name="situs_web" tabIndex={-1} autoComplete="off" aria-hidden className="absolute left-0 top-0 size-px opacity-0" />
);

function Terkirim({ kode, judul, isi, ulang }: { kode: string; judul: string; isi: string; ulang: () => void }) {
  const [disalin, setDisalin] = useState(false);
  const salin = async () => {
    await navigator.clipboard.writeText(kode);
    setDisalin(true);
  };
  return (
    <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} role="status" className="rounded-panel bg-hutan p-7 text-tulang">
      <h3 className="text-2xl">{judul}</h3>
      <p className="mt-2 text-tulang/85">{isi}</p>
      <div className="mt-5 flex flex-wrap items-center gap-4">
        <code className="font-judul text-3xl font-semibold tracking-wide text-padi">{kode}</code>
        <button type="button" onClick={salin} className="tombol border border-tulang/40 hover:bg-tulang/10">
          {disalin ? <Check aria-hidden className="size-5" /> : <Copy aria-hidden className="size-5" />}
          {disalin ? "Disalin" : "Salin kode"}
        </button>
      </div>
      <button type="button" onClick={ulang} className="mt-6 min-h-11 font-semibold underline decoration-padi decoration-2 underline-offset-4">
        Kirim yang lain
      </button>
    </motion.div>
  );
}

const atribut = (id: string, hasil: HasilKirim) => {
  const galat = Boolean(hasil.kolom?.[id.split("-")[1]]);
  return { id, "aria-invalid": galat, "aria-describedby": galat ? `${id}-info` : undefined };
};

export function FormSurat(props: { layanan: LayananSurat[]; kampung: string[] }) {
  const [sesi, setSesi] = useState(0);
  return <IsiSurat key={sesi} {...props} ulang={() => setSesi((n) => n + 1)} />;
}

function IsiSurat({ layanan, kampung, ulang }: { layanan: LayananSurat[]; kampung: string[]; ulang: () => void }) {
  const [hasil, aksi, proses] = useActionState(ajukanSurat, {});
  // Yang disimpan id-nya, agar isian ikut berubah bila daftar jenis surat diperbarui.
  const [dipilihId, setDipilihId] = useState(layanan[0]?.id);
  const jenis = layanan.find((l) => l.id === dipilihId) ?? layanan[0];

  if (hasil.kode) {
    return (
      <Terkirim
        kode={hasil.kode}
        ulang={ulang}
        judul="Permohonan terkirim"
        isi="Simpan kode ini untuk mengecek status. Petugas akan menghubungi Anda lewat WhatsApp."
      />
    );
  }

  return (
    <form onSubmit={kirim(aksi)} noValidate className="relative space-y-7">
      <fieldset>
        <legend className="mb-3 font-medium">Jenis surat</legend>
        <div className="grid gap-2">
          {layanan.map((l) => {
            const dipilih = l.id === jenis?.id;
            return (
              <label
                key={l.id}
                className={`cursor-pointer rounded-2xl border px-4 py-3.5 transition-colors ${
                  dipilih ? "border-daun bg-pucuk" : "border-garis bg-gading hover:border-daun"
                }`}
              >
                <span className="flex items-start gap-3">
                  <input type="radio" name="jenis" value={l.nama} checked={dipilih} onChange={() => setDipilihId(l.id)} className="mt-0.5 size-5 shrink-0 accent-daun" />
                  <span>
                    <span className="block font-semibold">{l.nama}</span>
                    <span className="text-[0.9375rem] text-lumut">{l.deskripsi}</span>
                  </span>
                </span>
                <AnimatePresence initial={false}>
                  {dipilih && l.persyaratan.length > 0 && (
                    <motion.span initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="block overflow-hidden">
                      <span className="block pl-8 pt-3 text-[0.9375rem]">
                        <strong className="font-semibold">Siapkan:</strong> {l.persyaratan.join("; ")}.
                      </span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <Kolom id="surat-nama" label="Nama lengkap" galat={hasil.kolom?.nama}>
          <input {...atribut("surat-nama", hasil)} name="nama" autoComplete="name" maxLength={120} className="isian" />
        </Kolom>
        <Kolom id="surat-nik" label="NIK" galat={hasil.kolom?.nik}>
          <input {...atribut("surat-nik", hasil)} name="nik" inputMode="numeric" autoComplete="off" maxLength={19} className="isian tabular-nums" />
        </Kolom>
        <Kolom id="surat-whatsapp" label="Nomor WhatsApp" galat={hasil.kolom?.whatsapp}>
          <input {...atribut("surat-whatsapp", hasil)} name="whatsapp" type="tel" autoComplete="tel" maxLength={20} className="isian tabular-nums" />
        </Kolom>
        <div className="grid grid-cols-[1fr_4.25rem_4.25rem] gap-3">
          <Kolom id="surat-kampung" label="Kampung" galat={hasil.kolom?.kampung}>
            <select {...atribut("surat-kampung", hasil)} name="kampung" defaultValue="" className="isian">
              <option value="" disabled>Pilih</option>
              {kampung.map((k) => <option key={k}>{k}</option>)}
            </select>
          </Kolom>
          <Kolom id="surat-rt" label="RT">
            <input id="surat-rt" name="rt" inputMode="numeric" maxLength={3} className="isian" />
          </Kolom>
          <Kolom id="surat-rw" label="RW">
            <input id="surat-rw" name="rw" inputMode="numeric" maxLength={3} className="isian" />
          </Kolom>
        </div>
        {/* Berganti sesuai jenis surat; kuncinya membuat isian lama dikosongkan. */}
        {bacaIsian(jenis?.isian).map((i, n) => {
          const id = `surat-x${n}`;
          const nama = `isian:${i.label}`;
          return (
            <Kolom key={`${jenis.id}-${i.label}`} id={id} label={i.label} opsional={!i.wajib} galat={hasil.kolom?.[`x${n}`]}>
              {i.pilihan.length > 0 ? (
                <select {...atribut(id, hasil)} name={nama} defaultValue="" className="isian">
                  <option value="" disabled={i.wajib}>Pilih</option>
                  {i.pilihan.map((p) => <option key={p}>{p}</option>)}
                </select>
              ) : (
                <input
                  {...atribut(id, hasil)}
                  name={nama}
                  type={i.tipe === "tanggal" ? "date" : "text"}
                  inputMode={i.tipe === "nik" || i.tipe === "angka" ? "numeric" : undefined}
                  autoComplete="off"
                  maxLength={i.tipe === "nik" ? 19 : 200}
                  className="isian"
                />
              )}
            </Kolom>
          );
        })}
        <Kolom id="surat-keperluan" label="Keperluan" galat={hasil.kolom?.keperluan} className="sm:col-span-2">
          <textarea {...atribut("surat-keperluan", hasil)} name="keperluan" rows={3} maxLength={1000} placeholder="Misalnya: persyaratan beasiswa sekolah" className="isian" />
        </Kolom>
      </div>

      <Jebakan />
      <Galat pesan={hasil.galat} />
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <TombolKirim proses={proses}>Kirim permohonan</TombolKirim>
        <p className="max-w-sm text-sm text-lumut">Data Anda hanya bisa dibaca petugas desa dan dipakai untuk membuat surat ini.</p>
      </div>
    </form>
  );
}

const topikAduan = [
  "Jalan dan bangunan", "Air bersih dan irigasi", "Pelayanan kantor desa",
  "Kebersihan lingkungan", "Keamanan", "Bantuan sosial", "Saran",
];

const LAINNYA = "lainnya";

export function FormPengaduan() {
  const [sesi, setSesi] = useState(0);
  return <IsiPengaduan key={sesi} ulang={() => setSesi((n) => n + 1)} />;
}

function IsiPengaduan({ ulang }: { ulang: () => void }) {
  const [hasil, aksi, proses] = useActionState(kirimPengaduan, {});
  const [kategori, setKategori] = useState(topikAduan[0]);

  if (hasil.kode) {
    return <Terkirim kode={hasil.kode} ulang={ulang} judul="Pengaduan terkirim" isi="Simpan kode ini untuk melihat tanggapan pemerintah desa." />;
  }

  return (
    <form onSubmit={kirim(aksi)} noValidate className="relative grid gap-5 sm:grid-cols-2">
      <Kolom id="aduan-kategori" label="Tentang">
        <select id="aduan-kategori" name="kategori" value={kategori} onChange={(e) => setKategori(e.target.value)} className="isian">
          {topikAduan.map((k) => <option key={k}>{k}</option>)}
          <option value={LAINNYA}>Lainnya (tulis sendiri)</option>
        </select>
      </Kolom>
      <Kolom id="aduan-lokasi" label="Lokasi" galat={hasil.kolom?.lokasi}>
        <input {...atribut("aduan-lokasi", hasil)} name="lokasi" maxLength={200} placeholder="Kampung, RT, atau patokan" className="isian" />
      </Kolom>
      {kategori === LAINNYA && (
        <Kolom id="aduan-lain" label="Jenis pengaduan Anda" galat={hasil.kolom?.lain} className="sm:col-span-2">
          <input {...atribut("aduan-lain", hasil)} name="kategori_lain" maxLength={80} placeholder="Misalnya: lampu jalan mati" className="isian" />
        </Kolom>
      )}
      <Kolom id="aduan-isi" label="Apa yang terjadi?" galat={hasil.kolom?.isi} className="sm:col-span-2">
        <textarea {...atribut("aduan-isi", hasil)} name="isi" rows={5} maxLength={3000} className="isian" />
      </Kolom>
      <Kolom id="aduan-nama" label="Nama" opsional>
        <input id="aduan-nama" name="nama" autoComplete="name" maxLength={120} className="isian" />
      </Kolom>
      <Kolom id="aduan-whatsapp" label="WhatsApp" opsional galat={hasil.kolom?.whatsapp}>
        <input {...atribut("aduan-whatsapp", hasil)} name="whatsapp" type="tel" autoComplete="tel" maxLength={20} className="isian tabular-nums" />
      </Kolom>
      <Jebakan />
      <div className="space-y-5 sm:col-span-2">
        <Galat pesan={hasil.galat} />
        <TombolKirim proses={proses}>Kirim pengaduan</TombolKirim>
      </div>
    </form>
  );
}

export function FormLacak() {
  const [hasil, aksi, proses] = useActionState(lacakTiket, {});
  return (
    <div>
      <form onSubmit={kirim(aksi)} className="flex flex-wrap items-end gap-3">
        <Kolom id="lacak-kode" label="Kode permohonan atau pengaduan" className="min-w-60 flex-1">
          <input id="lacak-kode" name="kode" autoComplete="off" autoCapitalize="characters" maxLength={14} placeholder="SRT-0123456789" className="isian uppercase tabular-nums" />
        </Kolom>
        <TombolKirim proses={proses} className="tombol-padi">
          {!proses && <Search aria-hidden className="size-5" />}
          Lacak
        </TombolKirim>
      </form>
      <div aria-live="polite">
        {hasil.galat && <p className="mt-5">{hasil.galat}</p>}
        {hasil.tiket && (
          <motion.div key={hasil.tiket.dibuat_pada} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-5 rounded-2xl bg-gading p-5 text-tinta">
            <p className="font-judul text-2xl font-semibold">{hasil.tiket.status}</p>
            <p className="mt-1">{hasil.tiket.perihal}, dikirim {tanggal(hasil.tiket.dibuat_pada)}</p>
            {hasil.tiket.catatan && <p className="mt-3 border-l-4 border-padi pl-4">{hasil.tiket.catatan}</p>}
          </motion.div>
        )}
      </div>
    </div>
  );
}

export function FormPbb() {
  const [hasil, aksi, proses] = useActionState(cekPbb, {});
  return (
    <div>
      <form onSubmit={kirim(aksi)} className="flex flex-wrap items-end gap-3">
        <Kolom id="pbb-nop" label="Nomor Objek Pajak (NOP)" className="min-w-60 flex-1">
          <input id="pbb-nop" name="nop" inputMode="numeric" autoComplete="off" maxLength={26} placeholder="18 angka, diawali 32.06" className="isian tabular-nums" />
        </Kolom>
        <TombolKirim proses={proses}>
          {!proses && <Search aria-hidden className="size-5" />}
          Cek tagihan
        </TombolKirim>
      </form>
      <div aria-live="polite">
        {hasil.galat && <p className="mt-5">{hasil.galat}</p>}
        {hasil.tagihan && (
          <ul className="mt-5 divide-y divide-garis rounded-2xl border border-garis bg-gading px-5">
            {hasil.tagihan.map((t) => (
              <li key={t.tahun} className="flex flex-wrap items-center justify-between gap-3 py-4">
                <span>
                  <span className="block font-semibold">Tahun {t.tahun}</span>
                  <span className="text-lumut">{t.nama}{t.kampung && `, ${t.kampung}`}</span>
                </span>
                <span className="text-right">
                  <span className="block font-semibold tabular-nums">{rupiah(t.jumlah)}</span>
                  <span className={t.lunas ? "text-daun-tua" : "text-bahaya"}>{t.lunas ? "Lunas" : "Belum lunas"}</span>
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
