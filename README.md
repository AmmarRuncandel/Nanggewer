# Situs Desa Nanggewer

Situs resmi Desa Nanggewer, Kecamatan Pagerageung, Kabupaten Tasikmalaya. Dibangun dengan Next.js 16, Tailwind CSS 4, Framer Motion, dan Supabase.

## Menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:3000. Tanpa kunci Supabase, situs memakai data bawaan dari dokumen desa, dan halaman admin hanya bisa dilihat.

## Menyambungkan Supabase

1. Salin `.env.example` menjadi `.env.local`, lalu isi dua nilai dari Supabase > Project Settings > API Keys.
2. Di SQL Editor Supabase, jalankan berurutan:
   - `db/01_schema.sql` untuk tabel, hak akses, fungsi, dan penyimpanan foto
   - `db/02_seed.sql` untuk data awal desa
   - `db/04_wisata_liputan.sql` hanya bila database dibuat sebelum 18 Desember 2026
   - `db/05_isian_surat.sql` hanya bila database dibuat sebelum 19 Desember 2026
3. Buat akun petugas di Authentication > Users > Add user, centang "Auto Confirm User".
4. Ganti `GANTI_DENGAN_EMAIL_ADMIN` di `db/03_admin.sql` dengan email akun itu, lalu jalankan.
5. Matikan pendaftaran umum di Authentication > Sign In / Providers ("Allow new users to sign up").
6. Jalankan ulang server.

Saat dipasang di hosting, isi dua variabel yang sama di pengaturan environment, lalu build ulang.

Kedua berkas aman dijalankan ulang dan tidak menimpa perubahan dari admin. Namun `02_seed.sql` memunculkan lagi data awal yang sudah dihapus.

## Halaman admin

Buka `/nanggewer` di akhir alamat situs. Tidak ada tautan ke halaman ini dari situs, tetapi pengamannya adalah login dan Row Level Security, bukan alamatnya.

Perubahan yang disimpan langsung tampil di situs.

## Susunan folder

| Folder | Isi |
| --- | --- |
| `app/(situs)` | Halaman untuk warga |
| `app/nanggewer` | Halaman admin |
| `components/situs`, `components/admin`, `components/ui` | Komponen tampilan |
| `lib/data` | Tipe data, data bawaan, dan pembacaan data publik |
| `lib/admin/menu.ts` | Definisi semua menu admin: kolom, isian, dan aturannya |
| `lib/layanan` | Aksi formulir warga |
| `db` | SQL untuk Supabase |
| `public/contoh`, `lib/foto-contoh.ts` | Foto contoh berlisensi bebas beserta kreditnya |
| `desa` | Dokumen sumber, tidak ikut Git karena memuat NIK warga |

Bila `lib/data/bawaan.ts` diubah, buat ulang data awal dengan `npm run db:seed`.
