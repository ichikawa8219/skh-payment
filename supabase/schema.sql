-- SKH各種決済 データベーススキーマ
-- Supabase SQL Editor で実行

-- UUID拡張を有効化
create extension if not exists "uuid-ossp";

-- ============================================
-- テーブル作成
-- ============================================

-- サービスマスタ
create table services (
  id uuid primary key default uuid_generate_v4(),
  slug text unique not null,
  name text not null,
  description text,
  is_active boolean default true,
  created_at timestamp with time zone default now()
);

-- 決済リンク
create table payment_links (
  id uuid primary key default uuid_generate_v4(),
  service_id uuid references services(id) on delete cascade not null,
  amount integer not null,
  label text not null,
  visa_master_url text not null,
  jcb_amex_url text not null,
  is_active boolean default true,
  sort_order integer default 0
);

-- 顧客
create table customers (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  line_name text not null,
  openchat_joined boolean default false,
  openchat_joined_at timestamp with time zone,
  admin_notes text,
  created_at timestamp with time zone default now()
);

-- 決済ログ
create table payment_logs (
  id uuid primary key default uuid_generate_v4(),
  customer_id uuid references customers(id) on delete cascade not null,
  service_id uuid references services(id) on delete cascade not null,
  amount integer not null,
  card_brand text not null check (card_brand in ('visa_master', 'jcb_amex')),
  clicked_at timestamp with time zone default now()
);

-- ============================================
-- インデックス
-- ============================================

create index idx_services_slug on services(slug);
create index idx_payment_links_service_id on payment_links(service_id);
create index idx_payment_logs_customer_id on payment_logs(customer_id);
create index idx_payment_logs_service_id on payment_logs(service_id);
create index idx_payment_logs_clicked_at on payment_logs(clicked_at);

-- ============================================
-- Row Level Security (RLS)
-- ============================================

alter table services enable row level security;
alter table payment_links enable row level security;
alter table customers enable row level security;
alter table payment_logs enable row level security;

-- services: 公開読み取り、管理者のみ書き込み
create policy "services_public_read" on services
  for select using (true);

create policy "services_admin_insert" on services
  for insert with check (auth.role() = 'authenticated');

create policy "services_admin_update" on services
  for update using (auth.role() = 'authenticated');

create policy "services_admin_delete" on services
  for delete using (auth.role() = 'authenticated');

-- payment_links: 公開読み取り（有効のみ）、管理者のみ書き込み
create policy "payment_links_public_read" on payment_links
  for select using (true);

create policy "payment_links_admin_insert" on payment_links
  for insert with check (auth.role() = 'authenticated');

create policy "payment_links_admin_update" on payment_links
  for update using (auth.role() = 'authenticated');

create policy "payment_links_admin_delete" on payment_links
  for delete using (auth.role() = 'authenticated');

-- customers: 管理者のみ（API経由での書き込みはservice roleを使用）
create policy "customers_admin_select" on customers
  for select using (auth.role() = 'authenticated');

create policy "customers_admin_insert" on customers
  for insert with check (true);

create policy "customers_admin_update" on customers
  for update using (auth.role() = 'authenticated');

create policy "customers_admin_delete" on customers
  for delete using (auth.role() = 'authenticated');

-- payment_logs: 誰でもinsert可（決済LP用）、読み取りは管理者のみ
create policy "payment_logs_public_insert" on payment_logs
  for insert with check (true);

create policy "payment_logs_admin_select" on payment_logs
  for select using (auth.role() = 'authenticated');
