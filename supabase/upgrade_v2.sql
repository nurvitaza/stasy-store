-- =====================================================================
-- STASY STORE — Upgrade v2 SQL (Aman dijalankan di project yang sudah ada!)
-- Jalankan 1x di Supabase Dashboard -> SQL Editor -> New Query -> Run
-- Fitur: Upload Bukti QRIS, Voucher Diskon, Testimoni Asli, Leaderboard Live
-- =====================================================================

-- 1. Tambah kolom Bukti Bayar QRIS, Voucher, S&K Order, & Bukti SS Login pada tabel orders
alter table public.orders
  add column if not exists payment_proof text default '',
  add column if not exists voucher_code text default '',
  add column if not exists discount_amount integer not null default 0,
  add column if not exists order_terms text default '',
  add column if not exists login_proof text default '',
  add column if not exists login_proof_at timestamptz null;

-- RPC aman agar pembeli HANYA bisa meng-upload Bukti SS Login milik ordernya sendiri (tanpa bisa ubah status/total)
create or replace function public.submit_order_login_proof(p_order_id uuid, p_proof text)
returns void
language plpgsql
security definer
as $$
begin
  update public.orders
  set login_proof = p_proof,
      login_proof_at = now(),
      updated_at = now()
  where id = p_order_id
    and user_id = auth.uid();
end;
$$;

-- 2. Tabel VOUCHERS (Kelola kupon diskon dari Dashboard Admin)
create table if not exists public.vouchers (
  code text primary key,
  discount_type text not null default 'fixed' check (discount_type in ('fixed', 'percent')),
  discount_value integer not null check (discount_value > 0),
  min_order integer not null default 0 check (min_order >= 0),
  max_uses integer not null default 100 check (max_uses >= 1),
  used_count integer not null default 0 check (used_count >= 0),
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.vouchers enable row level security;

drop policy if exists "vouchers_public_read_active" on public.vouchers;
create policy "vouchers_public_read_active" on public.vouchers
  for select using (is_active = true or public.is_admin());

drop policy if exists "vouchers_admin_write" on public.vouchers;
create policy "vouchers_admin_write" on public.vouchers
  for all using (public.is_admin()) with check (public.is_admin());

-- RPC aman untuk menambah hitungan pemakaian voucher saat checkout
create or replace function public.increment_voucher_usage(v_code text)
returns void
language plpgsql
security definer
as $$
begin
  update public.vouchers
  set used_count = used_count + 1
  where upper(code) = upper(trim(v_code))
    and is_active = true
    and used_count < max_uses;
end;
$$;

-- Seed 1 contoh voucher awal (bisa diedit/hapus dari Dashboard Admin)
insert into public.vouchers (code, discount_type, discount_value, min_order, max_uses, is_active)
values ('STASY10', 'percent', 10, 15000, 100, true)
on conflict (code) do nothing;

-- 3. Tabel REVIEWS (Testimoni asli dari pembeli yang ordernya Selesai)
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  order_id uuid unique references public.orders(id) on delete cascade,
  user_id uuid references auth.users(id) on delete set null,
  buyer_name text not null,
  product_label text not null,
  rating integer not null check (rating between 1 and 5),
  comment text not null,
  admin_reply text default '',
  created_at timestamptz not null default now()
);

create index if not exists idx_reviews_created on public.reviews(created_at desc);

alter table public.reviews enable row level security;

drop policy if exists "reviews_public_read" on public.reviews;
create policy "reviews_public_read" on public.reviews
  for select using (true);

drop policy if exists "reviews_insert_own_completed_order" on public.reviews;
create policy "reviews_insert_own_completed_order" on public.reviews
  for insert with check (
    auth.uid() = user_id
    and exists (
      select 1 from public.orders o
      where o.id = order_id
        and o.user_id = auth.uid()
        and o.status = 'completed'
    )
  );

drop policy if exists "reviews_admin_all" on public.reviews;
create policy "reviews_admin_all" on public.reviews
  for all using (public.is_admin()) with check (public.is_admin());

-- 4. RPC LEADERBOARD PUBLIK (Hitung otomatis dari transaksi Selesai, privasi nama tetap disensor!)
create or replace function public.get_public_leaderboard(period_days integer default 30)
returns table (
  masked_name text,
  total_orders bigint,
  total_spend bigint
)
language sql
security definer
stable
as $$
  select
    case
      when length(trim(coalesce(nullif(buyer_name, ''), split_part(buyer_email, '@', 1)))) <= 3
        then left(trim(coalesce(nullif(buyer_name, ''), 'User')), 1) || '***'
      else
        left(trim(coalesce(nullif(buyer_name, ''), split_part(buyer_email, '@', 1))), 2)
        || '***'
        || right(trim(coalesce(nullif(buyer_name, ''), split_part(buyer_email, '@', 1))), 2)
    end as masked_name,
    count(*)::bigint as total_orders,
    coalesce(sum(total), 0)::bigint as total_spend
  from public.orders
  where status = 'completed'
    and created_at >= now() - make_interval(days => greatest(period_days, 1))
  group by coalesce(user_id::text, lower(buyer_email), lower(buyer_name)), buyer_name, buyer_email
  order by total_spend desc, total_orders desc
  limit 10;
$$;

-- 5. Tabel FLASH_BUNDLES (Kelola paket Flash Sale langsung dari Dashboard Admin)
create table if not exists public.flash_bundles (
  id text primary key,
  badge text not null default 'Promo',
  title text not null,
  subtitle text not null,
  app_1 text not null default 'netflix',
  app_2 text not null default 'viu',
  original_price integer not null check (original_price >= 0),
  price integer not null check (price >= 0),
  is_active boolean not null default true,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

alter table public.flash_bundles enable row level security;

drop policy if exists "flash_bundles_public_read" on public.flash_bundles;
create policy "flash_bundles_public_read" on public.flash_bundles
  for select using (true);

drop policy if exists "flash_bundles_admin_write" on public.flash_bundles;
create policy "flash_bundles_admin_write" on public.flash_bundles
  for all using (public.is_admin()) with check (public.is_admin());

insert into public.flash_bundles (id, badge, title, subtitle, app_1, app_2, original_price, price, is_active, sort_order)
values
  ('bundle-nonton-marathon', 'Hemat Rp9.000', 'Paket Marathon Drakor & Film', 'Netflix 1P2U (30 Hari) + Viu Antilimit (30 Hari)', 'netflix', 'viu', 56000, 47000, true, 1),
  ('bundle-ai-pro', 'Hemat Rp9.000', 'Paket Produktif AI', 'Claude AI Pro 5U (7 Hari) + ChatGPT Plus Sharing (7 Hari)', 'claude', 'chatgpt', 81000, 72000, true, 2),
  ('bundle-kreator', 'Best Value', 'Paket Kreator Konten', 'CapCut Pro Sharing 2U (30 Hari) + Canva Pro (1 Bulan)', 'capcut', 'canva', 36000, 31000, true, 3)
on conflict (id) do nothing;

-- 6. Tabel SITE_SETTINGS (Kelola Running Text Marquee & Notifikasi Lonceng dari Admin)
create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.site_settings enable row level security;

drop policy if exists "site_settings_public_read" on public.site_settings;
create policy "site_settings_public_read" on public.site_settings
  for select using (true);

drop policy if exists "site_settings_admin_write" on public.site_settings;
create policy "site_settings_admin_write" on public.site_settings
  for all using (public.is_admin()) with check (public.is_admin());

-- 7. Kolom EXPIRES_AT pada orders (Pelacak Masa Aktif & Pengingat Perpanjangan)
alter table public.orders
  add column if not exists expires_at timestamptz null;
