import {
  BookOpenText, Building2, CircleHelp, FileText, Hammer, History, Home, Image as ImageIcon, Landmark,
  Megaphone, MessageSquareText, Mountain, Newspaper, PieChart, ReceiptText, Scale, School, ShoppingBasket, Stamp, Users, UsersRound,
  type LucideIcon,
} from "lucide-react";

export type TipeIsian =
  | "teks" | "paragraf" | "angka" | "desimal" | "rupiah" | "tanggal"
  | "pilihan" | "daftar" | "ya" | "gambar" | "berkas" | "tautan" | "wa"
  | "lembaga" | "kampung";

export interface Isian {
  nama: string;
  label: string;
  tipe: TipeIsian;
  wajib?: boolean;
  pilihan?: readonly string[];
  bantuan?: string;
  /** Setengah lebar form di layar besar. */
  separuh?: boolean;
  /** Ditampilkan tapi tidak bisa diubah, misalnya data kiriman warga. */
  baca?: boolean;
  awal?: unknown;
  /** Judul kelompok yang tampil di atas isian ini, untuk form panjang. */
  bagian?: string;
}

export interface Menu {
  kunci: string;
  tabel: string;
  label: string;
  satuan: string;
  grup: string;
  Ikon: LucideIcon;
  /** Kolom yang tampil di daftar; yang pertama menjadi judul baris. */
  kolom: string[];
  cari: string[];
  isian: Isian[];
  urut: { kolom: string; naik: boolean }[];
  /** Hanya satu baris, langsung tampil sebagai form. */
  tunggal?: boolean;
  /** Kiriman warga: tidak bisa ditambah dari admin. */
  kotakMasuk?: boolean;
  /** Tidak bisa menambah baris baru dari menu ini (hanya ubah baris yang ada). */
  tanpaTambah?: boolean;
  saring?: string;
  keterangan?: string;
}

export const MENU_LAYANAN = new Set(["surat", "pengaduan", "pbb", "jenis-surat"]);

const urutan: Isian = {
  nama: "urutan", label: "Urutan tampil", tipe: "angka", separuh: true, awal: 0,
  bantuan: "Angka kecil tampil lebih dulu.",
};
const naik = (kolom: string) => [{ kolom, naik: true }];
const turun = (kolom: string) => [{ kolom, naik: false }];

export const grupMenu = [
  "Layanan warga", "Kabar dan anggaran", "Pemerintahan", "Data desa", "Wisata dan UMKM", "Pengaturan",
] as const;

export const daftarMenu: Menu[] = [
  /* ---------- Layanan warga ---------- */
  {
    kunci: "surat", tabel: "permohonan_surat", label: "Permohonan surat", satuan: "permohonan", grup: "Layanan warga", Ikon: FileText,
    kolom: ["nama", "jenis", "kode", "dibuat_pada", "status"], cari: ["nama", "kode", "nik", "jenis"], saring: "status",
    urut: turun("dibuat_pada"), kotakMasuk: true,
    isian: [
      { nama: "status", label: "Status", tipe: "pilihan", wajib: true, pilihan: ["Baru", "Diproses", "Siap diambil", "Selesai", "Ditolak"] },
      { nama: "catatan", label: "Catatan untuk pemohon", tipe: "paragraf", bantuan: "Terlihat saat pemohon melacak kodenya." },
      { nama: "jenis", label: "Jenis surat", tipe: "teks", baca: true },
      { nama: "nik", label: "NIK", tipe: "teks", baca: true, separuh: true },
      { nama: "whatsapp", label: "WhatsApp", tipe: "wa", baca: true, separuh: true },
      { nama: "kampung", label: "Kampung", tipe: "teks", baca: true },
      { nama: "rt", label: "RT", tipe: "teks", baca: true, separuh: true },
      { nama: "rw", label: "RW", tipe: "teks", baca: true, separuh: true },
      { nama: "keperluan", label: "Keperluan", tipe: "paragraf", baca: true },
    ],
  },
  {
    kunci: "pengaduan", tabel: "pengaduan", label: "Pengaduan", satuan: "pengaduan", grup: "Layanan warga", Ikon: MessageSquareText,
    kolom: ["isi", "kategori", "lokasi", "dibuat_pada", "status"], cari: ["isi", "kode", "lokasi", "nama"], saring: "status",
    urut: turun("dibuat_pada"), kotakMasuk: true,
    isian: [
      { nama: "status", label: "Status", tipe: "pilihan", wajib: true, pilihan: ["Baru", "Ditindaklanjuti", "Selesai", "Ditolak"] },
      { nama: "tanggapan", label: "Tanggapan desa", tipe: "paragraf", bantuan: "Terlihat saat pelapor melacak kodenya." },
      { nama: "isi", label: "Isi pengaduan", tipe: "paragraf", baca: true },
      { nama: "kategori", label: "Tentang", tipe: "teks", baca: true, separuh: true },
      { nama: "lokasi", label: "Lokasi", tipe: "teks", baca: true, separuh: true },
      { nama: "nama", label: "Nama pelapor", tipe: "teks", baca: true, separuh: true },
      { nama: "whatsapp", label: "WhatsApp", tipe: "wa", baca: true, separuh: true },
    ],
  },
  {
    kunci: "pbb", tabel: "pbb", label: "Tagihan PBB", satuan: "tagihan", grup: "Layanan warga", Ikon: ReceiptText,
    kolom: ["nama", "nop", "tahun", "jumlah", "lunas"], cari: ["nama", "nop", "kampung"], saring: "tahun",
    urut: [{ kolom: "tahun", naik: false }, { kolom: "nama", naik: true }],
    isian: [
      { nama: "nop", label: "NOP", tipe: "teks", wajib: true, bantuan: "18 angka. Titik dan strip boleh ikut ditulis." },
      { nama: "nama", label: "Nama wajib pajak", tipe: "teks", wajib: true },
      { nama: "kampung", label: "Kampung", tipe: "kampung", separuh: true },
      { nama: "tahun", label: "Tahun pajak", tipe: "angka", wajib: true, separuh: true },
      { nama: "jumlah", label: "Jumlah tagihan", tipe: "rupiah", wajib: true },
      { nama: "lunas", label: "Sudah lunas", tipe: "ya", awal: false },
    ],
  },

  /* ---------- Kabar dan anggaran ---------- */
  {
    kunci: "berita", tabel: "berita", label: "Berita", satuan: "berita", grup: "Kabar dan anggaran", Ikon: Newspaper,
    kolom: ["judul", "kategori", "tanggal", "terbit"], cari: ["judul", "ringkasan"], saring: "kategori", urut: turun("tanggal"),
    isian: [
      { nama: "judul", label: "Judul", tipe: "teks", wajib: true },
      { nama: "ringkasan", label: "Ringkasan", tipe: "paragraf", wajib: true, bantuan: "Satu atau dua kalimat untuk daftar berita." },
      { nama: "isi", label: "Isi berita", tipe: "paragraf", wajib: true, bantuan: "Pisahkan paragraf dengan satu baris kosong." },
      { nama: "foto_url", label: "Foto", tipe: "gambar" },
      { nama: "kategori", label: "Kategori", tipe: "pilihan", wajib: true, separuh: true, pilihan: ["Pemerintahan", "Pembangunan", "Kegiatan Warga", "Pengumuman"] },
      { nama: "tanggal", label: "Tanggal", tipe: "tanggal", wajib: true, separuh: true, awal: "hari-ini" },
      { nama: "penulis", label: "Penulis", tipe: "teks", separuh: true },
      { nama: "slug", label: "Alamat tautan", tipe: "teks", separuh: true, bantuan: "Kosongkan untuk dibuat dari judul." },
      { nama: "terbit", label: "Terbitkan di situs", tipe: "ya", awal: false },
    ],
  },
  {
    kunci: "galeri", tabel: "galeri", label: "Galeri", satuan: "foto", grup: "Kabar dan anggaran", Ikon: ImageIcon,
    kolom: ["judul", "foto_url", "tanggal", "urutan"], cari: ["judul"], urut: naik("urutan"),
    isian: [
      { nama: "foto_url", label: "Foto", tipe: "gambar", wajib: true },
      { nama: "judul", label: "Keterangan", tipe: "teks", wajib: true },
      { nama: "tanggal", label: "Tanggal", tipe: "tanggal", separuh: true },
      urutan,
    ],
  },
  {
    kunci: "liputan", tabel: "liputan", label: "Liputan media", satuan: "liputan", grup: "Kabar dan anggaran", Ikon: Megaphone,
    kolom: ["judul", "media", "tanggal"], cari: ["judul", "media"], saring: "media", urut: turun("tanggal"),
    keterangan: "Artikel media dan penelitian tentang desa, tampil di halaman Berita.",
    isian: [
      { nama: "judul", label: "Judul artikel", tipe: "teks", wajib: true },
      { nama: "media", label: "Nama media", tipe: "teks", wajib: true, separuh: true },
      { nama: "tanggal", label: "Tanggal terbit", tipe: "tanggal", wajib: true, separuh: true },
      { nama: "tautan", label: "Alamat artikel", tipe: "tautan", wajib: true, bantuan: "Awali dengan https://" },
      { nama: "ringkasan", label: "Ringkasan", tipe: "paragraf", wajib: true },
    ],
  },
  {
    kunci: "apbdes-anggaran", tabel: "apbdes", label: "Input Pendanaan / Anggaran", satuan: "baris anggaran", grup: "Kabar dan anggaran", Ikon: Landmark,
    kolom: ["uraian", "tahun", "jenis", "anggaran", "anggaran_perubahan"], cari: ["uraian"], saring: "tahun",
    urut: [{ kolom: "tahun", naik: false }, { kolom: "urutan", naik: true }],
    keterangan: "Input Anggaran Awal dan Anggaran Perubahan. Pembiayaan dipisah antara Penerimaan dan Pengeluaran (isi angka positif).",
    isian: [
      { nama: "uraian", label: "Uraian", tipe: "teks", wajib: true, bantuan: "Misalnya: Pendapatan Desa atau Dana Desa" },
      { nama: "tahun", label: "Tahun anggaran", tipe: "angka", wajib: true, separuh: true },
      { nama: "jenis", label: "Jenis", tipe: "pilihan", wajib: true, separuh: true, pilihan: ["Pendapatan", "Belanja", "Penerimaan Pembiayaan", "Pengeluaran Pembiayaan"] },
      { nama: "anggaran", label: "Anggaran Awal", tipe: "rupiah", wajib: true, separuh: true },
      { nama: "anggaran_perubahan", label: "Anggaran Perubahan", tipe: "rupiah", separuh: true, bantuan: "Kosongkan bila belum ada perubahan." },
      urutan,
    ],
  },
  {
    kunci: "apbdes-realisasi", tabel: "apbdes", label: "Input Realisasi", satuan: "realisasi anggaran", grup: "Kabar dan anggaran", Ikon: PieChart,
    kolom: ["uraian", "tahun", "jenis", "anggaran", "realisasi"], cari: ["uraian"], saring: "tahun",
    urut: [{ kolom: "tahun", naik: false }, { kolom: "urutan", naik: true }],
    tanpaTambah: true,
    keterangan: "Khusus menginput realisasi dari baris anggaran yang sudah terdaftar di Input Pendanaan / Anggaran.",
    isian: [
      { nama: "uraian", label: "Uraian", tipe: "teks", baca: true },
      { nama: "tahun", label: "Tahun anggaran", tipe: "angka", baca: true, separuh: true },
      { nama: "jenis", label: "Jenis", tipe: "teks", baca: true, separuh: true },
      { nama: "anggaran", label: "Anggaran Awal", tipe: "rupiah", baca: true, separuh: true },
      { nama: "anggaran_perubahan", label: "Anggaran Perubahan", tipe: "rupiah", baca: true, separuh: true },
      { nama: "realisasi", label: "Realisasi", tipe: "rupiah", wajib: true, awal: 0 },
    ],
  },
  {
    kunci: "pembangunan", tabel: "pembangunan", label: "Pembangunan", satuan: "kegiatan", grup: "Kabar dan anggaran", Ikon: Hammer,
    kolom: ["judul", "lokasi", "tahun", "anggaran", "progres"], cari: ["judul", "lokasi"], saring: "tahun", urut: turun("tahun"),
    isian: [
      { nama: "judul", label: "Nama kegiatan", tipe: "teks", wajib: true },
      { nama: "lokasi", label: "Lokasi", tipe: "teks", wajib: true, separuh: true },
      { nama: "tahun", label: "Tahun", tipe: "angka", wajib: true, separuh: true },
      { nama: "anggaran", label: "Anggaran", tipe: "rupiah", wajib: true, separuh: true },
      { nama: "sumber_dana", label: "Sumber dana", tipe: "teks", separuh: true },
      { nama: "progres", label: "Progres (persen)", tipe: "angka", wajib: true, awal: 0, bantuan: "0 sampai 100" },
      { nama: "foto_url", label: "Foto", tipe: "gambar" },
    ],
  },
  {
    kunci: "produk-hukum", tabel: "produk_hukum", label: "Produk hukum", satuan: "peraturan", grup: "Kabar dan anggaran", Ikon: Scale,
    kolom: ["judul", "nomor", "jenis", "tanggal"], cari: ["judul", "nomor"], saring: "jenis", urut: turun("tanggal"),
    isian: [
      { nama: "judul", label: "Tentang", tipe: "teks", wajib: true },
      { nama: "nomor", label: "Nomor", tipe: "teks", wajib: true, separuh: true, bantuan: "Misalnya: Perdes Nomor 1 Tahun 2026" },
      { nama: "tanggal", label: "Tanggal ditetapkan", tipe: "tanggal", wajib: true, separuh: true },
      { nama: "jenis", label: "Jenis", tipe: "pilihan", wajib: true, pilihan: ["Peraturan Desa", "Peraturan Kepala Desa", "Keputusan Kepala Desa"] },
      { nama: "berkas_url", label: "Berkas PDF", tipe: "berkas" },
    ],
  },

  /* ---------- Pemerintahan ---------- */
  {
    kunci: "aparatur", tabel: "aparatur", label: "Aparatur desa", satuan: "aparatur", grup: "Pemerintahan", Ikon: Users,
    kolom: ["nama", "foto_url", "jabatan", "wilayah", "kelompok"], cari: ["nama", "jabatan", "wilayah"], saring: "kelompok", urut: naik("urutan"),
    isian: [
      { nama: "nama", label: "Nama lengkap dan gelar", tipe: "teks", wajib: true },
      { nama: "foto_url", label: "Foto", tipe: "gambar" },
      { nama: "jabatan", label: "Jabatan", tipe: "teks", wajib: true, separuh: true },
      { nama: "kelompok", label: "Kelompok", tipe: "pilihan", wajib: true, separuh: true, pilihan: ["Kepala Desa", "Sekretaris Desa", "Kepala Urusan", "Kepala Seksi", "Kepala Kewilayahan", "Staf"] },
      { nama: "wilayah", label: "Kampung yang dipimpin", tipe: "kampung", separuh: true, bantuan: "Hanya untuk kepala kewilayahan." },
      { nama: "nipd", label: "NIPD", tipe: "teks", separuh: true, bantuan: "Bila diisi, tampil di situs. Delapan angka awalnya adalah tanggal lahir." },
      { nama: "tugas", label: "Tugas", tipe: "paragraf" },
      urutan,
    ],
  },
  {
    kunci: "lembaga", tabel: "lembaga", label: "Lembaga", satuan: "lembaga", grup: "Pemerintahan", Ikon: Building2,
    kolom: ["nama", "singkatan", "urutan"], cari: ["nama", "singkatan"], urut: naik("urutan"),
    isian: [
      { nama: "nama", label: "Nama lembaga", tipe: "teks", wajib: true },
      { nama: "singkatan", label: "Nama pendek", tipe: "teks", wajib: true, separuh: true },
      urutan,
      { nama: "deskripsi", label: "Penjelasan singkat", tipe: "paragraf" },
    ],
  },
  {
    kunci: "anggota-lembaga", tabel: "lembaga_anggota", label: "Anggota lembaga", satuan: "anggota", grup: "Pemerintahan", Ikon: UsersRound,
    kolom: ["nama", "lembaga_id", "jabatan", "bagian", "kampung"], cari: ["nama", "jabatan", "bagian"], saring: "lembaga_id", urut: naik("urutan"),
    isian: [
      { nama: "nama", label: "Nama", tipe: "teks", wajib: true },
      { nama: "lembaga_id", label: "Lembaga", tipe: "lembaga", wajib: true, separuh: true },
      { nama: "jabatan", label: "Jabatan", tipe: "teks", wajib: true, separuh: true },
      { nama: "bagian", label: "Bagian", tipe: "teks", separuh: true, bantuan: "Misalnya: Pokja I" },
      { nama: "kampung", label: "Kampung", tipe: "kampung", separuh: true },
      urutan,
    ],
  },
  {
    kunci: "riwayat-kades", tabel: "riwayat_kades", label: "Riwayat kepala desa", satuan: "kepala desa", grup: "Pemerintahan", Ikon: History,
    kolom: ["nama", "mulai", "selesai", "keterangan"], cari: ["nama"], urut: naik("urutan"),
    isian: [
      { nama: "nama", label: "Nama", tipe: "teks", wajib: true },
      { nama: "mulai", label: "Mulai menjabat", tipe: "angka", wajib: true, separuh: true },
      { nama: "selesai", label: "Selesai", tipe: "teks", separuh: true, bantuan: "Kosongkan bila masih menjabat." },
      { nama: "keterangan", label: "Keterangan", tipe: "teks", separuh: true },
      urutan,
    ],
  },

  /* ---------- Data desa ---------- */
  {
    kunci: "profil", tabel: "profil_desa", label: "Profil desa", satuan: "profil", grup: "Data desa", Ikon: BookOpenText,
    kolom: ["nama"], cari: [], urut: naik("id"), tunggal: true,
    isian: [
      { nama: "nama", bagian: "Identitas dan alamat", label: "Nama desa", tipe: "teks", wajib: true, separuh: true },
      { nama: "kecamatan", label: "Kecamatan", tipe: "teks", wajib: true, separuh: true },
      { nama: "kabupaten", label: "Kabupaten", tipe: "teks", wajib: true, separuh: true },
      { nama: "provinsi", label: "Provinsi", tipe: "teks", wajib: true, separuh: true },
      { nama: "alamat", label: "Alamat kantor", tipe: "teks", wajib: true },
      { nama: "kode_pos", label: "Kode pos", tipe: "teks", wajib: true, separuh: true },
      { nama: "jam_layanan", bagian: "Kontak dan jam layanan", label: "Jam layanan", tipe: "teks", separuh: true, bantuan: "Misalnya: Senin sampai Jumat, 08.00–15.00" },
      { nama: "telepon", label: "Telepon", tipe: "teks", separuh: true },
      { nama: "whatsapp", label: "WhatsApp kantor", tipe: "wa", separuh: true },
      { nama: "email", label: "Email", tipe: "teks", separuh: true },
      { nama: "periode_data", label: "Periode data penduduk", tipe: "teks", separuh: true },
      { nama: "motto", bagian: "Semboyan, visi, dan misi", label: "Semboyan", tipe: "teks", wajib: true, separuh: true },
      { nama: "arti_motto", label: "Arti semboyan", tipe: "teks", separuh: true },
      { nama: "kutipan_kades", label: "Kutipan Kepala Desa", tipe: "paragraf" },
      { nama: "visi", label: "Visi", tipe: "paragraf" },
      { nama: "misi", label: "Misi", tipe: "daftar", bantuan: "Satu misi per baris." },
      { nama: "sejarah", bagian: "Sejarah dan wilayah", label: "Sejarah", tipe: "paragraf", bantuan: "Pisahkan paragraf dengan satu baris kosong." },
      { nama: "tahun_berdiri", label: "Tahun berdiri", tipe: "angka", wajib: true, separuh: true },
      { nama: "luas_ha", label: "Luas (hektare)", tipe: "desimal", wajib: true, separuh: true },
      { nama: "jumlah_rt", label: "Jumlah RT", tipe: "angka", wajib: true, separuh: true },
      { nama: "jumlah_rw", label: "Jumlah RW", tipe: "angka", wajib: true, separuh: true },
      { nama: "ketinggian_mdpl", label: "Ketinggian (mdpl)", tipe: "angka", separuh: true },
      { nama: "suhu", label: "Suhu harian", tipe: "teks", separuh: true },
      { nama: "curah_hujan", label: "Curah hujan", tipe: "teks", separuh: true },
      { nama: "batas_utara", bagian: "Batas dan jarak", label: "Batas utara", tipe: "teks", separuh: true },
      { nama: "batas_timur", label: "Batas timur", tipe: "teks", separuh: true },
      { nama: "batas_selatan", label: "Batas selatan", tipe: "teks", separuh: true },
      { nama: "batas_barat", label: "Batas barat", tipe: "teks", separuh: true },
      { nama: "jarak_kecamatan", label: "Jarak ke kecamatan", tipe: "teks", separuh: true },
      { nama: "jarak_kabupaten", label: "Jarak ke kabupaten", tipe: "teks", separuh: true },
      { nama: "jarak_provinsi", label: "Jarak ke provinsi", tipe: "teks", separuh: true },
      { nama: "latitude", bagian: "Peta", label: "Garis lintang kantor", tipe: "desimal", separuh: true },
      { nama: "longitude", label: "Garis bujur kantor", tipe: "desimal", separuh: true },
      { nama: "peta_url", label: "Gambar peta", tipe: "gambar" },
    ],
  },
  {
    kunci: "kampung", tabel: "dusun", label: "Kampung", satuan: "kampung", grup: "Data desa", Ikon: Home,
    kolom: ["nama", "kepala", "jumlah_kk", "laki", "perempuan"], cari: ["nama", "kepala"], urut: naik("urutan"),
    keterangan: "Total penduduk di situs dihitung dari daftar ini. Beranda menampilkan lima kampung pertama.",
    isian: [
      { nama: "nama", label: "Nama kampung", tipe: "teks", wajib: true, separuh: true },
      { nama: "kepala", label: "Kepala kewilayahan", tipe: "teks", separuh: true },
      { nama: "jumlah_kk", label: "Jumlah KK", tipe: "angka", wajib: true, separuh: true },
      { nama: "laki", label: "Laki-laki", tipe: "angka", wajib: true, separuh: true },
      { nama: "perempuan", label: "Perempuan", tipe: "angka", wajib: true, separuh: true },
      { nama: "luas_pemukiman", label: "Permukiman (ha)", tipe: "desimal", separuh: true, awal: 0, wajib: true },
      { nama: "luas_sawah", label: "Sawah (ha)", tipe: "desimal", separuh: true, awal: 0, wajib: true },
      { nama: "luas_kebun_hutan", label: "Kebun dan hutan (ha)", tipe: "desimal", separuh: true, awal: 0, wajib: true },
      { nama: "luas_fasilitas", label: "Fasilitas umum (ha)", tipe: "desimal", separuh: true, awal: 0, wajib: true },
      urutan,
    ],
  },
  {
    kunci: "statistik", tabel: "statistik", label: "Statistik penduduk", satuan: "baris statistik", grup: "Data desa", Ikon: PieChart,
    kolom: ["label", "kategori", "laki", "perempuan", "jumlah"], cari: ["label"], saring: "kategori", urut: naik("urutan"),
    isian: [
      { nama: "kategori", label: "Kelompok data", tipe: "pilihan", wajib: true, separuh: true, pilihan: ["umur", "pendidikan", "pekerjaan"] },
      { nama: "label", label: "Label", tipe: "teks", wajib: true, separuh: true },
      { nama: "laki", label: "Laki-laki", tipe: "angka", separuh: true },
      { nama: "perempuan", label: "Perempuan", tipe: "angka", separuh: true },
      { nama: "jumlah", label: "Jumlah", tipe: "angka", separuh: true, bantuan: "Dihitung otomatis bila laki-laki dan perempuan diisi." },
      urutan,
    ],
  },
  {
    kunci: "sarana", tabel: "fasilitas", label: "Sarana desa", satuan: "sarana", grup: "Data desa", Ikon: School,
    kolom: ["nama", "kategori", "jumlah", "lokasi"], cari: ["nama", "lokasi"], saring: "kategori", urut: naik("urutan"),
    isian: [
      { nama: "nama", label: "Nama", tipe: "teks", wajib: true },
      { nama: "kategori", label: "Kategori", tipe: "pilihan", wajib: true, separuh: true, pilihan: ["Pendidikan", "Kesehatan", "Ibadah", "Ekonomi"] },
      { nama: "lokasi", label: "Kampung", tipe: "kampung", separuh: true },
      { nama: "jumlah", label: "Jumlah", tipe: "angka", wajib: true, separuh: true, awal: 1 },
      { nama: "satuan", label: "Satuan", tipe: "teks", wajib: true, separuh: true, awal: "buah" },
      urutan,
    ],
  },

  /* ---------- Wisata dan UMKM ---------- */
  {
    kunci: "wisata", tabel: "wisata", label: "Wisata", satuan: "tempat wisata", grup: "Wisata dan UMKM", Ikon: Mountain,
    kolom: ["nama", "foto_url", "lokasi", "jarak_km"], cari: ["nama", "lokasi"], urut: naik("urutan"),
    isian: [
      { nama: "nama", label: "Nama tempat", tipe: "teks", wajib: true },
      { nama: "foto_url", label: "Foto", tipe: "gambar", bantuan: "Selama kosong, situs menampilkan foto contoh." },
      { nama: "ilustrasi", label: "Foto contoh selama foto kosong", tipe: "pilihan", wajib: true, separuh: true, pilihan: ["bukit", "curug", "bendungan"], awal: "bukit" },
      { nama: "kategori", label: "Kategori", tipe: "teks", wajib: true, separuh: true, awal: "Wisata Alam" },
      { nama: "lokasi", label: "Lokasi", tipe: "teks", wajib: true, separuh: true },
      { nama: "jarak_km", label: "Jarak dari kantor desa (km)", tipe: "desimal", separuh: true },
      { nama: "deskripsi", label: "Penjelasan", tipe: "paragraf", wajib: true },
      { nama: "akses", label: "Cara ke lokasi", tipe: "paragraf" },
      { nama: "kegiatan", label: "Yang bisa dilakukan", tipe: "daftar", bantuan: "Satu kegiatan per baris." },
      urutan,
    ],
  },
  {
    kunci: "produk", tabel: "produk", label: "Produk UMKM", satuan: "produk", grup: "Wisata dan UMKM", Ikon: ShoppingBasket,
    kolom: ["nama", "kategori", "harga", "unggulan"], cari: ["nama", "deskripsi"], saring: "kategori", urut: naik("urutan"),
    isian: [
      { nama: "nama", label: "Nama produk", tipe: "teks", wajib: true },
      { nama: "kategori", label: "Kategori", tipe: "pilihan", wajib: true, separuh: true, pilihan: ["Olahan", "Pertanian", "Budidaya"] },
      { nama: "lokasi", label: "Dibuat di", tipe: "teks", separuh: true },
      { nama: "harga", label: "Harga", tipe: "teks", separuh: true, bantuan: "Misalnya: Rp 25.000 per kg" },
      { nama: "whatsapp", label: "WhatsApp penjual", tipe: "wa", separuh: true, bantuan: "Memunculkan tombol pesan." },
      { nama: "deskripsi", label: "Penjelasan", tipe: "paragraf" },
      { nama: "foto_url", label: "Foto", tipe: "gambar", bantuan: "Selama kosong, situs menampilkan foto contoh." },
      urutan,
      { nama: "unggulan", label: "Tampilkan di beranda", tipe: "ya", awal: false },
    ],
  },

  /* ---------- Pengaturan ---------- */
  {
    kunci: "jenis-surat", tabel: "layanan_surat", label: "Jenis surat", satuan: "jenis surat", grup: "Pengaturan", Ikon: Stamp,
    kolom: ["nama", "deskripsi", "aktif"], cari: ["nama"], urut: naik("urutan"),
    isian: [
      { nama: "nama", label: "Nama surat", tipe: "teks", wajib: true },
      { nama: "deskripsi", label: "Kegunaan", tipe: "paragraf", wajib: true },
      { nama: "persyaratan", label: "Yang perlu disiapkan", tipe: "daftar", bantuan: "Satu persyaratan per baris." },
      { nama: "isian", label: "Isian tambahan di formulir", tipe: "daftar", bantuan: "Satu isian per baris. Pilihan: \"Agama: Islam / Kristen\". Diawali \"Tanggal\" menjadi pemilih tanggal. Akhiri dengan \"(boleh kosong)\" bila tidak wajib." },
      urutan,
      { nama: "aktif", label: "Bisa diajukan warga", tipe: "ya", awal: true },
    ],
  },
  {
    kunci: "bantuan", tabel: "faq", label: "Tanya jawab", satuan: "pertanyaan", grup: "Pengaturan", Ikon: CircleHelp,
    kolom: ["pertanyaan", "tampil_di", "jawaban"], cari: ["pertanyaan", "jawaban"], saring: "tampil_di", urut: naik("urutan"),
    keterangan: "Tampil di tombol bantuan pada pojok kanan bawah situs. Pilih apakah pertanyaan tampil di mode layanan, non-layanan, atau keduanya (hybrid).",
    isian: [
      { nama: "pertanyaan", label: "Pertanyaan", tipe: "teks", wajib: true },
      { nama: "jawaban", label: "Jawaban", tipe: "paragraf", wajib: true },
      {
        nama: "tampil_di",
        label: "Mode tampil",
        tipe: "pilihan",
        wajib: true,
        separuh: true,
        pilihan: ["keduanya", "layanan", "non-layanan"],
        awal: "keduanya",
        bantuan: "layanan = saat layanan aktif, non-layanan = saat layanan ditutup, keduanya = tampil di kedua mode (hybrid).",
      },
      urutan,
      { nama: "tautan", label: "Tautan", tipe: "tautan", separuh: true, bantuan: "Misalnya: /layanan#surat atau /transparansi" },
      { nama: "label_tautan", label: "Teks tautan", tipe: "teks", separuh: true },
    ],
  },
];

export const cariMenu = (kunci: string) => daftarMenu.find((m) => m.kunci === kunci);
