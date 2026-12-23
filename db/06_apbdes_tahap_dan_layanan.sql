-- =====================================================================
-- Desa Nanggewer: pembaruan APBDes (Tahap Awal/Perubahan & Pembiayaan)
-- serta pengaturan aktif/nonaktif fitur Layanan Warga.
-- Jalankan file ini di Supabase > SQL Editor. Aman dijalankan ulang.
-- =====================================================================

-- 1. Pengaturan tampil/sembunyi Layanan Warga di profil_desa
alter table public.profil_desa
  add column if not exists layanan_warga_aktif boolean not null default false;

-- 2. Kolom Anggaran Perubahan & jenis Pembiayaan terpisah di tabel apbdes
alter table public.apbdes
  add column if not exists anggaran_perubahan bigint
  check (anggaran_perubahan is null or anggaran_perubahan >= 0);

alter table public.apbdes
  drop constraint if exists apbdes_jenis_check;

alter table public.apbdes
  add constraint apbdes_jenis_check
  check (jenis in (
    'Pendapatan',
    'Belanja',
    'Pembiayaan',
    'Penerimaan Pembiayaan',
    'Pengeluaran Pembiayaan'
  ));

-- 3. Seed Data APBDes Awal Tahun 2026 (Perdes Nomor 8 Tahun 2025)
-- Surplus/(Defisit), Pembiayaan Neto, dan SiLPA dihitung otomatis di aplikasi.
insert into public.apbdes (tahun, jenis, uraian, anggaran, anggaran_perubahan, realisasi, urutan)
select * from (
  values
    (2026, 'Pendapatan',             'Pendapatan Desa (Perdes No. 8 Tahun 2025)',             1600468000::bigint, null::bigint, 0::bigint, 1),
    (2026, 'Belanja',                'Belanja Desa (Perdes No. 8 Tahun 2025)',                1529077915::bigint, null::bigint, 0::bigint, 2),
    (2026, 'Penerimaan Pembiayaan',  'Penerimaan Pembiayaan (Perdes No. 8 Tahun 2025)',          5609915::bigint, null::bigint, 0::bigint, 3),
    (2026, 'Pengeluaran Pembiayaan', 'Pengeluaran Pembiayaan (Perdes No. 8 Tahun 2025)',        77000000::bigint, null::bigint, 0::bigint, 4)
) as v(tahun, jenis, uraian, anggaran, anggaran_perubahan, realisasi, urutan)
where not exists (
  select 1 from public.apbdes a where a.tahun = 2026
);
