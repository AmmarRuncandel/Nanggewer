-- =====================================================================
-- Pembaruan: isian formulir yang berbeda untuk tiap jenis surat.
-- Jalankan di SQL Editor Supabase. Aman dijalankan ulang, dan daftar isian
-- yang sudah diubah lewat admin tidak ditimpa.
-- =====================================================================

-- Isian yang berbeda tiap jenis surat; jawabannya disimpan berurutan di kolom data.
alter table public.layanan_surat add column if not exists isian text[] not null default '{}';
alter table public.permohonan_surat add column if not exists data jsonb not null default '[]';

drop function if exists public.ajukan_surat(text,text,text,text,text,text,text,text);
create or replace function public.ajukan_surat(
  p_jenis text, p_nik text, p_nama text, p_whatsapp text,
  p_kampung text, p_rt text, p_rw text, p_keperluan text,
  p_data jsonb default '{}'
) returns text
language plpgsql volatile security definer
set search_path = ''
as $$
declare
  v_kode    text := public.kode_tiket('SRT');
  v_isian   text[];
  v_baris   text;
  v_label   text;
  v_pilihan text;
  v_nilai   text;
  v_wajib   boolean;
  v_data    jsonb := '[]';
begin
  select l.isian into v_isian from public.layanan_surat l where l.nama = p_jenis and l.aktif;
  if not found then
    raise exception 'JENIS_TIDAK_ADA';
  end if;
  if p_nik !~ '^[0-9]{16}$'
     or length(trim(p_nama)) not between 2 and 120
     or p_whatsapp !~ '^62[0-9]{8,13}$'
     or length(trim(p_keperluan)) not between 3 and 1000
     or not exists (select 1 from public.dusun where nama = p_kampung)
     or length(coalesce(p_rt, '')) > 3 or length(coalesce(p_rw, '')) > 3 then
    raise exception 'DATA_TIDAK_VALID';
  end if;

  -- Aturan baca baris sama dengan lib/isian-surat.ts.
  foreach v_baris in array v_isian loop
    v_wajib := trim(v_baris) !~* '\(boleh kosong\)$';
    v_baris := regexp_replace(trim(v_baris), '\s*\(boleh kosong\)$', '', 'i');
    v_label := trim(split_part(v_baris, ':', 1));
    v_pilihan := trim(substr(v_baris, length(split_part(v_baris, ':', 1)) + 2));
    continue when v_label = '';
    v_nilai := trim(coalesce(p_data ->> v_label, ''));
    if v_nilai = '' then
      if v_wajib then raise exception 'DATA_TIDAK_VALID'; end if;
      continue;
    end if;
    if length(v_nilai) > 200
       or (v_pilihan <> '' and v_nilai not in (select trim(x) from unnest(string_to_array(v_pilihan, '/')) x))
       or (v_label ~* '^tanggal' and v_nilai !~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$')
       or (v_label ~* '^(nik|nomor kk)\y' and v_nilai !~ '^[0-9]{16}$') then
      raise exception 'DATA_TIDAK_VALID';
    end if;
    v_data := v_data || jsonb_build_object('label', v_label, 'nilai', v_nilai);
  end loop;

  if (select count(*) from public.permohonan_surat
      where nik = p_nik and dibuat_pada > now() - interval '1 day') >= 5 then
    raise exception 'TERLALU_SERING';
  end if;

  insert into public.permohonan_surat (kode, jenis, nik, nama, whatsapp, kampung, rt, rw, keperluan, data)
  values (v_kode, p_jenis, p_nik, trim(p_nama), p_whatsapp, p_kampung,
          nullif(trim(p_rt), ''), nullif(trim(p_rw), ''), trim(p_keperluan), v_data);
  return v_kode;
end $$;

revoke execute on function public.ajukan_surat(text,text,text,text,text,text,text,text,jsonb) from public;
grant execute on function public.ajukan_surat(text,text,text,text,text,text,text,text,jsonb) to anon, authenticated;

-- Isian mengikuti format surat yang dipakai kantor desa.
update public.layanan_surat set isian = array['Jenis kelamin: Laki-laki / Perempuan', 'Tempat lahir', 'Tanggal lahir', 'Agama: Islam / Kristen / Katolik / Hindu / Buddha / Konghucu', 'Pekerjaan', 'Sekolah atau kampus', 'Kelas atau semester', 'Jurusan (boleh kosong)', 'Nama ayah', 'Pekerjaan ayah', 'Nama ibu', 'Pekerjaan ibu', 'NIK orang tua pembuat pernyataan', 'Nomor ID DTKS (boleh kosong)']
 where nama = 'SKTM untuk Siswa dan Mahasiswa' and isian = '{}';
update public.layanan_surat set isian = array['Jenis kelamin: Laki-laki / Perempuan', 'Tempat lahir', 'Tanggal lahir', 'Agama: Islam / Kristen / Katolik / Hindu / Buddha / Konghucu', 'Status perkawinan: Belum Kawin / Kawin / Cerai Hidup / Cerai Mati', 'Pekerjaan', 'Penghasilan per bulan (Rp)', 'Nomor KK', 'Nomor kartu BPJS (boleh kosong)', 'Nomor ID DTKS (boleh kosong)']
 where nama = 'SKTM Umum' and isian = '{}';
update public.layanan_surat set isian = array['Jenis kelamin: Laki-laki / Perempuan', 'Tempat lahir', 'Tanggal lahir', 'Agama: Islam / Kristen / Katolik / Hindu / Buddha / Konghucu', 'Pekerjaan']
 where nama = 'Surat Keterangan Belum Kawin' and isian = '{}';

-- Memberi tahu API Supabase bahwa susunan tabel berubah.
notify pgrst, 'reload schema';
