-- =====================================================================
-- Desa Nanggewer: alamat kantor desa sesuai Google Maps, dan
-- pembersihan tabel cadangan dari 08 (opsional).
-- Jalankan sesudah 08 di Supabase > SQL Editor. Aman dijalankan ulang.
-- =====================================================================

-- 1. Alamat dan titik lokasi Kantor Desa Nanggewer
--    (https://maps.app.goo.gl/pDd5M8vi4mNx4YqdA)
update public.profil_desa
set alamat    = 'V5X7+G3C, Nanggewer, Kec. Pagerageung, Kabupaten Tasikmalaya, Jawa Barat 46158',
    kode_pos  = '46158',
    latitude  = -7.1011754,
    longitude = 108.1626486
where id = 1;

update public.faq
set jawaban = 'Kantor Desa Nanggewer berada di V5X7+G3C, Nanggewer, Kecamatan Pagerageung, Kabupaten Tasikmalaya (bisa dibuka di Google Maps).'
where pertanyaan = 'Di mana kantor desa?';

-- 2. Hapus cadangan APBDes dari 08. Jalankan hanya bila data APBDes
--    di web sudah dipastikan benar; setelah dihapus tidak bisa dikembalikan.
drop table if exists public.apbdes_cadangan_08;
