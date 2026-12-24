-- =====================================================================
-- 10. Berita desa dan berita media
-- Halaman Berita kini punya dua bagian:
--   * Berita desa  -> tabel public.berita  (ditulis pemerintah desa, tidak berubah)
--   * Berita media -> tabel public.liputan (tautan ke artikel media luar)
-- Tabel liputan sudah memuat sumber (media), tanggal, judul, sub judul
-- (ringkasan), dan link (tautan), jadi tidak ada tabel baru dan tidak ada
-- data yang dipindah. Berkas ini hanya merapikan batas isian agar admin
-- tidak bisa menyimpan data yang merusak tampilan, dan menambah indeks.
-- Aman dijalankan berulang kali. Jalankan di SQL Editor Supabase.
-- =====================================================================

-- 1. Teks kosong tidak boleh tersimpan
--    (sebelumnya hanya "not null", spasi saja masih lolos).
alter table public.liputan drop constraint if exists liputan_isi_wajar;
alter table public.liputan add constraint liputan_isi_wajar check (
  length(btrim(judul))     between 1 and 300 and
  length(btrim(media))     between 1 and 100 and
  length(btrim(ringkasan)) between 1 and 400 and
  length(tautan) <= 2000
) not valid;
alter table public.liputan validate constraint liputan_isi_wajar;

-- 2. Link berita media wajib https (sudah ada di tabel, dipastikan ada).
do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.liputan'::regclass and contype = 'c'
      and pg_get_constraintdef(oid) ilike '%https://%'
  ) then
    alter table public.liputan add constraint liputan_tautan_https check (tautan ~ '^https://');
  end if;
end $$;

-- 3. Indeks untuk urutan tampil terbaru di atas.
create index if not exists liputan_tanggal_idx on public.liputan (tanggal desc);
create index if not exists berita_terbit_tanggal_idx on public.berita (terbit, tanggal desc);
