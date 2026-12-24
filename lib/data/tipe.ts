// Nama properti sengaja sama persis dengan nama kolom di db/01_schema.sql,
// sehingga baris dari Supabase bisa dipakai langsung tanpa pemetaan.

export interface ProfilDesa {
  id: number;
  nama: string;
  kecamatan: string;
  kabupaten: string;
  provinsi: string;
  kode_pos: string;
  alamat: string;
  email: string | null;
  telepon: string | null;
  whatsapp: string | null;
  jam_layanan: string | null;
  motto: string;
  arti_motto: string | null;
  kutipan_kades: string | null;
  visi: string | null;
  misi: string[];
  sejarah: string | null;
  tahun_berdiri: number;
  luas_ha: number;
  jumlah_rt: number;
  jumlah_rw: number;
  ketinggian_mdpl: number | null;
  suhu: string | null;
  curah_hujan: string | null;
  batas_utara: string | null;
  batas_selatan: string | null;
  batas_timur: string | null;
  batas_barat: string | null;
  jarak_kecamatan: string | null;
  jarak_kabupaten: string | null;
  jarak_provinsi: string | null;
  latitude: number | null;
  longitude: number | null;
  peta_url: string | null;
  periode_data: string | null;
  layanan_warga_aktif?: boolean;
}

export interface Dusun {
  id: number;
  nama: string;
  kepala: string | null;
  jumlah_kk: number;
  laki: number;
  perempuan: number;
  luas_pemukiman: number;
  luas_sawah: number;
  luas_kebun_hutan: number;
  luas_fasilitas: number;
  urutan: number;
}

export type KelompokAparatur =
  | "Kepala Desa"
  | "Sekretaris Desa"
  | "Kepala Urusan"
  | "Kepala Seksi"
  | "Kepala Kewilayahan"
  | "Staf";

export interface Aparatur {
  id: number;
  nama: string;
  jabatan: string;
  kelompok: KelompokAparatur;
  wilayah: string | null;
  nipd: string | null;
  tugas: string | null;
  foto_url: string | null;
  urutan: number;
}

export interface Lembaga {
  id: number;
  singkatan: string;
  nama: string;
  deskripsi: string | null;
  urutan: number;
}

export interface LembagaAnggota {
  id: number;
  lembaga_id: number;
  nama: string;
  jabatan: string;
  bagian: string | null;
  kampung: string | null;
  urutan: number;
}

export interface RiwayatKades {
  id: number;
  nama: string;
  mulai: number;
  selesai: string | null;
  keterangan: string | null;
  urutan: number;
}

export interface Statistik {
  id: number;
  kategori: "umur" | "pendidikan" | "pekerjaan";
  label: string;
  laki: number | null;
  perempuan: number | null;
  jumlah: number;
  urutan: number;
}

export interface Fasilitas {
  id: number;
  kategori: "Pendidikan" | "Kesehatan" | "Ibadah" | "Ekonomi";
  nama: string;
  jumlah: number;
  satuan: string;
  lokasi: string | null;
  urutan: number;
}

export interface Wisata {
  id: number;
  nama: string;
  kategori: string;
  lokasi: string;
  jarak_km: number | null;
  deskripsi: string;
  akses: string | null;
  foto_url: string | null;
  ilustrasi: "bukit" | "curug" | "bendungan";
  kegiatan: string[];
  urutan: number;
}

export interface Produk {
  id: number;
  nama: string;
  kategori: "Olahan" | "Pertanian" | "Budidaya";
  deskripsi: string | null;
  lokasi: string | null;
  harga: string | null;
  whatsapp: string | null;
  foto_url: string | null;
  unggulan: boolean;
  urutan: number;
}

export interface Berita {
  id: number;
  judul: string;
  slug: string;
  kategori: "Pemerintahan" | "Pembangunan" | "Kegiatan Warga" | "Pengumuman";
  ringkasan: string;
  isi: string;
  foto_url: string | null;
  penulis: string | null;
  tanggal: string;
  terbit: boolean;
}

export type JenisApbdes =
  | "Pendapatan"
  | "Belanja"
  | "Pembiayaan"
  | "Penerimaan Pembiayaan"
  | "Pengeluaran Pembiayaan";

export interface Apbdes {
  id: number;
  tahun: number;
  jenis: JenisApbdes;
  uraian: string;
  anggaran: number;
  anggaran_perubahan?: number | null;
  realisasi: number;
  urutan: number;
}

/** Keterangan per tahun anggaran: dasar penetapan dan tanggal data realisasi. */
export interface ApbdesTahun {
  tahun: number;
  dasar_awal: string | null;
  dasar_perubahan: string | null;
  realisasi_per: string | null;
}

export interface Pembangunan {
  id: number;
  judul: string;
  lokasi: string;
  tahun: number;
  anggaran: number;
  sumber_dana: string | null;
  progres: number;
  foto_url: string | null;
}

export interface ProdukHukum {
  id: number;
  nomor: string;
  judul: string;
  jenis: "Peraturan Desa" | "Peraturan Kepala Desa" | "Keputusan Kepala Desa";
  tanggal: string;
  berkas_url: string | null;
}

export interface Galeri {
  id: number;
  judul: string;
  foto_url: string;
  tanggal: string | null;
  urutan: number;
}

export interface LayananSurat {
  id: number;
  nama: string;
  deskripsi: string;
  persyaratan: string[];
  /** Isian tambahan formulir, lihat lib/isian-surat.ts. Belum ada sebelum db/05 dijalankan. */
  isian?: string[];
  aktif: boolean;
  urutan: number;
}

export type ModeFaq = "layanan" | "non-layanan" | "keduanya";

export interface Faq {
  id: number;
  pertanyaan: string;
  jawaban: string;
  tautan: string | null;
  label_tautan: string | null;
  tampil_di?: ModeFaq;
  urutan: number;
}

/** Artikel media dan penelitian tentang desa. */
export interface Liputan {
  id: number;
  judul: string;
  media: string;
  tanggal: string;
  tautan: string;
  ringkasan: string;
}

/** Tabel yang boleh dibaca siapa saja. */
export interface TabelPublik {
  profil_desa: ProfilDesa;
  dusun: Dusun;
  aparatur: Aparatur;
  lembaga: Lembaga;
  lembaga_anggota: LembagaAnggota;
  riwayat_kades: RiwayatKades;
  statistik: Statistik;
  fasilitas: Fasilitas;
  wisata: Wisata;
  produk: Produk;
  berita: Berita;
  apbdes: Apbdes;
  apbdes_tahun: ApbdesTahun;
  pembangunan: Pembangunan;
  produk_hukum: ProdukHukum;
  galeri: Galeri;
  liputan: Liputan;
  layanan_surat: LayananSurat;
  faq: Faq;
}
