-- =====================================================================
-- STASY STORE — Supabase Database Schema + Strict Row Level Security
-- Jalankan 1x di Supabase Dashboard -> SQL Editor -> New Query -> Run
-- =====================================================================

-- 1. PROFILES TABLE (Customer & Admin roles)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text default '',
  whatsapp text default '',
  role text not null default 'customer' check (role in ('customer', 'admin')),
  created_at timestamptz not null default now()
);

-- Helper function to check if current user is admin
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and (role = 'admin' or lower(email) = 'nvtzaaa05435@gmail.com')
  );
$$;

-- Automatically create profile row on signup (auto-promotes owner email to admin)
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
as $$
begin
  insert into public.profiles (id, email, full_name, whatsapp, role)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    coalesce(new.raw_user_meta_data->>'whatsapp', ''),
    case
      when lower(coalesce(new.email, '')) = 'nvtzaaa05435@gmail.com' then 'admin'
      else 'customer'
    end
  )
  on conflict (id) do update
    set email = excluded.email,
        full_name = coalesce(nullif(excluded.full_name, ''), public.profiles.full_name),
        whatsapp = coalesce(nullif(excluded.whatsapp, ''), public.profiles.whatsapp);
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 2. CATALOG OVERRIDES TABLE (Admin edits prices, stock, availability live without editing code)
create table if not exists public.catalog_overrides (
  pkg_id text primary key,
  product_id text not null,
  price integer not null check (price >= 0),
  stock integer not null default 0 check (stock >= 0),
  is_active boolean not null default true,
  updated_at timestamptz not null default now()
);

-- 3. ACCOUNT INVENTORY VAULT (Admin ONLY — stores real account credentials/invite links!)
create table if not exists public.account_inventory (
  id uuid primary key default gen_random_uuid(),
  product_id text not null,
  product_name text not null,
  pkg_id text not null,
  pkg_label text not null,
  credentials text not null, -- Email / Password / Profile / PIN / Invite Link
  notes text default '',
  status text not null default 'available' check (status in ('available', 'delivered', 'archived')),
  assigned_order_id uuid null,
  created_at timestamptz not null default now(),
  delivered_at timestamptz null
);

-- 4. ORDERS TABLE (Customer cloud orders + delivered credentials visible ONLY to owner & admin)
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_code text unique not null,
  user_id uuid references auth.users(id) on delete set null,
  buyer_name text not null,
  buyer_email text default '',
  buyer_whatsapp text default '',
  payment_method text not null default 'QRIS Statis',
  items jsonb not null default '[]'::jsonb,
  total integer not null default 0,
  status text not null default 'pending' check (status in ('pending', 'processing', 'completed', 'cancelled')),
  delivered_account text default '', -- Filled by admin (manual or 1-click from account_inventory)
  admin_note text default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Indexes for fast queries
create index if not exists idx_inventory_pkg_status on public.account_inventory(pkg_id, status);
create index if not exists idx_orders_user on public.orders(user_id, created_at desc);
create index if not exists idx_orders_status on public.orders(status, created_at desc);

-- =====================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES — STRICT PROTECTION
-- =====================================================================
alter table public.profiles enable row level security;
alter table public.catalog_overrides enable row level security;
alter table public.account_inventory enable row level security;
alter table public.orders enable row level security;

-- PROFILES: users can read/update their own profile (cannot self-promote to admin); admin can read all
drop policy if exists "profiles_select_own_or_admin" on public.profiles;
create policy "profiles_select_own_or_admin" on public.profiles
  for select using (auth.uid() = id or public.is_admin());

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = id)
  with check (
    auth.uid() = id
    and role = (select p.role from public.profiles p where p.id = auth.uid())
  );

-- CATALOG OVERRIDES: everyone can read live prices/stock; ONLY admin can insert/update/delete
drop policy if exists "catalog_public_read" on public.catalog_overrides;
create policy "catalog_public_read" on public.catalog_overrides
  for select using (true);

drop policy if exists "catalog_admin_write" on public.catalog_overrides;
create policy "catalog_admin_write" on public.catalog_overrides
  for all using (public.is_admin()) with check (public.is_admin());

-- ACCOUNT INVENTORY VAULT: STRICTLY ADMIN ONLY! Customers can NEVER read/write this table.
drop policy if exists "inventory_admin_only" on public.account_inventory;
create policy "inventory_admin_only" on public.account_inventory
  for all using (public.is_admin()) with check (public.is_admin());

-- ORDERS: customers can create their own orders & view ONLY their own orders; admin can view & update ALL orders
drop policy if exists "orders_select_own_or_admin" on public.orders;
create policy "orders_select_own_or_admin" on public.orders
  for select using (auth.uid() = user_id or public.is_admin());

drop policy if exists "orders_insert_authenticated" on public.orders;
create policy "orders_insert_authenticated" on public.orders
  for insert with check (auth.uid() is not null and auth.uid() = user_id);

drop policy if exists "orders_admin_update" on public.orders;
create policy "orders_admin_update" on public.orders
  for update using (public.is_admin()) with check (public.is_admin());

drop policy if exists "orders_admin_delete" on public.orders;
create policy "orders_admin_delete" on public.orders
  for delete using (public.is_admin());
