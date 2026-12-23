-- =====================================================================
-- Desa Nanggewer: pengaturan mode tampil FAQ / Tanya jawab
-- (layanan, non-layanan, atau keduanya / hybrid) + seed mode non-layanan.
-- Jalankan file ini di Supabase > SQL Editor. Aman dijalankan ulang.
-- =====================================================================

alter table public.faq
  add column if not exists tampil_di text not null default 'keduanya';

alter table public.faq
  drop constraint if exists faq_tampil_di_check;

alter table public.faq
  add constraint faq_tampil_di_check
  check (tampil_di in ('layanan', 'non-layanan', 'keduanya'));

-- Pastikan pertanyaan 1-3 (layanan) masuk ke mode 'layanan'
update public.faq
  set tampil_di = 'layanan'
  where tautan like '/layanan%'
     or pertanyaan in (
       'Bagaimana cara mengajukan surat?',
       'Di mana melihat status permohonan saya?',
       'Bagaimana menyampaikan pengaduan?'
     );

-- Pastikan pertanyaan kantor desa tetap di mode 'keduanya' (hybrid)
update public.faq
  set tampil_di = 'keduanya'
  where pertanyaan = 'Di mana kantor desa?';

-- Seed 3 pertanyaan untuk mode 'non-layanan' (saat layanan daring ditutup)
insert into public.faq (pertanyaan, jawaban, tautan, label_tautan, tampil_di, urutan)
select * from (
  values
    (
      'Bagaimana cara mengurus surat secara langsung?',
      'Silakan datang langsung ke Kantor Desa Nanggewer pada jam pelayanan dengan membawa KTP dan Kartu Keluarga.',
      '/#kantor',
      'Lihat lokasi kantor',
      'non-layanan',
      5
    ),
    (
      'Di mana melihat transparansi anggaran dan pembangunan desa?',
      'Rincian APBDes (Awal, Perubahan, Realisasi) dan progres pembangunan dapat dilihat langsung di menu Transparansi.',
      '/transparansi',
      'Buka Transparansi',
      'non-layanan',
      6
    ),
    (
      'Bagaimana menghubungi perangkat desa di jam kerja?',
      'Anda dapat menghubungi nomor telepon atau WhatsApp resmi kantor desa yang tertera pada bagian bawah beranda.',
      '/#kantor',
      'Kontak kantor desa',
      'non-layanan',
      7
    )
) as v(pertanyaan, jawaban, tautan, label_tautan, tampil_di, urutan)
where not exists (
  select 1 from public.faq f where f.pertanyaan = v.pertanyaan
);
