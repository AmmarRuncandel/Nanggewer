-- =====================================================================
-- Data awal Desa Nanggewer, disalin dari dokumen resmi tahun 2026.
-- Dibuat otomatis oleh scripts/buat-seed.mjs. Jangan diubah langsung.
-- Baris yang sudah ada tidak ditimpa, jadi editan admin tetap aman.
-- =====================================================================

insert into public.profil_desa (id, nama, kecamatan, kabupaten, provinsi, kode_pos, alamat, email, telepon, whatsapp, jam_layanan, motto, arti_motto, kutipan_kades, visi, misi, sejarah, tahun_berdiri, luas_ha, jumlah_rt, jumlah_rw, ketinggian_mdpl, suhu, curah_hujan, batas_utara, batas_selatan, batas_timur, batas_barat, jarak_kecamatan, jarak_kabupaten, jarak_provinsi, latitude, longitude, peta_url, periode_data) values
  (1, 'Desa Nanggewer', 'Pagerageung', 'Tasikmalaya', 'Jawa Barat', '46158', 'Jl. Nanggewer No. 17, Kec. Pagerageung, Kab. Tasikmalaya, Jawa Barat 46158', 'desananggewer17@gmail.com', null, null, null, 'Cai Nu Jadi Mukti', 'Air yang menjadi sumber kemakmuran', 'Profil desa ini dapat dipakai sebagai bahan kajian untuk menentukan langkah ke depan, untuk menjadikan Desa Nanggewer sebagai desa yang mandiri, sejahtera lahir dan batin, sesuai dengan prinsip-prinsip demokrasi, pemerataan, dan keadilan.', null, '{}', 'Menurut cerita turun-temurun, Nanggewer bermula dari lima bersaudara asal Sumedang Larang: Sangkleng, Kidang, Jidang, Gajig, dan Bonan. Setelah menumpas gerombolan penjahat, kelimanya disalahkan atas penghakiman massa yang terjadi. Mereka tidak menerima putusan itu dan pergi menuju Gunung Cakrabuana.

Bonan meninggal dalam perjalanan karena lukanya. Empat saudara yang tersisa berpencar di kaki gunung. Gajig sempat bertapa di dekat sungai, di tempat yang kini bernama Pangkalan. Ia tidak lama di sana karena selalu terganggu suara yang membentak, dalam bahasa Sunda disebut nyenghor atau nyarenghor. Dari situlah nama Kampung Nyalenghor.

Gajig lalu pergi ke selatan, membangun gubuk di lereng yang disebut Lamping, dan membuka kampung serta sawah. Dari sana ia pindah ke daerah pesawahan yang sekarang dikenal sebagai Kampung Nanggewer. Nama Nanggewer diceritakan berasal dari kata Nangeran, tempat tinggal pangeran, karena Gajig dianggap pangeran dari Sumedang.

Desa Nanggewer berdiri pada tahun 1895. Kuwu pertamanya, Arsamanggala atau Haji Bahrum, mendapat bintang dari Bupati Tasikmalaya dan dikenal dengan julukan Kuwu Bintang.', 1895, 1427, 25, 10, 850, '20–32 °C', '2.700–3.000 mm per tahun', 'Desa Guranteng', 'Desa Pagerageung', 'Desa Sukadana', 'Desa Sukapada', '± 1,6 km, 5 menit berkendara', '± 39 km, 1 jam 9 menit berkendara', '± 91 km, 2 jam 54 menit berkendara', -7.0987863, 108.1616425, '/desa/peta.webp', 'November 2026')
on conflict do nothing;

insert into public.dusun (nama, kepala, jumlah_kk, laki, perempuan, luas_pemukiman, luas_sawah, luas_kebun_hutan, luas_fasilitas, id, urutan) values
  ('Nyalenghor', 'Ahmad Rahayu', 297, 488, 466, 72.875, 136.115, 165.325, 1.2, 1, 1),
  ('Nanggewer', 'Yudi Risma Risandi, S.Pd.I.', 453, 697, 657, 95.532, 86.425, 112.228, 4.13, 2, 2),
  ('Cibungur', 'Odin Komarudin', 351, 545, 524, 42.282, 20.412, 64.123, 0.795, 3, 3),
  ('Cihalisan', 'Eep Rudi Nurihsan', 427, 673, 597, 91.315, 115.332, 144.334, 1.235, 4, 4),
  ('Lampegan', 'Emus Mustaqim', 526, 774, 730, 102.631, 82.542, 85.821, 2.348, 5, 5)
on conflict do nothing;
select setval(pg_get_serial_sequence('public.dusun', 'id'), (select max(id) from public.dusun));

insert into public.aparatur (nama, jabatan, kelompok, wilayah, nipd, foto_url, tugas, id, urutan) values
  ('Endang Sunarli', 'Kepala Desa', 'Kepala Desa', null, null, '/aparatur/endang-sunarli.webp', 'Memimpin penyelenggaraan pemerintahan desa, pembangunan, pembinaan, dan pemberdayaan masyarakat.', 1, 1),
  ('Ikin Bunyamin', 'Sekretaris Desa', 'Sekretaris Desa', null, null, '/aparatur/ikin-bunyamin.webp', 'Memimpin sekretariat desa dan membantu Kepala Desa dalam bidang administrasi pemerintahan.', 2, 2),
  ('Gina Nabila, S.I.P.', 'Kaur Tata Usaha dan Umum', 'Kepala Urusan', null, null, '/aparatur/gina-nabila.webp', 'Mengurus surat-menyurat, arsip, aset, dan keperluan rumah tangga kantor desa.', 3, 3),
  ('Dery Samsul Ma’arif', 'Kaur Keuangan', 'Kepala Urusan', null, null, '/aparatur/dery-samsul-maarif.webp', 'Mengurus administrasi keuangan desa, termasuk penerimaan dan pengeluaran.', 4, 4),
  ('T.M. Darda Iskandar, S.E.', 'Kaur Perencanaan', 'Kepala Urusan', null, null, '/aparatur/darda-iskandar.webp', 'Menyusun rencana anggaran, menginventarisasi data pembangunan, dan menyiapkan laporan.', 5, 5),
  ('Atep Kholiludin, S.I.P.', 'Kasi Pemerintahan', 'Kepala Seksi', null, null, '/aparatur/atep-kholiludin.webp', 'Mengelola administrasi kependudukan, pertanahan, ketertiban, dan penataan wilayah.', 6, 6),
  ('Sandi Setiadi', 'Kasi Kesejahteraan', 'Kepala Seksi', null, null, '/aparatur/sandi-setiadi.webp', 'Melaksanakan pembangunan sarana desa serta program pendidikan, kesehatan, dan pemberdayaan.', 7, 7),
  ('Ade Darusalam', 'Kasi Pelayanan', 'Kepala Seksi', null, null, '/aparatur/ade-darusalam.webp', 'Melayani kebutuhan warga dan membina partisipasi, nilai sosial budaya, serta keagamaan.', 8, 8),
  ('Ahmad Rahayu', 'Kepala Kewilayahan', 'Kepala Kewilayahan', 'Nyalenghor', null, '/aparatur/ahmad-rahayu.webp', null, 9, 9),
  ('Yudi Risma Risandi, S.Pd.I.', 'Kepala Kewilayahan', 'Kepala Kewilayahan', 'Nanggewer', null, '/aparatur/yudi-risma-risandi.webp', null, 10, 10),
  ('Odin Komarudin', 'Kepala Kewilayahan', 'Kepala Kewilayahan', 'Cibungur', null, '/aparatur/odin-komarudin.webp', null, 11, 11),
  ('Eep Rudi Nurihsan', 'Kepala Kewilayahan', 'Kepala Kewilayahan', 'Cihalisan', null, '/aparatur/eep-rudi-nurihsan.webp', null, 12, 12),
  ('Emus Mustaqim', 'Kepala Kewilayahan', 'Kepala Kewilayahan', 'Lampegan', null, '/aparatur/emus-mustaqim.webp', null, 13, 13),
  ('Kokom Komalasari, S.M.', 'Staf Pemerintah Desa', 'Staf', null, null, '/aparatur/kokom-komalasari.webp', null, 14, 14)
on conflict do nothing;
select setval(pg_get_serial_sequence('public.aparatur', 'id'), (select max(id) from public.aparatur));

insert into public.lembaga (singkatan, nama, deskripsi, id, urutan) values
  ('BPD', 'Badan Permusyawaratan Desa', 'Membahas rancangan peraturan desa, menampung aspirasi warga, dan mengawasi kinerja Kepala Desa.', 1, 1),
  ('LPM', 'Lembaga Pemberdayaan Masyarakat', 'Menyusun rencana pembangunan secara partisipatif, lalu menggerakkan, melaksanakan, dan mengendalikannya.', 2, 2),
  ('PKK', 'Pemberdayaan Kesejahteraan Keluarga', 'Empat kelompok kerja (Pokja) yang bergerak di bidang kesejahteraan keluarga.', 3, 3),
  ('Karang Taruna', 'Karang Taruna Buana Putera', 'Wadah generasi muda desa, terutama di bidang usaha kesejahteraan sosial.', 4, 4),
  ('Satlinmas', 'Satuan Perlindungan Masyarakat', 'Membantu penanganan bencana serta memelihara keamanan, ketenteraman, dan ketertiban warga.', 5, 5)
on conflict do nothing;
select setval(pg_get_serial_sequence('public.lembaga', 'id'), (select max(id) from public.lembaga));

insert into public.lembaga_anggota (lembaga_id, nama, jabatan, bagian, kampung, id, urutan) values
  (1, 'Endang Koko', 'Ketua', null, 'Cibungur', 1, 1),
  (1, 'Imas Kurnia, S.Pd.SD.', 'Anggota', null, 'Nanggewer', 2, 2),
  (1, 'Komarudin', 'Anggota', null, 'Nyalenghor', 3, 3),
  (1, 'H. Tatang', 'Anggota', null, 'Nanggewer', 4, 4),
  (1, 'Aan Juanda', 'Anggota', null, 'Cibungur', 5, 5),
  (1, 'Memed Subekti', 'Anggota', null, 'Cihalisan', 6, 6),
  (1, 'Uun Harun', 'Anggota', null, 'Cihalisan', 7, 7),
  (1, 'Omos', 'Anggota', null, 'Lampegan', 8, 8),
  (1, 'Jejen Jaenal M.', 'Anggota', null, 'Lampegan', 9, 9),
  (2, 'Oleh', 'Ketua', null, null, 10, 10),
  (2, 'Uneb Zaenudin', 'Sekretaris', null, null, 11, 11),
  (2, 'Kusnadi', 'Bendahara', null, null, 12, 12),
  (2, 'Irfan Fauzy Abdurrahman', 'Bidang Penyerapan Aspirasi Masyarakat', null, null, 13, 13),
  (2, 'Samsudin Rijal', 'Bidang Penyerapan Aspirasi Masyarakat', null, null, 14, 14),
  (2, 'Engkus Kusnadi', 'Bidang Penyerapan Aspirasi Masyarakat', null, null, 15, 15),
  (3, 'Tuti, S.Pd.SD.', 'Ketua', 'Pengurus inti', 'Nanggewer', 16, 16),
  (3, 'Siti Nurjanah', 'Wakil Ketua', 'Pengurus inti', 'Cibungur', 17, 17),
  (3, 'Lidia Septi Saputri', 'Sekretaris', 'Pengurus inti', 'Lampegan', 18, 18),
  (3, 'Erna', 'Bendahara', 'Pengurus inti', 'Cibungur', 19, 19),
  (3, 'Diah Rodiah', 'Ketua', 'Pokja I', 'Cibungur', 20, 20),
  (3, 'Yuni Khoerunnisa', 'Wakil Ketua', 'Pokja I', 'Cibungur', 21, 21),
  (3, 'Siti Nurjanah', 'Anggota', 'Pokja I', 'Cibungur', 22, 22),
  (3, 'Apong Didah', 'Anggota', 'Pokja I', 'Nyalenghor', 23, 23),
  (3, 'E. Kuraesin', 'Anggota', 'Pokja I', 'Cihalisan', 24, 24),
  (3, 'Nonoh Hasanah', 'Anggota', 'Pokja I', 'Lampegan', 25, 25),
  (3, 'Ukoh Rokayah, S.Pd.I.', 'Ketua', 'Pokja II', 'Nyalenghor', 26, 26),
  (3, 'Nina Kurnia', 'Wakil Ketua', 'Pokja II', 'Nyalenghor', 27, 27),
  (3, 'Nopi Hanipah', 'Anggota', 'Pokja II', 'Lampegan', 28, 28),
  (3, 'Dea Rizki Amalia', 'Anggota', 'Pokja II', 'Lampegan', 29, 29),
  (3, 'Herti Yulistia Dewi, S.Pd.I.', 'Anggota', 'Pokja II', 'Nanggewer', 30, 30),
  (3, 'Ranti Nurulaeni, S.Pd.I.', 'Anggota', 'Pokja II', 'Nanggewer', 31, 31),
  (3, 'Titin Supriyatin', 'Ketua', 'Pokja III', 'Cibungur', 32, 32),
  (3, 'Renny Anggraeni Seba', 'Wakil Ketua', 'Pokja III', 'Nanggewer', 33, 33),
  (3, 'Linda Yulianti', 'Anggota', 'Pokja III', 'Cibungur', 34, 34),
  (3, 'Jemi Juniati', 'Anggota', 'Pokja III', 'Nanggewer', 35, 35),
  (3, 'Nena Komala', 'Anggota', 'Pokja III', 'Nanggewer', 36, 36),
  (3, 'Enung', 'Anggota', 'Pokja III', 'Nanggewer', 37, 37),
  (3, 'Cucu Novianti', 'Anggota', 'Pokja III', 'Cihalisan', 38, 38),
  (3, 'Astri Yuli Sahara', 'Ketua', 'Pokja IV', 'Cihalisan', 39, 39),
  (3, 'Dede Rasyidah Rahmah', 'Wakil Ketua', 'Pokja IV', 'Nanggewer', 40, 40),
  (3, 'Fatmawati', 'Anggota', 'Pokja IV', 'Nanggewer', 41, 41),
  (3, 'Yoyoh Amaliyah', 'Anggota', 'Pokja IV', 'Nyalenghor', 42, 42),
  (3, 'Ani Handayani', 'Anggota', 'Pokja IV', 'Lampegan', 43, 43),
  (3, 'Neli Amnesti', 'Anggota', 'Pokja IV', 'Cihalisan', 44, 44),
  (3, 'Elin Marlina', 'Anggota', 'Pokja IV', 'Nanggewer', 45, 45),
  (3, 'Didah Saadah', 'Anggota', 'Pokja IV', 'Nanggewer', 46, 46),
  (3, 'Ai Nunung Nurmalia', 'Anggota', 'Pokja IV', 'Cihalisan', 47, 47),
  (4, 'Endang Sunarli', 'Pelindung', 'Pembina', null, 48, 48),
  (4, 'Kusnadi', 'Penasihat', 'Pembina', null, 49, 49),
  (4, 'Tatang Suryana', 'Penasihat', 'Pembina', null, 50, 50),
  (4, 'Samsudin Rizal', 'Penasihat', 'Pembina', null, 51, 51),
  (4, 'Jajat Sudrajat', 'Penasihat', 'Pembina', null, 52, 52),
  (4, 'Oleh', 'Penasihat', 'Pembina', null, 53, 53),
  (4, 'Yudi Cahya Permadi', 'Ketua', 'Pengurus inti', null, 54, 54),
  (4, 'Didin', 'Wakil Ketua', 'Pengurus inti', null, 55, 55),
  (4, 'Yayan', 'Wakil Ketua', 'Pengurus inti', null, 56, 56),
  (4, 'Adam', 'Wakil Ketua', 'Pengurus inti', null, 57, 57),
  (4, 'Nanang', 'Wakil Ketua', 'Pengurus inti', null, 58, 58),
  (4, 'Dede Tian Suryanulloh', 'Sekretaris', 'Pengurus inti', null, 59, 59),
  (4, 'Wawan Suwanda', 'Bendahara', 'Pengurus inti', null, 60, 60),
  (4, 'Iwan Ridwan', 'Keanggotaan', 'Divisi', null, 61, 61),
  (4, 'Undang Hilman Permadi', 'Pendidikan dan Keagamaan', 'Divisi', null, 62, 62),
  (4, 'Dudi', 'Seni, Budaya, dan Pariwisata', 'Divisi', null, 63, 63),
  (4, 'Enjam Nurjaman', 'Olahraga', 'Divisi', null, 64, 64),
  (4, 'Adi Guna Zulfikar', 'Sosial Ekonomi', 'Divisi', null, 65, 65),
  (4, 'Opik', 'Keamanan', 'Divisi', null, 66, 66),
  (5, 'Endang Sunarli', 'Kepala Satlinmas', null, null, 67, 67),
  (5, 'Atep Kholiludin, S.I.P.', 'Kepala Pelaksana', null, null, 68, 68),
  (5, 'Dudi', 'Komandan Regu', null, null, 69, 69),
  (5, 'Dede Yana', 'Anggota', null, null, 70, 70),
  (5, 'Djaenudin', 'Anggota', null, null, 71, 71),
  (5, 'Aep Saripudin', 'Anggota', null, null, 72, 72),
  (5, 'Didin Saripudin', 'Anggota', null, null, 73, 73),
  (5, 'Ocid Rosidin', 'Anggota', null, null, 74, 74),
  (5, 'Ucup', 'Anggota', null, null, 75, 75),
  (5, 'Ojo', 'Anggota', null, null, 76, 76),
  (5, 'Nandang Jaenudin', 'Anggota', null, null, 77, 77),
  (5, 'Ganjar', 'Anggota', null, null, 78, 78),
  (5, 'Koharudin', 'Anggota', null, null, 79, 79),
  (5, 'Engkus Kusnadi', 'Anggota', null, null, 80, 80),
  (5, 'Risnan Pirmansyah', 'Anggota', null, null, 81, 81),
  (5, 'Uyo', 'Anggota', null, null, 82, 82),
  (5, 'Aman', 'Anggota', null, null, 83, 83),
  (5, 'Maman', 'Anggota', null, null, 84, 84),
  (5, 'Ucu Yusup', 'Anggota', null, null, 85, 85),
  (5, 'Akim Kurniawan', 'Anggota', null, null, 86, 86),
  (5, 'Ili', 'Anggota', null, null, 87, 87),
  (5, 'Ade Komar', 'Anggota', null, null, 88, 88),
  (5, 'Saripudin', 'Anggota', null, null, 89, 89),
  (5, 'Lukman', 'Anggota', null, null, 90, 90),
  (5, 'Rustandi', 'Anggota', null, null, 91, 91)
on conflict do nothing;
select setval(pg_get_serial_sequence('public.lembaga_anggota', 'id'), (select max(id) from public.lembaga_anggota));

insert into public.riwayat_kades (nama, mulai, selesai, keterangan, id, urutan) values
  ('Bahrum Arsamanggala', 1895, '1910', 'Kuwu Bintang', 1, 1),
  ('Sura Disastra', 1910, '1925', null, 2, 2),
  ('Suwarna', 1925, '1935', null, 3, 3),
  ('Sukarta', 1935, '1945', null, 4, 4),
  ('Sumirta', 1945, '1959', null, 5, 5),
  ('Bisri', 1956, '1969', null, 6, 6),
  ('Udin Samsudin', 1969, '1973', null, 7, 7),
  ('E. Kusyana', 1976, '1984', null, 8, 8),
  ('Ado Koharudin', 1985, '1988', null, 9, 9),
  ('Suwardi', 1988, '1998', null, 10, 10),
  ('Asep Tisna Permana', 1999, '2004', null, 11, 11),
  ('D.E. Sulaeman', 2005, '2011', null, 12, 12),
  ('Asep Cahya Waluya', 2011, '2017', null, 13, 13),
  ('Mimid', 2017, '2017', 'Wafat saat menjabat', 14, 14),
  ('Endang Sunarli', 2018, '2023', 'Pengganti antarwaktu', 15, 15),
  ('Endang Sunarli', 2023, null, null, 16, 16)
on conflict do nothing;
select setval(pg_get_serial_sequence('public.riwayat_kades', 'id'), (select max(id) from public.riwayat_kades));

insert into public.statistik (kategori, label, laki, perempuan, jumlah, id, urutan) values
  ('umur', '0–5', 244, 230, 474, 1, 1),
  ('umur', '6–12', 390, 320, 710, 2, 2),
  ('umur', '13–15', 159, 164, 323, 3, 3),
  ('umur', '16–19', 196, 219, 415, 4, 4),
  ('umur', '20–24', 263, 235, 498, 5, 5),
  ('umur', '25–29', 273, 216, 489, 6, 6),
  ('umur', '30–34', 253, 242, 495, 7, 7),
  ('umur', '35–39', 206, 188, 394, 8, 8),
  ('umur', '40–44', 227, 204, 431, 9, 9),
  ('umur', '45–49', 208, 182, 390, 10, 10),
  ('umur', '50–54', 189, 212, 401, 11, 11),
  ('umur', '55–59', 170, 167, 337, 12, 12),
  ('umur', '60–64', 166, 166, 332, 13, 13),
  ('umur', '65+', 233, 229, 462, 14, 14),
  ('pendidikan', 'TK', null, null, 688, 15, 15),
  ('pendidikan', 'SD', null, null, 665, 16, 16),
  ('pendidikan', 'SMP', null, null, 300, 17, 17),
  ('pendidikan', 'SMA', null, null, 427, 18, 18),
  ('pendidikan', 'D1', null, null, 12, 19, 19),
  ('pendidikan', 'D2', null, null, 10, 20, 20),
  ('pendidikan', 'D3', null, null, 12, 21, 21),
  ('pendidikan', 'D4/S1', null, null, 38, 22, 22),
  ('pendidikan', 'S2', null, null, 1, 23, 23),
  ('pekerjaan', 'Pedagang', null, null, 561, 24, 24),
  ('pekerjaan', 'Buruh tani', null, null, 345, 25, 25),
  ('pekerjaan', 'Petani', null, null, 324, 26, 26),
  ('pekerjaan', 'Pengrajin', null, null, 127, 27, 27),
  ('pekerjaan', 'Pegawai swasta', null, null, 85, 28, 28),
  ('pekerjaan', 'PNS', null, null, 32, 29, 29),
  ('pekerjaan', 'Peternak', null, null, 25, 30, 30),
  ('pekerjaan', 'TNI/Polisi', null, null, 2, 31, 31),
  ('pekerjaan', 'Lain-lain', null, null, 2497, 32, 32)
on conflict do nothing;
select setval(pg_get_serial_sequence('public.statistik', 'id'), (select max(id) from public.statistik));

insert into public.fasilitas (kategori, nama, jumlah, satuan, lokasi, id, urutan) values
  ('Pendidikan', 'PAUD Miftahul Huda', 1, 'sekolah', 'Nanggewer', 1, 1),
  ('Pendidikan', 'PAUD Al-Latif', 1, 'sekolah', 'Nyalenghor', 2, 2),
  ('Pendidikan', 'PAUD Al-Barokah', 1, 'sekolah', 'Cibungur', 3, 3),
  ('Pendidikan', 'PAUD Nurul Ulum', 1, 'sekolah', 'Cihalisan', 4, 4),
  ('Pendidikan', 'PAUD Al-Hidayah', 1, 'sekolah', 'Lampegan', 5, 5),
  ('Pendidikan', 'PAUD Ar-Rosyadi', 1, 'sekolah', 'Lampegan', 6, 6),
  ('Pendidikan', 'PAUD Miftahussalam', 1, 'sekolah', 'Lampegan', 7, 7),
  ('Pendidikan', 'SD Negeri Nanggewer', 1, 'sekolah', 'Nanggewer', 8, 8),
  ('Pendidikan', 'MI Al Ikhlas', 1, 'sekolah', 'Nyalenghor', 9, 9),
  ('Pendidikan', 'MI Al Iqomah', 1, 'sekolah', 'Cibungur', 10, 10),
  ('Pendidikan', 'SD Negeri Nanggasari', 1, 'sekolah', 'Cihalisan', 11, 11),
  ('Pendidikan', 'MI Al Hidayah', 1, 'sekolah', 'Lampegan', 12, 12),
  ('Kesehatan', 'Puskesmas Pembantu', 1, 'buah', null, 13, 13),
  ('Kesehatan', 'Posyandu', 5, 'buah', null, 14, 14),
  ('Kesehatan', 'Bidan', 1, 'orang', null, 15, 15),
  ('Ibadah', 'Masjid', 8, 'buah', null, 16, 16),
  ('Ibadah', 'Musala', 45, 'buah', null, 17, 17),
  ('Ekonomi', 'Industri rumah tangga', 200, 'buah', null, 18, 18),
  ('Ekonomi', 'Warung', 40, 'buah', null, 19, 19),
  ('Ekonomi', 'Perusahaan kecil', 27, 'buah', null, 20, 20),
  ('Ekonomi', 'Perusahaan sedang', 18, 'buah', null, 21, 21),
  ('Ekonomi', 'Toko', 12, 'buah', null, 22, 22),
  ('Ekonomi', 'BUMDes', 1, 'buah', null, 23, 23),
  ('Ekonomi', 'Koperasi Desa Merah Putih', 1, 'buah', null, 24, 24)
on conflict do nothing;
select setval(pg_get_serial_sequence('public.fasilitas', 'id'), (select max(id) from public.fasilitas));

insert into public.wisata (nama, kategori, lokasi, jarak_km, deskripsi, akses, foto_url, ilustrasi, kegiatan, id, urutan) values
  ('Wisata Alam Cipatani', 'Wisata Alam', 'Kampung Nanggewer', 0.5, 'Bendungan irigasi yang ditata warga menjadi tempat bermain air. Airnya dingin, mengalir dari Gunung Cakrabuana di antara hamparan sawah. Ada spot foto dan saung untuk makan, ngopi, atau sekadar duduk-duduk.', 'Bisa dicapai dengan motor atau mobil. Dari tempat parkir tinggal berjalan kaki sebentar.', null, 'bendungan', array['Berenang', 'Main ban di aliran irigasi', 'Kolam anak', 'Makan di saung'], 1, 1),
  ('Paralayang Pasir Gowong', 'Wisata Alam', 'Kampung Cihalisan dan Cibungur', 4, 'Bukit lepas landas yang pernah menjadi arena paralayang dan gantole Porprov Jawa Barat. Dari puncaknya terlihat Kota Tasikmalaya. Di atas tersedia toilet, musala, aula, dan warung.', 'Sekitar 50 menit naik motor dari Balai Kota Tasikmalaya lewat Ciawi. Belum ada angkutan umum. Jalan ke puncak masih tanah, menanjak, dan licin setelah hujan.', null, 'bukit', array['Melihat atlet paralayang', 'Berkemah', 'Motor trail', 'Sepeda gunung'], 2, 2),
  ('Curug Panyusupan', 'Wisata Alam', 'Kampung Nyalenghor', 4.5, 'Air terjun setinggi ± 10 meter yang dikelilingi dinding hutan hijau. Tersedia bangku-bangku panjang untuk beristirahat.', 'Berjalan kaki menanjak, menyusuri sungai kecil dan bebatuan berlumut di antara sawah dan hutan.', null, 'curug', array['Jalan kaki menyusuri sungai', 'Beristirahat di tepi air terjun'], 3, 3)
on conflict do nothing;
select setval(pg_get_serial_sequence('public.wisata', 'id'), (select max(id) from public.wisata));

insert into public.liputan (id, judul, media, tanggal, tautan, ringkasan) values
  (1, 'Analysis of Paragliding Sports Tourism in Pasir Gowong, Tasikmalaya', 'Jurnal UNNES', '2026-04-30', 'https://journal.unnes.ac.id/journals/jpehs/article/view/47080', 'Penelitian Universitas Pendidikan Indonesia tentang potensi Pasir Gowong sebagai tujuan wisata paralayang.'),
  (2, 'Menikmati Keindahan Lanskap dari Pasir Gowong Tasikmalaya', 'detikJabar', '2024-08-07', 'https://www.detik.com/jabar/wisata/d-7473695/menikmati-keindahan-lanskap-dari-pasir-gowong-tasikmalaya', 'Bukit bekas arena Porprov yang juga cocok untuk berkemah dan bersepeda gunung.'),
  (3, 'Baru Tahu Kalau di Tasikmalaya Ada Tempat Camping dengan View Cantik', 'Portaloka', '2024-07-01', 'https://www.portaloka.id/wisata/105456701/baru-tahu-kalau-di-tasikmalaya-ada-tempat-camping-dengan-view-cantik-buat-olahraga-paralayang-oke-banget', 'Rute dan kondisi jalan menuju Pasir Gowong dari Kota Tasikmalaya.'),
  (4, 'Obyek Wisata Cipatani di Kabupaten Tasikmalaya, Suguhkan Keindahan Alam', 'TIMES Indonesia', '2022-02-13', 'https://timesindonesia.co.id/wisata/396386/obyek-wisata-cipatani-di-kabupaten-tasikmalaya-suguhkan-keindahan-alam', 'Liburan keluarga di aliran air Cipatani yang dikelilingi sawah.'),
  (5, 'Menyusuri Keindahan Wisata Sungai Cipatani di Kaki Gunung Cakrabuana', 'Pangandaran News', '2021-09-12', 'https://www.pangandarannews.com/2021/09/menyusuri-keindahan-wisata-sungai.html', 'Pemuda dan warga mengembangkan Cipatani menjadi tempat wisata.'),
  (6, 'Jadi Desa Wisata, Banyak Spot Foto Menarik di Nanggewer', 'Kapol.id', '2020-08-13', 'https://kapol.id/jadi-desa-wisata-banyak-spot-foto-menarik-di-nanggewer/', 'Warga menghias desa secara sukarela dan menyiapkan Nanggewer menjadi desa wisata.')
on conflict do nothing;
select setval(pg_get_serial_sequence('public.liputan', 'id'), (select max(id) from public.liputan));

insert into public.produk (nama, kategori, deskripsi, lokasi, harga, whatsapp, foto_url, unggulan, id, urutan) values
  ('Gula Aren', 'Olahan', 'Pemanis dari nira tandan bunga jantan pohon aren, pohon yang juga menjadi lambang desa. Produksi terbanyak ada di Kampung Nyalenghor.', 'Terutama Kampung Nyalenghor', null, null, null, true, 1, 1),
  ('Madu Teuweul', 'Olahan', 'Madu dari lebah kecil tanpa sengat yang dipelihara secara tradisional dalam rumah lebah bambu di atap rumah.', 'Kampung Nyalenghor', null, null, null, true, 2, 2),
  ('Madu Tawon', 'Olahan', 'Madu kental dan manis yang dihasilkan lebah dari nektar bunga.', 'Kampung Nyalenghor', null, null, null, true, 3, 3),
  ('Kerupuk Kulit', 'Olahan', 'Kulit sapi, domba, atau kerbau yang dibumbui, direbus, lalu dijemur 2–3 hari sebelum digoreng.', 'Hampir semua kampung', null, null, null, true, 4, 4),
  ('Comring', 'Olahan', null, null, null, null, null, false, 5, 5),
  ('Dodol Gula Merah', 'Olahan', null, null, null, null, null, false, 6, 6),
  ('Wajik Kelapa', 'Olahan', null, null, null, null, null, false, 7, 7),
  ('Citruk', 'Olahan', null, null, null, null, null, false, 8, 8),
  ('Padi', 'Pertanian', null, null, null, null, null, false, 9, 9),
  ('Aren', 'Pertanian', null, null, null, null, null, false, 10, 10),
  ('Rempah-rempah', 'Pertanian', null, null, null, null, null, false, 11, 11),
  ('Kopi', 'Pertanian', null, null, null, null, null, false, 12, 12),
  ('Durian', 'Pertanian', null, null, null, null, null, false, 13, 13),
  ('Domba dan kambing', 'Budidaya', null, null, null, null, null, false, 14, 14),
  ('Ikan hias', 'Budidaya', null, null, null, null, null, false, 15, 15),
  ('Ikan air tawar', 'Budidaya', null, null, null, null, null, false, 16, 16),
  ('Ayam pedaging', 'Budidaya', null, null, null, null, null, false, 17, 17),
  ('Burung puyuh', 'Budidaya', null, null, null, null, null, false, 18, 18)
on conflict do nothing;
select setval(pg_get_serial_sequence('public.produk', 'id'), (select max(id) from public.produk));

insert into public.layanan_surat (nama, deskripsi, persyaratan, isian, aktif, id, urutan) values
  ('SKTM untuk Siswa dan Mahasiswa', 'Surat Keterangan Tidak Mampu untuk keperluan sekolah atau kuliah.', array['NIK siswa', 'Nama sekolah, kelas, dan jurusan', 'Nama dan pekerjaan ayah serta ibu', 'Surat Pernyataan Tidak Mampu'], array['Jenis kelamin: Laki-laki / Perempuan', 'Tempat lahir', 'Tanggal lahir', 'Agama: Islam / Kristen / Katolik / Hindu / Buddha / Konghucu', 'Pekerjaan', 'Sekolah atau kampus', 'Kelas atau semester', 'Jurusan (boleh kosong)', 'Nama ayah', 'Pekerjaan ayah', 'Nama ibu', 'Pekerjaan ibu', 'NIK orang tua pembuat pernyataan', 'Nomor ID DTKS (boleh kosong)'], true, 1, 1),
  ('SKTM Umum', 'Surat Keterangan Tidak Mampu untuk pengajuan bantuan, misalnya biaya BPJS.', array['NIK dan nomor Kartu Keluarga', 'Nomor kartu BPJS, bila ada', 'Pekerjaan dan penghasilan per bulan', 'Surat Pernyataan Tidak Mampu'], array['Jenis kelamin: Laki-laki / Perempuan', 'Tempat lahir', 'Tanggal lahir', 'Agama: Islam / Kristen / Katolik / Hindu / Buddha / Konghucu', 'Status perkawinan: Belum Kawin / Kawin / Cerai Hidup / Cerai Mati', 'Pekerjaan', 'Penghasilan per bulan (Rp)', 'Nomor KK', 'Nomor kartu BPJS (boleh kosong)', 'Nomor ID DTKS (boleh kosong)'], true, 2, 2),
  ('Surat Keterangan Belum Kawin', 'Menerangkan bahwa pemohon belum pernah menikah, misalnya untuk melamar pekerjaan.', array['NIK', 'Alamat lengkap beserta RT dan RW', 'Pekerjaan saat ini'], array['Jenis kelamin: Laki-laki / Perempuan', 'Tempat lahir', 'Tanggal lahir', 'Agama: Islam / Kristen / Katolik / Hindu / Buddha / Konghucu', 'Pekerjaan'], true, 3, 3)
on conflict do nothing;
select setval(pg_get_serial_sequence('public.layanan_surat', 'id'), (select max(id) from public.layanan_surat));

insert into public.faq (pertanyaan, jawaban, tautan, label_tautan, id, urutan) values
  ('Bagaimana cara mengajukan surat?', 'Pilih jenis surat, isi data diri, lalu simpan kode permohonannya. Petugas menghubungi Anda lewat WhatsApp.', '/layanan#surat', 'Buka formulir surat', 1, 1),
  ('Di mana melihat status permohonan saya?', 'Masukkan kode yang Anda terima saat mengirim surat atau pengaduan.', '/layanan#lacak', 'Lacak permohonan', 2, 2),
  ('Bagaimana menyampaikan pengaduan?', 'Tulis kejadian dan lokasinya di formulir pengaduan. Nama dan nomor WhatsApp boleh dikosongkan.', '/layanan#pengaduan', 'Tulis pengaduan', 3, 3),
  ('Di mana kantor desa?', 'Jl. Nanggewer No. 17, Kecamatan Pagerageung, Kabupaten Tasikmalaya.', '/#kantor', 'Lihat peta', 4, 4)
on conflict do nothing;
select setval(pg_get_serial_sequence('public.faq', 'id'), (select max(id) from public.faq));

-- berita: belum ada di dokumen desa, isi lewat /nanggewer

-- apbdes: belum ada di dokumen desa, isi lewat /nanggewer

-- pembangunan: belum ada di dokumen desa, isi lewat /nanggewer

-- produk_hukum: belum ada di dokumen desa, isi lewat /nanggewer

-- galeri: belum ada di dokumen desa, isi lewat /nanggewer
