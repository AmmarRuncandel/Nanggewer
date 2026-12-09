"use client";

import { useState } from "react";
import {
  FileText,
  Receipt,
  MessageSquareWarning,
  CheckCircle2,
  Search,
  Store,
  Phone,
} from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { umkmItems, villageInfo } from "../data/desa";

export default function LayananPage() {
  const [nik, setNik] = useState("");
  const [nama, setNama] = useState("");
  const [wa, setWa] = useState("");
  const [jenisSurat, setJenisSurat] = useState("Surat Keterangan Domisili");
  const [keperluan, setKeperluan] = useState("");
  const [suratSubmitted, setSuratSubmitted] = useState<string | null>(null);

  const [nopQuery, setNopQuery] = useState("");
  const [pbbResult, setPbbResult] = useState<{
    nop: string;
    name: string;
    dusun: string;
    amount: string;
    status: "Lunas" | "Belum Lunas";
  } | null>(null);

  const [aduanNama, setAduanNama] = useState("");
  const [aduanKategori, setAduanKategori] = useState("Infrastruktur & Jalan");
  const [aduanIsi, setAduanIsi] = useState("");
  const [ticketCode, setTicketCode] = useState<string | null>(null);

  const handleSuratSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    setSuratSubmitted(`REG-NGW-2026-${randomNum}`);
  };

  const handleCekPbb = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nopQuery.trim()) return;
    const isPaid = nopQuery.trim().length % 2 === 0;
    setPbbResult({
      nop: nopQuery.trim().toUpperCase(),
      name: "Warga Terdaftar (Simulasi)",
      dusun: "Dusun Nanggewer Tengah RT 02/04",
      amount: "Rp 48.500",
      status: isPaid ? "Lunas" : "Belum Lunas",
    });
  };

  const handleAduanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    setTicketCode(`ADU-2026-${randomNum}`);
  };

  const inputClass =
    "w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-secondary/50";

  return (
    <div>
      <PageHeader
        title="Layanan Mandiri & Lapak UMKM"
        description={`Ajukan surat keterangan secara online, periksa tagihan PBB-P2, sampaikan pengaduan warga, serta dukung produk unggulan ${villageInfo.name}.`}
      />

      <section className="py-12 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        {/* 1. SURAT MANDIRI */}
        <div
          id="surat-mandiri"
          className="scroll-mt-24 glass-card rounded-3xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8"
        >
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/50 border border-secondary/35 text-secondary">
              <FileText className="h-5 w-5" />
            </div>
            <h2 className="text-2xl font-bold text-white">
              Pengajuan Surat Mandiri
            </h2>
            <p className="text-sm text-muted leading-relaxed">
              Isi formulir di samping untuk mengajukan surat keterangan tanpa
              perlu antre. Petugas akan memverifikasi NIK dan menghubungi Anda
              melalui WhatsApp.
            </p>
            <ul className="space-y-2 text-xs text-white/85 pt-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-secondary shrink-0" />
                Surat Keterangan Domisili & Pindah
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-secondary shrink-0" />
                Surat Keterangan Usaha (SKU) untuk UMKM
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-secondary shrink-0" />
                Surat Keterangan Tidak Mampu (SKTM) & Pengantar SKCK
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7">
            {suratSubmitted ? (
              <div className="rounded-2xl bg-primary/35 border border-secondary/40 p-6 space-y-3">
                <div className="inline-flex items-center gap-2 text-secondary font-bold">
                  <CheckCircle2 className="h-5 w-5" />
                  Permohonan Surat Berhasil Dikirim
                </div>
                <p className="text-sm text-white/90">
                  Terima kasih, <strong>{nama || "Warga"}</strong>. Pengajuan{" "}
                  <strong>{jenisSurat}</strong> telah masuk ke antrean
                  verifikasi Kasi Pelayanan.
                </p>
                <div className="rounded-xl bg-white/10 p-4 border border-white/15">
                  <span className="text-xs text-muted">Nomor Registrasi</span>
                  <p className="text-xl font-bold font-mono text-secondary">
                    {suratSubmitted}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSuratSubmitted(null);
                    setNik("");
                    setNama("");
                    setWa("");
                    setKeperluan("");
                  }}
                  className="rounded-full bg-secondary px-5 py-2 text-xs font-bold text-[#0c2207]"
                >
                  Ajukan Surat Lainnya
                </button>
              </div>
            ) : (
              <form onSubmit={handleSuratSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-white/90 mb-1.5">
                      NIK (16 Digit)
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={16}
                      value={nik}
                      onChange={(e) => setNik(e.target.value)}
                      placeholder="3206xxxxxxxxxxxx"
                      className={`${inputClass} font-mono`}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-white/90 mb-1.5">
                      Nama Lengkap Sesuai KTP
                    </label>
                    <input
                      type="text"
                      required
                      value={nama}
                      onChange={(e) => setNama(e.target.value)}
                      placeholder="Contoh: Ahmad Hidayat"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-white/90 mb-1.5">
                      Nomor WhatsApp Aktif
                    </label>
                    <input
                      type="tel"
                      required
                      value={wa}
                      onChange={(e) => setWa(e.target.value)}
                      placeholder="08xxxxxxxxxx"
                      className={`${inputClass} font-mono`}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-white/90 mb-1.5">
                      Jenis Surat
                    </label>
                    <select
                      value={jenisSurat}
                      onChange={(e) => setJenisSurat(e.target.value)}
                      className={`${inputClass} bg-[#112c0a]`}
                    >
                      <option>Surat Keterangan Domisili</option>
                      <option>Surat Keterangan Usaha (SKU)</option>
                      <option>Surat Keterangan Tidak Mampu (SKTM)</option>
                      <option>Surat Pengantar SKCK</option>
                      <option>Surat Keterangan Kelahiran</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-white/90 mb-1.5">
                    Keperluan / Keterangan Tambahan
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={keperluan}
                    onChange={(e) => setKeperluan(e.target.value)}
                    placeholder="Tuliskan keperluan pengajuan surat..."
                    className={inputClass}
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-full bg-secondary hover:bg-secondary/90 px-6 py-3 text-sm font-bold text-[#0c2207] transition-colors"
                >
                  Kirim Permohonan Surat
                </button>
              </form>
            )}
          </div>
        </div>

        {/* 2. CEK PBB & 3. PENGADUAN */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div
            id="cek-pbb"
            className="scroll-mt-24 glass-card rounded-3xl p-6 sm:p-7 space-y-5"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/50 border border-secondary/35 text-secondary shrink-0">
                <Receipt className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">
                  Cek PBB Digital
                </h2>
                <p className="text-xs text-muted">
                  Periksa status tagihan Pajak Bumi & Bangunan per NOP.
                </p>
              </div>
            </div>

            <form
              onSubmit={handleCekPbb}
              className="flex flex-col sm:flex-row gap-2"
            >
              <input
                type="text"
                value={nopQuery}
                onChange={(e) => setNopQuery(e.target.value)}
                placeholder="Masukkan NOP atau Nama Wajib Pajak..."
                className={inputClass}
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary hover:bg-primary-light px-5 py-2.5 text-sm font-semibold text-white ring-1 ring-secondary/40 transition-colors shrink-0"
              >
                <Search className="h-4 w-4" />
                Cek
              </button>
            </form>

            {pbbResult && (
              <div className="rounded-2xl border border-white/15 bg-white/5 p-4 space-y-2 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-muted truncate">
                    NOP: {pbbResult.nop}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-bold shrink-0 ${
                      pbbResult.status === "Lunas"
                        ? "bg-primary text-white"
                        : "bg-secondary text-[#0c2207]"
                    }`}
                  >
                    {pbbResult.status}
                  </span>
                </div>
                <p className="font-bold text-white">{pbbResult.name}</p>
                <p className="text-xs text-muted">{pbbResult.dusun}</p>
                <p className="text-base font-bold font-mono text-secondary pt-1">
                  Tagihan Tahun 2026: {pbbResult.amount}
                </p>
              </div>
            )}
          </div>

          <div
            id="pengaduan"
            className="scroll-mt-24 glass-card rounded-3xl p-6 sm:p-7 space-y-5"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary/20 border border-secondary/40 text-secondary shrink-0">
                <MessageSquareWarning className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">
                  Pengaduan & Aspirasi Warga
                </h2>
                <p className="text-xs text-muted">
                  Laporkan kendala fasilitas umum atau sampaikan saran desa.
                </p>
              </div>
            </div>

            {ticketCode ? (
              <div className="rounded-2xl bg-primary/35 border border-secondary/40 p-5 space-y-2">
                <p className="text-sm font-bold text-secondary">
                  Laporan Anda Telah Diterima
                </p>
                <p className="text-xs text-white/90">
                  Simpan kode lacak berikut untuk memantau tindak lanjut laporan:
                </p>
                <p className="text-xl font-extrabold font-mono text-white">
                  {ticketCode}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setTicketCode(null);
                    setAduanNama("");
                    setAduanIsi("");
                  }}
                  className="mt-2 rounded-full bg-secondary px-4 py-1.5 text-xs font-bold text-[#0c2207]"
                >
                  Kirim Laporan Baru
                </button>
              </div>
            ) : (
              <form onSubmit={handleAduanSubmit} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={aduanNama}
                    onChange={(e) => setAduanNama(e.target.value)}
                    placeholder="Nama Pelapor"
                    className={inputClass}
                  />
                  <select
                    value={aduanKategori}
                    onChange={(e) => setAduanKategori(e.target.value)}
                    className={`${inputClass} bg-[#112c0a]`}
                  >
                    <option>Infrastruktur & Jalan</option>
                    <option>Pelayanan Administrasi</option>
                    <option>Kebersihan & Lingkungan</option>
                    <option>Bantuan Sosial</option>
                  </select>
                </div>
                <textarea
                  rows={3}
                  required
                  value={aduanIsi}
                  onChange={(e) => setAduanIsi(e.target.value)}
                  placeholder="Jelaskan lokasi dan detail aspirasi/pengaduan..."
                  className={inputClass}
                />
                <button
                  type="submit"
                  className="rounded-full bg-primary hover:bg-primary-light px-6 py-2.5 text-sm font-semibold text-white ring-1 ring-secondary/40 transition-colors"
                >
                  Kirim Aspirasi
                </button>
              </form>
            )}
          </div>
        </div>

        {/* 4. LAPAK UMKM */}
        <div id="lapak-umkm" className="scroll-mt-24 space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-white inline-flex items-center gap-2">
              <Store className="h-6 w-6 text-secondary" />
              Lapak Desa — Produk UMKM Warga
            </h2>
            <p className="mt-1 text-sm text-muted">
              Pesan produk olahan pangan, kopi, beras organik, dan kerajinan
              tangan asli {villageInfo.name}.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {umkmItems.map((item) => (
              <div
                key={item.id}
                className="glass-card rounded-2xl overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-semibold text-secondary">
                      {item.category}
                    </span>
                    <h3 className="mt-1 font-bold text-white">{item.name}</h3>
                    <p className="text-xs text-muted mt-0.5">{item.seller}</p>
                    <p className="mt-2 text-xs text-muted leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                    <span className="font-mono font-bold text-white">
                      {item.price}
                    </span>
                    <a
                      href={`https://wa.me/${item.phone}?text=${encodeURIComponent(
                        `Halo, saya ingin memesan ${item.name} dari Lapak Desa Nanggewer.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3.5 py-1.5 text-xs font-bold text-[#0c2207] hover:bg-secondary/90"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      Pesan
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
