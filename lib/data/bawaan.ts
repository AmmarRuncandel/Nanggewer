// Data awal, disalin dari dokumen resmi di folder desa/:
//   PROFIL DESA 2026, SOTK PEMDES NANGGEWER 2026, DATA DIRI & FOTO APARATUR,
//   serta kop pada format surat SKTM dan Keterangan Belum Kawin.
//
// Dipakai untuk dua hal: isi situs selama Supabase belum dihubungkan, dan
// sumber db/02_seed.sql (jalankan `npm run db:seed` setelah mengubah file ini).
// Tabel yang datanya tidak ada di dokumen sengaja dikosongkan, bukan dikarang.

import type {
  LembagaAnggota,
  Produk,
  Statistik,
  TabelPublik,
} from "./tipe.ts";

type Data = { [T in keyof TabelPublik]: TabelPublik[T][] };

function bernomor<T extends object>(baris: T[]): (T & { id: number; urutan: number })[] {
  return baris.map((b, i) => ({ ...b, id: i + 1, urutan: i + 1 }));
}

/* ---------- Lembaga ---------- */

const lembaga = bernomor([
  {
    singkatan: "BPD",
    nama: "Badan Permusyawaratan Desa",
    deskripsi:
      "Membahas rancangan peraturan desa, menampung aspirasi warga, dan mengawasi kinerja Kepala Desa.",
  },
  {
    singkatan: "LPM",
    nama: "Lembaga Pemberdayaan Masyarakat",
    deskripsi:
      "Menyusun rencana pembangunan secara partisipatif, lalu menggerakkan, melaksanakan, dan mengendalikannya.",
  },
  {
    singkatan: "PKK",
    nama: "Pemberdayaan Kesejahteraan Keluarga",
    deskripsi: "Empat kelompok kerja (Pokja) yang bergerak di bidang kesejahteraan keluarga.",
  },
  {
    singkatan: "Karang Taruna",
    nama: "Karang Taruna Buana Putera",
    deskripsi:
      "Wadah generasi muda desa, terutama di bidang usaha kesejahteraan sosial.",
  },
  {
    singkatan: "Satlinmas",
    nama: "Satuan Perlindungan Masyarakat",
    deskripsi:
      "Membantu penanganan bencana serta memelihara keamanan, ketenteraman, dan ketertiban warga.",
  },
]);

type BarisAnggota = [nama: string, jabatan: string, kampung?: string, bagian?: string];

const anggotaPerLembaga: BarisAnggota[][] = [
  [
    ["Endang Koko", "Ketua", "Cibungur"],
    ["Imas Kurnia, S.Pd.SD.", "Anggota", "Nanggewer"],
    ["Komarudin", "Anggota", "Nyalenghor"],
    ["H. Tatang", "Anggota", "Nanggewer"],
    ["Aan Juanda", "Anggota", "Cibungur"],
    ["Memed Subekti", "Anggota", "Cihalisan"],
    ["Uun Harun", "Anggota", "Cihalisan"],
    ["Omos", "Anggota", "Lampegan"],
    ["Jejen Jaenal M.", "Anggota", "Lampegan"],
  ],
  [
    ["Oleh", "Ketua"],
    ["Uneb Zaenudin", "Sekretaris"],
    ["Kusnadi", "Bendahara"],
    ["Irfan Fauzy Abdurrahman", "Bidang Penyerapan Aspirasi Masyarakat"],
    ["Samsudin Rijal", "Bidang Penyerapan Aspirasi Masyarakat"],
    ["Engkus Kusnadi", "Bidang Penyerapan Aspirasi Masyarakat"],
  ],
  [
    ["Tuti, S.Pd.SD.", "Ketua", "Nanggewer", "Pengurus inti"],
    ["Siti Nurjanah", "Wakil Ketua", "Cibungur", "Pengurus inti"],
    ["Lidia Septi Saputri", "Sekretaris", "Lampegan", "Pengurus inti"],
    ["Erna", "Bendahara", "Cibungur", "Pengurus inti"],
    ["Diah Rodiah", "Ketua", "Cibungur", "Pokja I"],
    ["Yuni Khoerunnisa", "Wakil Ketua", "Cibungur", "Pokja I"],
    ["Siti Nurjanah", "Anggota", "Cibungur", "Pokja I"],
    ["Apong Didah", "Anggota", "Nyalenghor", "Pokja I"],
    ["E. Kuraesin", "Anggota", "Cihalisan", "Pokja I"],
    ["Nonoh Hasanah", "Anggota", "Lampegan", "Pokja I"],
    ["Ukoh Rokayah, S.Pd.I.", "Ketua", "Nyalenghor", "Pokja II"],
    ["Nina Kurnia", "Wakil Ketua", "Nyalenghor", "Pokja II"],
    ["Nopi Hanipah", "Anggota", "Lampegan", "Pokja II"],
    ["Dea Rizki Amalia", "Anggota", "Lampegan", "Pokja II"],
    ["Herti Yulistia Dewi, S.Pd.I.", "Anggota", "Nanggewer", "Pokja II"],
    ["Ranti Nurulaeni, S.Pd.I.", "Anggota", "Nanggewer", "Pokja II"],
    ["Titin Supriyatin", "Ketua", "Cibungur", "Pokja III"],
    ["Renny Anggraeni Seba", "Wakil Ketua", "Nanggewer", "Pokja III"],
    ["Linda Yulianti", "Anggota", "Cibungur", "Pokja III"],
    ["Jemi Juniati", "Anggota", "Nanggewer", "Pokja III"],
    ["Nena Komala", "Anggota", "Nanggewer", "Pokja III"],
    ["Enung", "Anggota", "Nanggewer", "Pokja III"],
    ["Cucu Novianti", "Anggota", "Cihalisan", "Pokja III"],
    ["Astri Yuli Sahara", "Ketua", "Cihalisan", "Pokja IV"],
    ["Dede Rasyidah Rahmah", "Wakil Ketua", "Nanggewer", "Pokja IV"],
    ["Fatmawati", "Anggota", "Nanggewer", "Pokja IV"],
    ["Yoyoh Amaliyah", "Anggota", "Nyalenghor", "Pokja IV"],
    ["Ani Handayani", "Anggota", "Lampegan", "Pokja IV"],
    ["Neli Amnesti", "Anggota", "Cihalisan", "Pokja IV"],
    ["Elin Marlina", "Anggota", "Nanggewer", "Pokja IV"],
    ["Didah Saadah", "Anggota", "Nanggewer", "Pokja IV"],
    ["Ai Nunung Nurmalia", "Anggota", "Cihalisan", "Pokja IV"],
  ],
  [
    ["Endang Sunarli", "Pelindung", undefined, "Pembina"],
    ["Kusnadi", "Penasihat", undefined, "Pembina"],
    ["Tatang Suryana", "Penasihat", undefined, "Pembina"],
    ["Samsudin Rizal", "Penasihat", undefined, "Pembina"],
    ["Jajat Sudrajat", "Penasihat", undefined, "Pembina"],
    ["Oleh", "Penasihat", undefined, "Pembina"],
    ["Yudi Cahya Permadi", "Ketua", undefined, "Pengurus inti"],
    ["Didin", "Wakil Ketua", undefined, "Pengurus inti"],
    ["Yayan", "Wakil Ketua", undefined, "Pengurus inti"],
    ["Adam", "Wakil Ketua", undefined, "Pengurus inti"],
    ["Nanang", "Wakil Ketua", undefined, "Pengurus inti"],
    ["Dede Tian Suryanulloh", "Sekretaris", undefined, "Pengurus inti"],
    ["Wawan Suwanda", "Bendahara", undefined, "Pengurus inti"],
    ["Iwan Ridwan", "Keanggotaan", undefined, "Divisi"],
    ["Undang Hilman Permadi", "Pendidikan dan Keagamaan", undefined, "Divisi"],
    ["Dudi", "Seni, Budaya, dan Pariwisata", undefined, "Divisi"],
    ["Enjam Nurjaman", "Olahraga", undefined, "Divisi"],
    ["Adi Guna Zulfikar", "Sosial Ekonomi", undefined, "Divisi"],
    ["Opik", "Keamanan", undefined, "Divisi"],
  ],
  [
    ["Endang Sunarli", "Kepala Satlinmas"],
    ["Atep Kholiludin, S.I.P.", "Kepala Pelaksana"],
    ["Dudi", "Komandan Regu"],
    ...[
      "Dede Yana", "Djaenudin", "Aep Saripudin", "Didin Saripudin", "Ocid Rosidin",
      "Ucup", "Ojo", "Nandang Jaenudin", "Ganjar", "Koharudin", "Engkus Kusnadi",
      "Risnan Pirmansyah", "Uyo", "Aman", "Maman", "Ucu Yusup", "Akim Kurniawan",
      "Ili", "Ade Komar", "Saripudin", "Lukman", "Rustandi",
    ].map((nama): BarisAnggota => [nama, "Anggota"]),
  ],
];

const lembaga_anggota: LembagaAnggota[] = bernomor(
  anggotaPerLembaga.flatMap((baris, i) =>
    baris.map(([nama, jabatan, kampung, bagian]) => ({
      lembaga_id: i + 1,
      nama,
      jabatan,
      bagian: bagian ?? null,
      kampung: kampung ?? null,
    })),
  ),
);

/* ---------- Statistik ---------- */

const umur: [string, number, number][] = [
  ["0–5", 244, 230], ["6–12", 390, 320], ["13–15", 159, 164], ["16–19", 196, 219],
  ["20–24", 263, 235], ["25–29", 273, 216], ["30–34", 253, 242], ["35–39", 206, 188],
  ["40–44", 227, 204], ["45–49", 208, 182], ["50–54", 189, 212], ["55–59", 170, 167],
  ["60–64", 166, 166], ["65+", 233, 229],
];
const pendidikan: [string, number][] = [
  ["TK", 688], ["SD", 665], ["SMP", 300], ["SMA", 427], ["D1", 12], ["D2", 10],
  ["D3", 12], ["D4/S1", 38], ["S2", 1],
];
const pekerjaan: [string, number][] = [
  ["Pedagang", 561], ["Buruh tani", 345], ["Petani", 324], ["Pengrajin", 127],
  ["Pegawai swasta", 85], ["PNS", 32], ["Peternak", 25], ["TNI/Polisi", 2],
  ["Lain-lain", 2497],
];

const statistik: Statistik[] = bernomor([
  ...umur.map(([label, laki, perempuan]) => ({
    kategori: "umur" as const, label, laki, perempuan, jumlah: laki + perempuan,
  })),
  ...pendidikan.map(([label, jumlah]) => ({
    kategori: "pendidikan" as const, label, laki: null, perempuan: null, jumlah,
  })),
  ...pekerjaan.map(([label, jumlah]) => ({
    kategori: "pekerjaan" as const, label, laki: null, perempuan: null, jumlah,
  })),
]);

/* ---------- Produk ---------- */

function produk(
  kategori: Produk["kategori"],
  nama: string,
  isi: Partial<Produk> = {},
): Omit<Produk, "id" | "urutan"> {
  return {
    nama, kategori, deskripsi: null, lokasi: null, harga: null,
    whatsapp: null, foto_url: null, unggulan: false, ...isi,
  };
}

/* ---------- Semua tabel ---------- */

export const dataBawaan: Data = {
  profil_desa: [
    {
      id: 1,
      nama: "Desa Nanggewer",
      kecamatan: "Pagerageung",
      kabupaten: "Tasikmalaya",
      provinsi: "Jawa Barat",
      kode_pos: "46158",
      alamat: "V5X7+G3C, Nanggewer, Kec. Pagerageung, Kabupaten Tasikmalaya, Jawa Barat 46158",
      email: "desananggewer17@gmail.com",
      telepon: null,
      whatsapp: null,
      jam_layanan: null,
      motto: "Cai Nu Jadi Mukti",
      arti_motto: "Air yang menjadi sumber kemakmuran",
      kutipan_kades:
        "Profil desa ini dapat dipakai sebagai bahan kajian untuk menentukan langkah ke depan, untuk menjadikan Desa Nanggewer sebagai desa yang mandiri, sejahtera lahir dan batin, sesuai dengan prinsip-prinsip demokrasi, pemerataan, dan keadilan.",
      visi: null,
      misi: [],
      sejarah: [
        "Menurut cerita turun-temurun, Nanggewer bermula dari lima bersaudara asal Sumedang Larang: Sangkleng, Kidang, Jidang, Gajig, dan Bonan. Setelah menumpas gerombolan penjahat, kelimanya disalahkan atas penghakiman massa yang terjadi. Mereka tidak menerima putusan itu dan pergi menuju Gunung Cakrabuana.",
        "Bonan meninggal dalam perjalanan karena lukanya. Empat saudara yang tersisa berpencar di kaki gunung. Gajig sempat bertapa di dekat sungai, di tempat yang kini bernama Pangkalan. Ia tidak lama di sana karena selalu terganggu suara yang membentak, dalam bahasa Sunda disebut nyenghor atau nyarenghor. Dari situlah nama Kampung Nyalenghor.",
        "Gajig lalu pergi ke selatan, membangun gubuk di lereng yang disebut Lamping, dan membuka kampung serta sawah. Dari sana ia pindah ke daerah pesawahan yang sekarang dikenal sebagai Kampung Nanggewer. Nama Nanggewer diceritakan berasal dari kata Nangeran, tempat tinggal pangeran, karena Gajig dianggap pangeran dari Sumedang.",
        "Desa Nanggewer berdiri pada tahun 1895. Kuwu pertamanya, Arsamanggala atau Haji Bahrum, mendapat bintang dari Bupati Tasikmalaya dan dikenal dengan julukan Kuwu Bintang.",
      ].join("\n\n"),
      tahun_berdiri: 1895,
      luas_ha: 1427,
      jumlah_rt: 25,
      jumlah_rw: 10,
      ketinggian_mdpl: 850,
      suhu: "20–32 °C",
      curah_hujan: "2.700–3.000 mm per tahun",
      batas_utara: "Desa Guranteng",
      batas_selatan: "Desa Pagerageung",
      batas_timur: "Desa Sukadana",
      batas_barat: "Desa Sukapada",
      jarak_kecamatan: "± 1,6 km, 5 menit berkendara",
      jarak_kabupaten: "± 39 km, 1 jam 9 menit berkendara",
      jarak_provinsi: "± 91 km, 2 jam 54 menit berkendara",
      latitude: -7.1011754,
      longitude: 108.1626486,
      peta_url: "/desa/peta.webp",
      periode_data: "November 2026",
      layanan_warga_aktif: false,
    },
  ],

  dusun: bernomor([
    { nama: "Nyalenghor", kepala: "Ahmad Rahayu", jumlah_kk: 297, laki: 488, perempuan: 466, luas_pemukiman: 72.875, luas_sawah: 136.115, luas_kebun_hutan: 165.325, luas_fasilitas: 1.2 },
    { nama: "Nanggewer", kepala: "Yudi Risma Risandi, S.Pd.I.", jumlah_kk: 453, laki: 697, perempuan: 657, luas_pemukiman: 95.532, luas_sawah: 86.425, luas_kebun_hutan: 112.228, luas_fasilitas: 4.13 },
    { nama: "Cibungur", kepala: "Odin Komarudin", jumlah_kk: 351, laki: 545, perempuan: 524, luas_pemukiman: 42.282, luas_sawah: 20.412, luas_kebun_hutan: 64.123, luas_fasilitas: 0.795 },
    { nama: "Cihalisan", kepala: "Eep Rudi Nurihsan", jumlah_kk: 427, laki: 673, perempuan: 597, luas_pemukiman: 91.315, luas_sawah: 115.332, luas_kebun_hutan: 144.334, luas_fasilitas: 1.235 },
    { nama: "Lampegan", kepala: "Emus Mustaqim", jumlah_kk: 526, laki: 774, perempuan: 730, luas_pemukiman: 102.631, luas_sawah: 82.542, luas_kebun_hutan: 85.821, luas_fasilitas: 2.348 },
  ]),

  aparatur: bernomor([
    { nama: "Endang Sunarli", jabatan: "Kepala Desa", kelompok: "Kepala Desa" as const, wilayah: null, nipd: null, foto_url: "/aparatur/endang-sunarli.webp", tugas: "Memimpin penyelenggaraan pemerintahan desa, pembangunan, pembinaan, dan pemberdayaan masyarakat." },
    { nama: "Ikin Bunyamin", jabatan: "Sekretaris Desa", kelompok: "Sekretaris Desa" as const, wilayah: null, nipd: null, foto_url: "/aparatur/ikin-bunyamin.webp", tugas: "Memimpin sekretariat desa dan membantu Kepala Desa dalam bidang administrasi pemerintahan." },
    { nama: "Gina Nabila, S.I.P.", jabatan: "Kaur Tata Usaha dan Umum", kelompok: "Kepala Urusan" as const, wilayah: null, nipd: null, foto_url: "/aparatur/gina-nabila.webp", tugas: "Mengurus surat-menyurat, arsip, aset, dan keperluan rumah tangga kantor desa." },
    { nama: "Dery Samsul Ma’arif", jabatan: "Kaur Keuangan", kelompok: "Kepala Urusan" as const, wilayah: null, nipd: null, foto_url: "/aparatur/dery-samsul-maarif.webp", tugas: "Mengurus administrasi keuangan desa, termasuk penerimaan dan pengeluaran." },
    { nama: "T.M. Darda Iskandar, S.E.", jabatan: "Kaur Perencanaan", kelompok: "Kepala Urusan" as const, wilayah: null, nipd: null, foto_url: "/aparatur/darda-iskandar.webp", tugas: "Menyusun rencana anggaran, menginventarisasi data pembangunan, dan menyiapkan laporan." },
    { nama: "Atep Kholiludin, S.I.P.", jabatan: "Kasi Pemerintahan", kelompok: "Kepala Seksi" as const, wilayah: null, nipd: null, foto_url: "/aparatur/atep-kholiludin.webp", tugas: "Mengelola administrasi kependudukan, pertanahan, ketertiban, dan penataan wilayah." },
    { nama: "Sandi Setiadi", jabatan: "Kasi Kesejahteraan", kelompok: "Kepala Seksi" as const, wilayah: null, nipd: null, foto_url: "/aparatur/sandi-setiadi.webp", tugas: "Melaksanakan pembangunan sarana desa serta program pendidikan, kesehatan, dan pemberdayaan." },
    { nama: "Ade Darusalam", jabatan: "Kasi Pelayanan", kelompok: "Kepala Seksi" as const, wilayah: null, nipd: null, foto_url: "/aparatur/ade-darusalam.webp", tugas: "Melayani kebutuhan warga dan membina partisipasi, nilai sosial budaya, serta keagamaan." },
    { nama: "Ahmad Rahayu", jabatan: "Kepala Kewilayahan", kelompok: "Kepala Kewilayahan" as const, wilayah: "Nyalenghor", nipd: null, foto_url: "/aparatur/ahmad-rahayu.webp", tugas: null },
    { nama: "Yudi Risma Risandi, S.Pd.I.", jabatan: "Kepala Kewilayahan", kelompok: "Kepala Kewilayahan" as const, wilayah: "Nanggewer", nipd: null, foto_url: "/aparatur/yudi-risma-risandi.webp", tugas: null },
    { nama: "Odin Komarudin", jabatan: "Kepala Kewilayahan", kelompok: "Kepala Kewilayahan" as const, wilayah: "Cibungur", nipd: null, foto_url: "/aparatur/odin-komarudin.webp", tugas: null },
    { nama: "Eep Rudi Nurihsan", jabatan: "Kepala Kewilayahan", kelompok: "Kepala Kewilayahan" as const, wilayah: "Cihalisan", nipd: null, foto_url: "/aparatur/eep-rudi-nurihsan.webp", tugas: null },
    { nama: "Emus Mustaqim", jabatan: "Kepala Kewilayahan", kelompok: "Kepala Kewilayahan" as const, wilayah: "Lampegan", nipd: null, foto_url: "/aparatur/emus-mustaqim.webp", tugas: null },
    { nama: "Kokom Komalasari, S.M.", jabatan: "Staf Pemerintah Desa", kelompok: "Staf" as const, wilayah: null, nipd: null, foto_url: "/aparatur/kokom-komalasari.webp", tugas: null },
  ]),

  lembaga,
  lembaga_anggota,

  riwayat_kades: bernomor([
    { nama: "Bahrum Arsamanggala", mulai: 1895, selesai: "1910", keterangan: "Kuwu Bintang" },
    { nama: "Sura Disastra", mulai: 1910, selesai: "1925", keterangan: null },
    { nama: "Suwarna", mulai: 1925, selesai: "1935", keterangan: null },
    { nama: "Sukarta", mulai: 1935, selesai: "1945", keterangan: null },
    { nama: "Sumirta", mulai: 1945, selesai: "1959", keterangan: null },
    { nama: "Bisri", mulai: 1956, selesai: "1969", keterangan: null },
    { nama: "Udin Samsudin", mulai: 1969, selesai: "1973", keterangan: null },
    { nama: "E. Kusyana", mulai: 1976, selesai: "1984", keterangan: null },
    { nama: "Ado Koharudin", mulai: 1985, selesai: "1988", keterangan: null },
    { nama: "Suwardi", mulai: 1988, selesai: "1998", keterangan: null },
    { nama: "Asep Tisna Permana", mulai: 1999, selesai: "2004", keterangan: null },
    { nama: "D.E. Sulaeman", mulai: 2005, selesai: "2011", keterangan: null },
    { nama: "Asep Cahya Waluya", mulai: 2011, selesai: "2017", keterangan: null },
    { nama: "Mimid", mulai: 2017, selesai: "2017", keterangan: "Wafat saat menjabat" },
    { nama: "Endang Sunarli", mulai: 2018, selesai: "2023", keterangan: "Pengganti antarwaktu" },
    { nama: "Endang Sunarli", mulai: 2023, selesai: null, keterangan: null },
  ]),

  statistik,

  fasilitas: bernomor([
    ...([
      ["PAUD Miftahul Huda", "Nanggewer"], ["PAUD Al-Latif", "Nyalenghor"],
      ["PAUD Al-Barokah", "Cibungur"], ["PAUD Nurul Ulum", "Cihalisan"],
      ["PAUD Al-Hidayah", "Lampegan"], ["PAUD Ar-Rosyadi", "Lampegan"],
      ["PAUD Miftahussalam", "Lampegan"], ["SD Negeri Nanggewer", "Nanggewer"],
      ["MI Al Ikhlas", "Nyalenghor"], ["MI Al Iqomah", "Cibungur"],
      ["SD Negeri Nanggasari", "Cihalisan"], ["MI Al Hidayah", "Lampegan"],
    ] as const).map(([nama, lokasi]) => ({
      kategori: "Pendidikan" as const, nama, jumlah: 1, satuan: "sekolah", lokasi,
    })),
    { kategori: "Kesehatan" as const, nama: "Puskesmas Pembantu", jumlah: 1, satuan: "buah", lokasi: null },
    { kategori: "Kesehatan" as const, nama: "Posyandu", jumlah: 5, satuan: "buah", lokasi: null },
    { kategori: "Kesehatan" as const, nama: "Bidan", jumlah: 1, satuan: "orang", lokasi: null },
    { kategori: "Ibadah" as const, nama: "Masjid", jumlah: 8, satuan: "buah", lokasi: null },
    { kategori: "Ibadah" as const, nama: "Musala", jumlah: 45, satuan: "buah", lokasi: null },
    { kategori: "Ekonomi" as const, nama: "Industri rumah tangga", jumlah: 200, satuan: "buah", lokasi: null },
    { kategori: "Ekonomi" as const, nama: "Warung", jumlah: 40, satuan: "buah", lokasi: null },
    { kategori: "Ekonomi" as const, nama: "Perusahaan kecil", jumlah: 27, satuan: "buah", lokasi: null },
    { kategori: "Ekonomi" as const, nama: "Perusahaan sedang", jumlah: 18, satuan: "buah", lokasi: null },
    { kategori: "Ekonomi" as const, nama: "Toko", jumlah: 12, satuan: "buah", lokasi: null },
    { kategori: "Ekonomi" as const, nama: "BUMDes", jumlah: 1, satuan: "buah", lokasi: null },
    { kategori: "Ekonomi" as const, nama: "Koperasi Desa Merah Putih", jumlah: 1, satuan: "buah", lokasi: null },
  ]),

  // Kegiatan, fasilitas, dan rute dilengkapi dari artikel di `liputan`.
  wisata: bernomor([
    {
      nama: "Wisata Alam Cipatani", kategori: "Wisata Alam", lokasi: "Kampung Nanggewer", jarak_km: 0.5,
      deskripsi: "Bendungan irigasi yang ditata warga menjadi tempat bermain air. Airnya dingin, mengalir dari Gunung Cakrabuana di antara hamparan sawah. Ada spot foto dan saung untuk makan, ngopi, atau sekadar duduk-duduk.",
      akses: "Bisa dicapai dengan motor atau mobil. Dari tempat parkir tinggal berjalan kaki sebentar.",
      foto_url: null, ilustrasi: "bendungan" as const,
      kegiatan: ["Berenang", "Main ban di aliran irigasi", "Kolam anak", "Makan di saung"],
    },
    {
      nama: "Paralayang Pasir Gowong", kategori: "Wisata Alam", lokasi: "Kampung Cihalisan dan Cibungur", jarak_km: 4,
      deskripsi: "Bukit lepas landas yang pernah menjadi arena paralayang dan gantole Porprov Jawa Barat. Dari puncaknya terlihat Kota Tasikmalaya. Di atas tersedia toilet, musala, aula, dan warung.",
      akses: "Sekitar 50 menit naik motor dari Balai Kota Tasikmalaya lewat Ciawi. Belum ada angkutan umum. Jalan ke puncak masih tanah, menanjak, dan licin setelah hujan.",
      foto_url: null, ilustrasi: "bukit" as const,
      kegiatan: ["Melihat atlet paralayang", "Berkemah", "Motor trail", "Sepeda gunung"],
    },
    {
      nama: "Curug Panyusupan", kategori: "Wisata Alam", lokasi: "Kampung Nyalenghor", jarak_km: 4.5,
      deskripsi: "Air terjun setinggi ± 10 meter yang dikelilingi dinding hutan hijau. Tersedia bangku-bangku panjang untuk beristirahat.",
      akses: "Berjalan kaki menanjak, menyusuri sungai kecil dan bebatuan berlumut di antara sawah dan hutan.",
      foto_url: null, ilustrasi: "curug" as const,
      kegiatan: ["Jalan kaki menyusuri sungai", "Beristirahat di tepi air terjun"],
    },
  ]),

  liputan: [
    ["Analysis of Paragliding Sports Tourism in Pasir Gowong, Tasikmalaya", "Jurnal UNNES", "2026-04-30", "https://journal.unnes.ac.id/journals/jpehs/article/view/47080", "Penelitian Universitas Pendidikan Indonesia tentang potensi Pasir Gowong sebagai tujuan wisata paralayang."],
    ["Menikmati Keindahan Lanskap dari Pasir Gowong Tasikmalaya", "detikJabar", "2024-08-07", "https://www.detik.com/jabar/wisata/d-7473695/menikmati-keindahan-lanskap-dari-pasir-gowong-tasikmalaya", "Bukit bekas arena Porprov yang juga cocok untuk berkemah dan bersepeda gunung."],
    ["Baru Tahu Kalau di Tasikmalaya Ada Tempat Camping dengan View Cantik", "Portaloka", "2024-07-01", "https://www.portaloka.id/wisata/105456701/baru-tahu-kalau-di-tasikmalaya-ada-tempat-camping-dengan-view-cantik-buat-olahraga-paralayang-oke-banget", "Rute dan kondisi jalan menuju Pasir Gowong dari Kota Tasikmalaya."],
    ["Obyek Wisata Cipatani di Kabupaten Tasikmalaya, Suguhkan Keindahan Alam", "TIMES Indonesia", "2022-02-13", "https://timesindonesia.co.id/wisata/396386/obyek-wisata-cipatani-di-kabupaten-tasikmalaya-suguhkan-keindahan-alam", "Liburan keluarga di aliran air Cipatani yang dikelilingi sawah."],
    ["Menyusuri Keindahan Wisata Sungai Cipatani di Kaki Gunung Cakrabuana", "Pangandaran News", "2021-09-12", "https://www.pangandarannews.com/2021/09/menyusuri-keindahan-wisata-sungai.html", "Pemuda dan warga mengembangkan Cipatani menjadi tempat wisata."],
    ["Jadi Desa Wisata, Banyak Spot Foto Menarik di Nanggewer", "Kapol.id", "2020-08-13", "https://kapol.id/jadi-desa-wisata-banyak-spot-foto-menarik-di-nanggewer/", "Warga menghias desa secara sukarela dan menyiapkan Nanggewer menjadi desa wisata."],
  ].map(([judul, media, tanggal, tautan, ringkasan], i) => ({ id: i + 1, judul, media, tanggal, tautan, ringkasan })),

  produk: bernomor([
    produk("Olahan", "Gula Aren", { unggulan: true, lokasi: "Terutama Kampung Nyalenghor", deskripsi: "Pemanis dari nira tandan bunga jantan pohon aren, pohon yang juga menjadi lambang desa. Produksi terbanyak ada di Kampung Nyalenghor." }),
    produk("Olahan", "Madu Teuweul", { unggulan: true, lokasi: "Kampung Nyalenghor", deskripsi: "Madu dari lebah kecil tanpa sengat yang dipelihara secara tradisional dalam rumah lebah bambu di atap rumah." }),
    produk("Olahan", "Madu Tawon", { unggulan: true, lokasi: "Kampung Nyalenghor", deskripsi: "Madu kental dan manis yang dihasilkan lebah dari nektar bunga." }),
    produk("Olahan", "Kerupuk Kulit", { unggulan: true, lokasi: "Hampir semua kampung", deskripsi: "Kulit sapi, domba, atau kerbau yang dibumbui, direbus, lalu dijemur 2–3 hari sebelum digoreng." }),
    produk("Olahan", "Comring"),
    produk("Olahan", "Dodol Gula Merah"),
    produk("Olahan", "Wajik Kelapa"),
    produk("Olahan", "Citruk"),
    produk("Pertanian", "Padi"),
    produk("Pertanian", "Aren"),
    produk("Pertanian", "Rempah-rempah"),
    produk("Pertanian", "Kopi"),
    produk("Pertanian", "Durian"),
    produk("Budidaya", "Domba dan kambing"),
    produk("Budidaya", "Ikan hias"),
    produk("Budidaya", "Ikan air tawar"),
    produk("Budidaya", "Ayam pedaging"),
    produk("Budidaya", "Burung puyuh"),
  ]),

  layanan_surat: bernomor([
    {
      nama: "SKTM untuk Siswa dan Mahasiswa",
      deskripsi: "Surat Keterangan Tidak Mampu untuk keperluan sekolah atau kuliah.",
      persyaratan: ["NIK siswa", "Nama sekolah, kelas, dan jurusan", "Nama dan pekerjaan ayah serta ibu", "Surat Pernyataan Tidak Mampu"],
      isian: ["Jenis kelamin: Laki-laki / Perempuan", "Tempat lahir", "Tanggal lahir", "Agama: Islam / Kristen / Katolik / Hindu / Buddha / Konghucu", "Pekerjaan", "Sekolah atau kampus", "Kelas atau semester", "Jurusan (boleh kosong)", "Nama ayah", "Pekerjaan ayah", "Nama ibu", "Pekerjaan ibu", "NIK orang tua pembuat pernyataan", "Nomor ID DTKS (boleh kosong)"],
      aktif: true,
    },
    {
      nama: "SKTM Umum",
      deskripsi: "Surat Keterangan Tidak Mampu untuk pengajuan bantuan, misalnya biaya BPJS.",
      persyaratan: ["NIK dan nomor Kartu Keluarga", "Nomor kartu BPJS, bila ada", "Pekerjaan dan penghasilan per bulan", "Surat Pernyataan Tidak Mampu"],
      isian: ["Jenis kelamin: Laki-laki / Perempuan", "Tempat lahir", "Tanggal lahir", "Agama: Islam / Kristen / Katolik / Hindu / Buddha / Konghucu", "Status perkawinan: Belum Kawin / Kawin / Cerai Hidup / Cerai Mati", "Pekerjaan", "Penghasilan per bulan (Rp)", "Nomor KK", "Nomor kartu BPJS (boleh kosong)", "Nomor ID DTKS (boleh kosong)"],
      aktif: true,
    },
    {
      nama: "Surat Keterangan Belum Kawin",
      deskripsi: "Menerangkan bahwa pemohon belum pernah menikah, misalnya untuk melamar pekerjaan.",
      persyaratan: ["NIK", "Alamat lengkap beserta RT dan RW", "Pekerjaan saat ini"],
      isian: ["Jenis kelamin: Laki-laki / Perempuan", "Tempat lahir", "Tanggal lahir", "Agama: Islam / Kristen / Katolik / Hindu / Buddha / Konghucu", "Pekerjaan"],
      aktif: true,
    },
  ]),

  faq: bernomor([
    { pertanyaan: "Bagaimana cara mengajukan surat?", jawaban: "Pilih jenis surat, isi data diri, lalu simpan kode permohonannya. Petugas menghubungi Anda lewat WhatsApp.", tautan: "/layanan#surat", label_tautan: "Buka formulir surat", tampil_di: "layanan" },
    { pertanyaan: "Di mana melihat status permohonan saya?", jawaban: "Masukkan kode yang Anda terima saat mengirim surat atau pengaduan.", tautan: "/layanan#lacak", label_tautan: "Lacak permohonan", tampil_di: "layanan" },
    { pertanyaan: "Bagaimana menyampaikan pengaduan?", jawaban: "Tulis kejadian dan lokasinya di formulir pengaduan. Nama dan nomor WhatsApp boleh dikosongkan.", tautan: "/layanan#pengaduan", label_tautan: "Tulis pengaduan", tampil_di: "layanan" },
    { pertanyaan: "Di mana kantor desa?", jawaban: "Kantor Desa Nanggewer berada di V5X7+G3C, Nanggewer, Kecamatan Pagerageung, Kabupaten Tasikmalaya (bisa dibuka di Google Maps).", tautan: "/#kantor", label_tautan: "Lihat peta", tampil_di: "keduanya" },
    { pertanyaan: "Bagaimana cara mengurus surat secara langsung?", jawaban: "Silakan datang langsung ke Kantor Desa Nanggewer pada jam pelayanan dengan membawa KTP dan Kartu Keluarga.", tautan: "/#kantor", label_tautan: "Lihat lokasi kantor", tampil_di: "non-layanan" },
    { pertanyaan: "Di mana melihat transparansi anggaran dan pembangunan desa?", jawaban: "Ringkasan APBDes (Anggaran Awal, Anggaran Perubahan, dan Realisasi) beserta progres pembangunan dapat dilihat langsung di menu Transparansi.", tautan: "/transparansi", label_tautan: "Buka Transparansi", tampil_di: "non-layanan" },
    { pertanyaan: "Bagaimana menghubungi perangkat desa di jam kerja?", jawaban: "Anda dapat menghubungi nomor telepon atau WhatsApp resmi kantor desa yang tertera pada bagian bawah beranda.", tautan: "/#kantor", label_tautan: "Kontak kantor desa", tampil_di: "non-layanan" },
  ]),

  // Belum ada di dokumen desa. Diisi lewat halaman admin.
  berita: [],
  apbdes: [
    { id: 1, tahun: 2026, jenis: "Pendapatan", uraian: "Pendapatan Desa", anggaran: 1600468000, anggaran_perubahan: null, realisasi: 0, urutan: 1 },
    { id: 2, tahun: 2026, jenis: "Belanja", uraian: "Belanja Desa", anggaran: 1529077915, anggaran_perubahan: null, realisasi: 0, urutan: 2 },
    { id: 3, tahun: 2026, jenis: "Penerimaan Pembiayaan", uraian: "Penerimaan Pembiayaan", anggaran: 5609915, anggaran_perubahan: null, realisasi: 0, urutan: 3 },
    { id: 4, tahun: 2026, jenis: "Pengeluaran Pembiayaan", uraian: "Pengeluaran Pembiayaan", anggaran: 77000000, anggaran_perubahan: null, realisasi: 0, urutan: 4 },
  ],
  apbdes_tahun: [
    { tahun: 2026, dasar_awal: "Peraturan Desa Nomor 8 Tahun 2025", dasar_perubahan: null, realisasi_per: null },
  ],
  pembangunan: [],
  produk_hukum: [],
  galeri: [],
};
