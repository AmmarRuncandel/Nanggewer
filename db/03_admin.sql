-- =====================================================================
-- Menjadikan sebuah akun sebagai admin halaman /nanggewer
--
-- 1. Supabase > Authentication > Users > Add user > Create new user.
--    Isi email dan kata sandi, centang "Auto Confirm User".
-- 2. Ganti email di bawah dengan email tadi, lalu jalankan file ini.
-- =====================================================================

do $$
declare
  v_email text := 'GANTI_DENGAN_EMAIL_ADMIN';
  v_nama  text := 'Admin Desa Nanggewer';
  v_id    uuid;
begin
  select id into v_id from auth.users where lower(email) = lower(trim(v_email));
  if v_id is null then
    raise exception 'Akun % belum ada. Buat dulu di Authentication > Users.', v_email;
  end if;
  insert into public.admin (user_id, nama) values (v_id, v_nama)
  on conflict (user_id) do update set nama = excluded.nama;
end $$;

-- Mencabut hak admin:
-- delete from public.admin
--  where user_id = (select id from auth.users where email = 'email@contoh.com');
