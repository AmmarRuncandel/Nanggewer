export interface NewsItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: "Pemerintahan" | "Pembangunan" | "Kegiatan Warga" | "Pengumuman";
  date: string;
  author: string;
  readTime: string;
  image: string;
  featured?: boolean;
}

export interface OfficialItem {
  name: string;
  role: string;
  nipOrPeriod: string;
  photo: string;
}

export interface UmkmItem {
  id: string;
  name: string;
  seller: string;
  category: "Kuliner" | "Kerajinan" | "Pertanian" | "Minuman";
  price: string;
  unit: string;
  description: string;
  phone: string;
  image: string;
}

export interface TourismItem {
  id: string;
  name: string;
  location: string;
  category: string;
  description: string;
  openHours: string;
  ticket: string;
  image: string;
}

export interface ApbdesItem {
  label: string;
  budget: number;
  realized: number;
  category: "Pendapatan" | "Belanja";
}

export interface ProjectItem {
  id: string;
  title: string;
  location: string;
  budget: string;
  progress: number;
  status: "Selesai" | "Berjalan" | "Perencanaan";
  year: string;
  image: string;
}

export interface HeroSlide {
  id: string;
  location?: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  highlights?: string[];
  image: string;
}

export const heroSlides: HeroSlide[] = [
  {
    id: "beranda",
    location: "Kecamatan Cikatomas, Kabupaten Tasikmalaya",
    title: "Portal Resmi Pemerintah Desa Nanggewer",
    description:
      "Pusat informasi publik, laporan anggaran desa, data kependudukan, dan layanan administrasi warga dalam satu portal.",
    ctaLabel: "Ajukan Surat Mandiri",
    ctaHref: "/layanan#surat-mandiri",
    secondaryLabel: "Lihat APBDes",
    secondaryHref: "/transparansi",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1800&q=80",
  },
  {
    id: "layanan-surat",
    title: "Layanan Surat Mandiri",
    description:
      "Ajukan surat keterangan domisili, usaha, tidak mampu, hingga pengantar SKCK langsung dari ponsel tanpa perlu antre di kantor desa.",
    ctaLabel: "Buat Surat Sekarang",
    ctaHref: "/layanan#surat-mandiri",
    secondaryLabel: "Cek Tagihan PBB",
    secondaryHref: "/layanan#cek-pbb",
    highlights: [
      "Cukup siapkan NIK 16 digit dan nomor WhatsApp aktif.",
      "Petugas pelayanan memverifikasi permohonan maksimal 1x24 jam kerja.",
      "Nomor registrasi langsung terbit setelah formulir dikirim.",
    ],
    image:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1800&q=80",
  },
  {
    id: "transparansi-apbdes",
    title: "Transparansi Anggaran Desa",
    description:
      "Warga dapat memantau langsung sumber pendapatan desa, rincian belanja setiap bidang, progres proyek fisik, serta peraturan desa yang berlaku.",
    ctaLabel: "Lihat APBDes 2026",
    ctaHref: "/transparansi",
    secondaryLabel: "Produk Hukum",
    secondaryHref: "/transparansi#produk-hukum",
    highlights: [
      "Rincian Dana Desa, Alokasi Dana Desa, dan Pendapatan Asli Desa.",
      "Laporan serapan anggaran dan progres pembangunan tiap dusun.",
      "Arsip Peraturan Desa dan Keputusan Kepala Desa terbuka untuk warga.",
    ],
    image:
      "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1800&q=80",
  },
  {
    id: "lapak-umkm",
    title: "Lapak UMKM Warga Nanggewer",
    description:
      "Etalase digital hasil bumi dan kerajinan warga binaan BUMDes, mulai dari gula aren organik, kopi gunung, beras pandan wangi, hingga anyaman bambu.",
    ctaLabel: "Kunjungi Lapak Desa",
    ctaHref: "/layanan#lapak-umkm",
    secondaryLabel: "Potensi Wisata",
    secondaryHref: "/profil#potensi",
    highlights: [
      "Produk langsung dari petani dan pengrajin lima dusun.",
      "Pemesanan terhubung langsung ke WhatsApp penjual.",
      "Mendukung perputaran ekonomi warga dan unit usaha BUMDes.",
    ],
    image:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1800&q=80",
  },
  {
    id: "pengaduan-warga",
    title: "Pengaduan dan Aspirasi Warga",
    description:
      "Sampaikan laporan kondisi jalan, irigasi, kebersihan lingkungan, atau saran pembangunan langsung kepada pemerintah desa dengan kode tiket pelacakan.",
    ctaLabel: "Kirim Pengaduan",
    ctaHref: "/layanan#pengaduan",
    secondaryLabel: "Profil Desa",
    secondaryHref: "/profil",
    highlights: [
      "Setiap laporan mendapatkan kode tiket unik untuk pelacakan.",
      "Diteruskan langsung ke kepala seksi sesuai bidang aduan.",
      "Terbuka untuk seluruh warga di lima dusun Desa Nanggewer.",
    ],
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1800&q=80",
  },
];

export const villageInfo = {
  name: "Desa Nanggewer",
  subdistrict: "Kecamatan Cikatomas",
  regency: "Kabupaten Tasikmalaya",
  province: "Jawa Barat",
  postalCode: "46193",
  address: "Jl. Raya Nanggewer No. 14, Kec. Cikatomas, Kab. Tasikmalaya, Jawa Barat 46193",
  email: "pemdes@nanggewer-tasikmalaya.desa.id",
  phone: "(0265) 548-219",
  whatsapp: "6281234567890",
  officeHours: "Senin – Jumat, 08.00 – 15.00 WIB",
  tagline: "Desa Mandiri, Asri, dan Transparan Berbasis Digital",
  heroImage:
    "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1800&q=80",
  kades: {
    name: "H. Dedi Suryadi, S.IP",
    role: "Kepala Desa Nanggewer",
    period: "Masa Jabatan 2022 – 2028",
    photo:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
    quote:
      "Portal digital ini kami hadirkan sebagai wujud keterbukaan informasi publik, percepatan layanan administrasi warga, serta etalase potensi ekonomi dan wisata Desa Nanggewer.",
    message:
      "Assalamu'alaikum warahmatullahi wabarakatuh. Melalui pemanfaatan teknologi informasi desa, seluruh warga kini dapat mengakses layanan surat secara mandiri, memantau realisasi APBDes secara transparan, serta memasarkan produk UMKM lokal agar semakin berdaya saing.",
  },
  vision:
    "Terwujudnya Desa Nanggewer yang Maju, Mandiri, Sejahtera, dan Berbudaya melalui Tata Kelola Pemerintahan yang Bersih serta Ekonomi Kerakyatan Berkelanjutan.",
  missions: [
    "Meningkatkan kualitas pelayanan publik desa yang cepat, mudah, dan terintegrasi secara digital.",
    "Mengelola keuangan dan pembangunan desa secara transparan, akuntabel, dan partisipatif.",
    "Menguatkan ekonomi warga melalui pengembangan BUMDes, pertanian modern, dan UMKM lokal.",
    "Melestarikan kearifan lokal, gotong royong, serta menjaga kelestarian lingkungan dan sumber air desa.",
    "Meningkatkan kualitas pendidikan, kesehatan ibu-anak melalui Posyandu, dan ketahanan sosial warga.",
  ],
  areaSummary: {
    totalArea: "842,5 Ha",
    hamlets: 5,
    rw: 10,
    rt: 34,
    altitude: "420 mdpl",
  },
};

export const populationStats = {
  total: 5842,
  families: 1846,
  male: 2954,
  female: 2888,
  voters: 4215,
  byAge: [
    { group: "0 – 14 Tahun (Anak)", count: 1290, percent: 22.1 },
    { group: "15 – 24 Tahun (Pemuda)", count: 985, percent: 16.9 },
    { group: "25 – 54 Tahun (Produktif)", count: 2540, percent: 43.5 },
    { group: "55+ Tahun (Lansia)", count: 1027, percent: 17.5 },
  ],
  byEducation: [
    { level: "Belum / Tidak Sekolah", count: 412 },
    { level: "SD / Sederajat", count: 1680 },
    { level: "SMP / Sederajat", count: 1425 },
    { level: "SMA / SMK / Sederajat", count: 1790 },
    { level: "Diploma / Sarjana (D3–S2)", count: 535 },
  ],
  byOccupation: [
    { job: "Petani & Pekebun", count: 1420, color: "#2A7C13" },
    { job: "Wiraswasta & Pedagang UMKM", count: 890, color: "#FFCB3D" },
    { job: "Karyawan Swasta", count: 645, color: "#3B9A1F" },
    { job: "Buruh Harian Lepas", count: 520, color: "#689F38" },
    { job: "PNS / TNI / Polri / Guru", count: 215, color: "#1C560B" },
    { job: "Pelajar / Mahasiswa / Lainnya", count: 2152, color: "#9E9E9E" },
  ],
  byHamlet: [
    { name: "Dusun Sukamaju", rw: 2, rt: 7, population: 1245 },
    { name: "Dusun Nanggewer Tengah", rw: 2, rt: 8, population: 1380 },
    { name: "Dusun Cikadu", rw: 2, rt: 6, population: 1092 },
    { name: "Dusun Pasir Salam", rw: 2, rt: 7, population: 1140 },
    { name: "Dusun Bojong Koneng", rw: 2, rt: 6, population: 985 },
  ],
};

export const officials: OfficialItem[] = [
  {
    name: "H. Dedi Suryadi, S.IP",
    role: "Kepala Desa",
    nipOrPeriod: "Periode 2022–2028",
    photo:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Asep Rahmat Hidayat",
    role: "Sekretaris Desa",
    nipOrPeriod: "Sekretariat Desa",
    photo:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Siti Nurjanah, S.Pd",
    role: "Kaur Keuangan",
    nipOrPeriod: "Pengelola APBDes",
    photo:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Ujang Kurniawan",
    role: "Kasi Pelayanan",
    nipOrPeriod: "Pelayanan Administrasi",
    photo:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Yusuf Maulana",
    role: "Kasi Kesejahteraan",
    nipOrPeriod: "Pembangunan & Sosial",
    photo:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Rina Marlina",
    role: "Kaur Tata Usaha & Umum",
    nipOrPeriod: "Arsip & Aset Desa",
    photo:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=500&q=80",
  },
];

export const newsItems: NewsItem[] = [
  {
    id: "1",
    slug: "musrenbangdes-rkpdes-2027",
    title: "Musrenbangdes Penyusunan RKPDes Tahun 2027 Fokus Ketahanan Pangan & Jalan Usaha Tani",
    excerpt:
      "Pemerintah Desa Nanggewer bersama BPD dan perwakilan 5 dusun menyepakati prioritas pembangunan infrastruktur irigasi serta penguatan modal BUMDes.",
    category: "Pemerintahan",
    date: "04 Desember 2026",
    author: "Admin Pemdes",
    readTime: "3 mnt baca",
    image:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80",
    featured: true,
  },
  {
    id: "2",
    slug: "panen-raya-padi-organik-cikadu",
    title: "Panen Raya Padi Organik Kelompok Tani Mekar Jaya Capai 7,2 Ton Per Hektare",
    excerpt:
      "Penerapan pupuk kompos mandiri dan sistem irigasi tetes di Dusun Cikadu berhasil meningkatkan produktivitas gabah kering panen musim ini.",
    category: "Kegiatan Warga",
    date: "29 November 2026",
    author: "Kasi Kesejahteraan",
    readTime: "4 mnt baca",
    image:
      "https://images.unsplash.com/photo-1536657464919-892534f60d6e?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "3",
    slug: "rabat-beton-jalan-dusun-pasir-salam",
    title: "Pembangunan Rabat Beton Jalan Lingkungan Dusun Pasir Salam Rampung 100%",
    excerpt:
      "Akses sepanjang 620 meter kini mempermudah distribusi hasil kebun warga dan akses anak sekolah menuju jalan utama kecamatan.",
    category: "Pembangunan",
    date: "21 November 2026",
    author: "Tim Pelaksana Kegiatan",
    readTime: "2 mnt baca",
    image:
      "https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "4",
    slug: "jadwal-posyandu-dan-cek-kesehatan-desember",
    title: "Jadwal Posyandu Balita, Lansia, dan Pemberian Vitamin Desa Bulan Desember 2026",
    excerpt:
      "Pelayanan kesehatan terpadu dilaksanakan serentak di 5 pos dusun mulai pukul 08.30 WIB dengan dukungan kader PKK dan Bidan Desa.",
    category: "Pengumuman",
    date: "15 November 2026",
    author: "Kader Posyandu",
    readTime: "2 mnt baca",
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "5",
    slug: "pelatihan-digital-marketing-umkm-nanggewer",
    title: "35 Pelaku UMKM Desa Nanggewer Ikuti Pelatihan Kemasan & Pemasaran Online",
    excerpt:
      "BUMDes Mitra Mandiri memfasilitasi foto produk dan pendaftaran lapak digital bagi pengrajin anyaman bambu serta olahan gula aren.",
    category: "Kegiatan Warga",
    date: "08 November 2026",
    author: "BUMDes Nanggewer",
    readTime: "3 mnt baca",
    image:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1000&q=80",
  },
];

export const apbdesSummary = {
  year: "2026",
  totalIncome: 1985000000,
  totalSpending: 1942500000,
  realizedPercent: 86.4,
  items: [
    {
      label: "Dana Desa (DD)",
      budget: 1145000000,
      realized: 1145000000,
      category: "Pendapatan",
    },
    {
      label: "Alokasi Dana Desa (ADD)",
      budget: 520000000,
      realized: 495000000,
      category: "Pendapatan",
    },
    {
      label: "Bagi Hasil Pajak & Retribusi",
      budget: 185000000,
      realized: 162000000,
      category: "Pendapatan",
    },
    {
      label: "Pendapatan Asli Desa (PADes & BUMDes)",
      budget: 135000000,
      realized: 121500000,
      category: "Pendapatan",
    },
    {
      label: "Bidang Penyelenggaraan Pemerintahan Desa",
      budget: 560000000,
      realized: 512000000,
      category: "Belanja",
    },
    {
      label: "Bidang Pelaksanaan Pembangunan Desa",
      budget: 825000000,
      realized: 738000000,
      category: "Belanja",
    },
    {
      label: "Bidang Pembinaan Kemasyarakatan",
      budget: 215000000,
      realized: 184000000,
      category: "Belanja",
    },
    {
      label: "Bidang Pemberdayaan Masyarakat",
      budget: 242500000,
      realized: 196000000,
      category: "Belanja",
    },
    {
      label: "Penanggulangan Bencana & BLT Desa",
      budget: 100000000,
      realized: 88000000,
      category: "Belanja",
    },
  ] as ApbdesItem[],
};

export const developmentProjects: ProjectItem[] = [
  {
    id: "p1",
    title: "Rabat Beton Jalan Lingkungan Dusun Pasir Salam",
    location: "Dusun Pasir Salam RT 03/07",
    budget: "Rp 218.500.000",
    progress: 100,
    status: "Selesai",
    year: "2026",
    image:
      "https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "p2",
    title: "Rehabilitasi Saluran Irigasi Tersier Blok Cikadu",
    location: "Dusun Cikadu RW 05",
    budget: "Rp 164.000.000",
    progress: 85,
    status: "Berjalan",
    year: "2026",
    image:
      "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "p3",
    title: "Pembangunan Gedung Posyandu Terpadu Melati",
    location: "Dusun Nanggewer Tengah",
    budget: "Rp 145.000.000",
    progress: 100,
    status: "Selesai",
    year: "2026",
    image:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=900&q=80",
  },
];

export const umkmItems: UmkmItem[] = [
  {
    id: "u1",
    name: "Gula Aren Semut Organik Nanggewer",
    seller: "Koperasi Tani Aren Jaya",
    category: "Kuliner",
    price: "Rp 28.000",
    unit: "Pouch 250g",
    description:
      "Gula aren murni hasil sadapan nira pegunungan tanpa campuran pengawet, cocok untuk seduhan kopi dan kue tradisional.",
    phone: "6281234567890",
    image:
      "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "u2",
    name: "Kopi Robusta Gunung Nanggewer",
    seller: "Roastery Saung Kopi",
    category: "Minuman",
    price: "Rp 45.000",
    unit: "Kemasan 200g",
    description:
      "Biji kopi petik merah dari kebun rakyat ketinggian 450 mdpl, disangrai medium roast dengan aroma karamel dan cokelat.",
    phone: "6281234567890",
    image:
      "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "u3",
    name: "Anyaman Bambu Hantaran & Tudung Saji",
    seller: "Sanggar Kriya Bojong Koneng",
    category: "Kerajinan",
    price: "Rp 65.000",
    unit: "Per Paket",
    description:
      "Kerajinan tangan anyaman bambu halus karya pengrajin Dusun Bojong Koneng dengan finishing vernis alami ramah lingkungan.",
    phone: "6281234567890",
    image:
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "u4",
    name: "Beras Pandan Wangi Organik",
    seller: "BUMDes Mitra Mandiri",
    category: "Pertanian",
    price: "Rp 78.000",
    unit: "Karung 5 Kg",
    description:
      "Beras pulen alami bebas pestisida kimia dari sawah terasering Dusun Cikadu, digiling segar setiap minggu.",
    phone: "6281234567890",
    image:
      "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=900&q=80",
  },
];

export const tourismItems: TourismItem[] = [
  {
    id: "t1",
    name: "Curug Batu Ampar Nanggewer",
    location: "Dusun Pasir Salam",
    category: "Wisata Alam",
    description:
      "Air terjun bertingkat dengan kolam alami jernih di tengah rindangnya hutan bambu dan pepohonan pinus.",
    openHours: "07.00 – 17.00 WIB",
    ticket: "Rp 10.000 / orang",
    image:
      "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "t2",
    name: "Agrowisata Terasering Cikadu",
    location: "Dusun Cikadu",
    category: "Wisata Edukasi",
    description:
      "Hamparan sawah berundak dengan jalur trekking pagi, saung kuliner khas Sunda, dan edukasi tanam padi untuk pelajar.",
    openHours: "06.00 – 18.00 WIB",
    ticket: "Rp 5.000 / orang",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "t3",
    name: "Bukit Panorama Sunda",
    location: "Dusun Sukamaju",
    category: "Camping & Sunrise",
    description:
      "Spot berkemah keluarga dan menikmati matahari terbit di atas hamparan kabut lembah Desa Nanggewer.",
    openHours: "24 Jam",
    ticket: "Rp 15.000 / orang",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80",
  },
];

export const legalProducts = [
  {
    no: "Perdes No. 01 Tahun 2026",
    title: "Anggaran Pendapatan dan Belanja Desa (APBDes) Tahun Anggaran 2026",
    date: "12 Januari 2026",
    category: "Peraturan Desa",
  },
  {
    no: "Perdes No. 02 Tahun 2026",
    title: "Pengelolaan Sampah Terpadu dan Kebersihan Lingkungan Berbasis Dusun",
    date: "18 Maret 2026",
    category: "Peraturan Desa",
  },
  {
    no: "Perkades No. 04 Tahun 2026",
    title: "Penetapan Keluarga Penerima Manfaat BLT Dana Desa Tahun 2026",
    date: "04 Februari 2026",
    category: "Peraturan Kepala Desa",
  },
  {
    no: "SK Kades No. 11 Tahun 2026",
    title: "Pembentukan Pengurus Karang Taruna Bhakti Mandiri Periode 2026–2029",
    date: "22 Mei 2026",
    category: "Keputusan Kepala Desa",
  },
];

export const institutions = [
  {
    abbr: "BPD",
    name: "Badan Permusyawaratan Desa",
    chair: "H. Endang Kusmana",
    members: "9 Anggota",
    focus: "Menampung aspirasi warga, membahas Rancangan Perdes, dan mengawasi kinerja Pemdes.",
  },
  {
    abbr: "LPM",
    name: "Lembaga Pemberdayaan Masyarakat",
    chair: "Drs. Tata Suhendar",
    members: "12 Anggota",
    focus: "Mitra perencanaan dan penggerak partisipasi swadaya pembangunan di tiap dusun.",
  },
  {
    abbr: "PKK",
    name: "Tim Penggerak PKK Desa",
    chair: "Ny. Hj. Lilis Suryadi",
    members: "45 Kader",
    focus: "Ketahanan keluarga, Posyandu balita & lansia, serta pelatihan keterampilan ibu rumah tangga.",
  },
  {
    abbr: "KT",
    name: "Karang Taruna Bhakti Mandiri",
    chair: "Rizki Fauzan, S.Kom",
    members: "68 Pemuda",
    focus: "Olahraga, kreativitas pemuda, literasi digital desa, dan relawan tanggap bencana.",
  },
  {
    abbr: "BUMDes",
    name: "BUMDes Mitra Mandiri Nanggewer",
    chair: "Dadan Hermawan, S.E",
    members: "4 Unit Usaha",
    focus: "Pengelolaan pasar desa, lapak UMKM, simpan pinjam mikro, dan wisata desa.",
  },
  {
    abbr: "Linmas",
    name: "Satlinmas Desa Nanggewer",
    chair: "Komarudin",
    members: "20 Personel",
    focus: "Keamanan lingkungan, ketertiban kegiatan warga, serta kesiapsiagaan kebencanaan.",
  },
];

export const galleryImages = [
  {
    title: "Pemandangan Sawah Terasering Pagi Hari",
    category: "Alam Desa",
    url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Musyawarah Perencanaan Pembangunan Desa",
    category: "Pemerintahan",
    url: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Panen Padi Bersama Kelompok Tani",
    category: "Pertanian",
    url: "https://images.unsplash.com/photo-1536657464919-892534f60d6e?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Pesona Air Terjun Curug Batu Ampar",
    category: "Wisata",
    url: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Pelatihan UMKM & Kemasan Produk Lokal",
    category: "Ekonomi",
    url: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Lembah Hijau Bukit Panorama Sunda",
    category: "Alam Desa",
    url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80",
  },
];

export function formatRupiah(value: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}
