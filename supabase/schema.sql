-- Schéma PostgreSQL PRATIK (Supabase)
create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  role text not null default 'client' check (role in ('client', 'partner', 'admin')),
  phone text,
  country text,
  company_name text,
  created_at timestamptz not null default now()
);

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text not null default '',
  active boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.suppliers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  country text not null,
  sector text not null,
  description text not null default '',
  logo_url text,
  contact_email text,
  publish_contact boolean not null default false,
  verified_docs_note text not null default '',
  is_demo boolean not null default true,
  visible boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  sku text not null unique,
  name text not null,
  slug text not null unique,
  product_type text not null check (product_type in ('pratik_direct', 'partner_supplier')),
  category_id uuid references public.categories(id) on delete set null,
  supplier_id uuid references public.suppliers(id) on delete set null,
  short_description text not null default '',
  description text not null default '',
  specs jsonb not null default '{}'::jsonb,
  price numeric(12,2),
  currency text not null default 'XOF',
  price_note text,
  stock_quantity int,
  min_order_qty int,
  origin text not null default '',
  lead_time_note text,
  video_url text,
  is_demo boolean not null default true,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.supplier_products (
  id uuid primary key default gen_random_uuid(),
  supplier_id uuid not null references public.suppliers(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  moq int not null default 1,
  indicative_price numeric(12,2),
  currency text not null default 'USD',
  notes text,
  unique(supplier_id, product_id)
);

create table if not exists public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  url text not null,
  alt_text text not null default '',
  sort_order int not null default 0
);

create table if not exists public.addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  label text not null default 'Livraison',
  recipient_name text not null,
  phone text not null,
  country text not null,
  city text not null,
  line1 text not null,
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.favorites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique(user_id, product_id)
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete restrict,
  order_number text not null unique,
  status text not null default 'pending',
  currency text not null default 'XOF',
  total_amount numeric(12,2) not null default 0,
  shipping_address jsonb not null default '{}'::jsonb,
  tracking_code text,
  created_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  product_name text not null,
  quantity int not null check (quantity > 0),
  unit_price numeric(12,2) not null default 0
);

create table if not exists public.quote_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  product_id uuid references public.products(id) on delete set null,
  requester_name text not null,
  requester_email text not null,
  requester_phone text,
  destination_country text not null,
  requirements text not null,
  attachment_url text,
  status text not null default 'Nouvelle demande',
  admin_proposal text,
  admin_reply text,
  assigned_to uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.quote_items (
  id uuid primary key default gen_random_uuid(),
  quote_request_id uuid not null references public.quote_requests(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  label text not null,
  quantity int not null check (quantity > 0)
);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  body text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

-- Activation RLS
alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.suppliers enable row level security;
alter table public.products enable row level security;
alter table public.supplier_products enable row level security;
alter table public.product_images enable row level security;
alter table public.addresses enable row level security;
alter table public.favorites enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.quote_requests enable row level security;
alter table public.quote_items enable row level security;
alter table public.notifications enable row level security;

-- Helper admin
create or replace function public.is_admin()
returns boolean language sql stable security definer as Out-Null
  select exists (
    select 1 from public.profiles where id = auth.uid() and role = 'admin'
  );
Out-Null;

-- Lecture publique catalogue / catégories / partenaires visibles
create policy "public_read_categories" on public.categories for select using (active = true or public.is_admin());
create policy "admin_manage_categories" on public.categories for all using (public.is_admin()) with check (public.is_admin());

create policy "public_read_suppliers" on public.suppliers for select using (visible = true or public.is_admin());
create policy "admin_manage_suppliers" on public.suppliers for all using (public.is_admin()) with check (public.is_admin());

create policy "public_read_products" on public.products for select using (published = true or public.is_admin());
create policy "admin_manage_products" on public.products for all using (public.is_admin()) with check (public.is_admin());

create policy "public_read_supplier_products" on public.supplier_products for select using (true);
create policy "admin_manage_supplier_products" on public.supplier_products for all using (public.is_admin()) with check (public.is_admin());

create policy "public_read_product_images" on public.product_images for select using (true);
create policy "admin_manage_product_images" on public.product_images for all using (public.is_admin()) with check (public.is_admin());

-- Données privées utilisateurs (isolation stricte)
create policy "users_own_profile" on public.profiles for select using (id = auth.uid() or public.is_admin());
create policy "users_update_own_profile" on public.profiles for update using (id = auth.uid() or public.is_admin());

create policy "users_own_addresses" on public.addresses for all using (user_id = auth.uid() or public.is_admin()) with check (user_id = auth.uid() or public.is_admin());
create policy "users_own_favorites" on public.favorites for all using (user_id = auth.uid() or public.is_admin()) with check (user_id = auth.uid() or public.is_admin());
create policy "users_own_notifications" on public.notifications for all using (user_id = auth.uid() or public.is_admin()) with check (user_id = auth.uid() or public.is_admin());

create policy "users_own_orders" on public.orders for select using (user_id = auth.uid() or public.is_admin());
create policy "users_create_orders" on public.orders for insert with check (user_id = auth.uid());
create policy "admin_manage_orders" on public.orders for update using (public.is_admin());

create policy "users_own_order_items" on public.order_items for select using (
  exists (select 1 from public.orders o where o.id = order_id and (o.user_id = auth.uid() or public.is_admin()))
);

create policy "anyone_create_quote" on public.quote_requests for insert with check (true);
create policy "users_read_own_quotes" on public.quote_requests for select using (user_id = auth.uid() or public.is_admin());
create policy "admin_update_quotes" on public.quote_requests for update using (public.is_admin());

create policy "users_read_quote_items" on public.quote_items for select using (
  exists (select 1 from public.quote_requests q where q.id = quote_request_id and (q.user_id = auth.uid() or public.is_admin()))
);
