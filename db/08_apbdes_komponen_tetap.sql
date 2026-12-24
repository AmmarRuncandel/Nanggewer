-- =====================================================================
-- Desa Nanggewer: APBDes dengan komponen tetap
--   * Satu tahun anggaran = tepat 4 baris (Pendapatan Desa, Belanja Desa,
--     Penerimaan Pembiayaan, Pengeluaran Pembiayaan). Nama komponen
--     ditentukan sistem, admin hanya mengisi nominal.
--   * Tabel apbdes_tahun untuk dasar penetapan (Perdes APBDes / Perdes
--     Perubahan) dan tanggal data realisasi.
-- Jalankan sesudah 01-07 di Supabase > SQL Editor. Aman dijalankan ulang.
-- =====================================================================

-- 0. Cadangan data lama sebelum dirapikan (hanya dibuat sekali).
create table if not exists public.apbdes_cadangan_08 as
  select * from public.apbdes;
alter table public.apbdes_cadangan_08 enable row level security;
revoke all on public.apbdes_cadangan_08 from anon, authenticated;

-- 1. Jenis lama "Pembiayaan" (sebelum 06) dianggap Penerimaan Pembiayaan.
update public.apbdes set jenis = 'Penerimaan Pembiayaan' where jenis = 'Pembiayaan';

-- 2. Gabungkan baris ganda per tahun + jenis menjadi satu baris total.
--    Anggaran Perubahan gabungan = jumlah anggaran berlaku tiap baris
--    bila minimal satu baris sudah punya perubahan.
with grup as (
  select
    tahun,
    jenis,
    min(id) as id_simpan,
    sum(anggaran) as anggaran,
    case when bool_or(anggaran_perubahan is not null)
         then sum(coalesce(anggaran_perubahan, anggaran)) end as anggaran_perubahan,
    sum(realisasi) as realisasi
  from public.apbdes
  group by tahun, jenis
  having count(*) > 1
)
update public.apbdes a
set anggaran = g.anggaran,
    anggaran_perubahan = g.anggaran_perubahan,
    realisasi = g.realisasi
from grup g
where a.id = g.id_simpan;

delete from public.apbdes a
using public.apbdes b
where a.tahun = b.tahun
  and a.jenis = b.jenis
  and a.id > b.id;

-- 3. Nama dan urutan komponen mengikuti sistem.
update public.apbdes
set uraian = case jenis
      when 'Pendapatan' then 'Pendapatan Desa'
      when 'Belanja' then 'Belanja Desa'
      when 'Penerimaan Pembiayaan' then 'Penerimaan Pembiayaan'
      when 'Pengeluaran Pembiayaan' then 'Pengeluaran Pembiayaan'
    end,
    urutan = case jenis
      when 'Pendapatan' then 1
      when 'Belanja' then 2
      when 'Penerimaan Pembiayaan' then 3
      when 'Pengeluaran Pembiayaan' then 4
    end;

-- 4. Hanya empat komponen, satu baris per tahun, nominal tidak negatif.
alter table public.apbdes drop constraint if exists apbdes_jenis_check;
alter table public.apbdes
  add constraint apbdes_jenis_check
  check (jenis in ('Pendapatan', 'Belanja', 'Penerimaan Pembiayaan', 'Pengeluaran Pembiayaan'));

alter table public.apbdes drop constraint if exists apbdes_tahun_jenis_key;
alter table public.apbdes
  add constraint apbdes_tahun_jenis_key unique (tahun, jenis);

update public.apbdes set anggaran = abs(anggaran) where anggaran < 0;
update public.apbdes set realisasi = abs(realisasi) where realisasi < 0;
alter table public.apbdes drop constraint if exists apbdes_nominal_check;
alter table public.apbdes
  add constraint apbdes_nominal_check check (anggaran >= 0 and realisasi >= 0);

alter table public.apbdes drop constraint if exists apbdes_tahun_check;
alter table public.apbdes
  add constraint apbdes_tahun_check check (tahun between 2000 and 2100);

-- 5. Keterangan per tahun anggaran.
create table if not exists public.apbdes_tahun (
  tahun           integer primary key check (tahun between 2000 and 2100),
  dasar_awal      text check (dasar_awal is null or length(dasar_awal) <= 200),
  dasar_perubahan text check (dasar_perubahan is null or length(dasar_perubahan) <= 200),
  realisasi_per   date,
  diperbarui_pada timestamptz not null default now()
);

alter table public.apbdes_tahun enable row level security;
revoke all on public.apbdes_tahun from anon, authenticated;
grant select on public.apbdes_tahun to anon;
grant select, insert, update, delete on public.apbdes_tahun to authenticated;

drop policy if exists "publik membaca" on public.apbdes_tahun;
create policy "publik membaca" on public.apbdes_tahun
  for select to anon, authenticated using (true);

drop policy if exists "admin mengelola" on public.apbdes_tahun;
create policy "admin mengelola" on public.apbdes_tahun
  for all to authenticated
  using ((select public.adalah_admin())) with check ((select public.adalah_admin()));

-- Dasar penetapan APBDes 2026 yang sebelumnya tertulis di uraian.
insert into public.apbdes_tahun (tahun, dasar_awal)
select 2026, 'Peraturan Desa Nomor 8 Tahun 2025'
where exists (select 1 from public.apbdes where tahun = 2026)
on conflict (tahun) do nothing;

-- 6. Teks tanya jawab menyesuaikan istilah baru.
update public.faq
set jawaban = 'Ringkasan APBDes (Anggaran Awal, Anggaran Perubahan, dan Realisasi) beserta progres pembangunan dapat dilihat langsung di menu Transparansi.'
where pertanyaan = 'Di mana melihat transparansi anggaran dan pembangunan desa?';

-- Periksa hasil: setiap tahun seharusnya punya paling banyak 4 baris.
-- select tahun, count(*) from public.apbdes group by tahun order by tahun desc;
-- Bila sudah yakin, cadangan boleh dihapus: drop table public.apbdes_cadangan_08;

-- 7. Titik lokasi Kantor Desa Nanggewer sesuai Google Maps
--    (https://maps.app.goo.gl/pDd5M8vi4mNx4YqdA).
update public.profil_desa
set latitude = -7.1011754,
    longitude = 108.1626486
where id = 1;
