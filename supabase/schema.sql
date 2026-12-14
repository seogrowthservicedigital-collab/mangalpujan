-- Supabase Schema for Pandit Lokesh Shukl (mangalpujan.com)
-- Tables: blogs, bookings

create table if not exists public.blogs (
  id text primary key,
  slug text not null unique,
  title text not null,
  excerpt text not null default '',
  seo_title text not null default '',
  seo_description text not null default '',
  category text not null default 'Vedic Anushthan',
  keywords text[] not null default '{}',
  cover_image text not null default '',
  cover_alt text not null default '',
  image_credit text not null default '',
  image_credit_url text not null default '',
  language text not null default 'hi',
  read_time text not null default '4 min read',
  author text not null default 'पंडित लोकेश शुक्ल',
  status text not null default 'published' check (status in ('published', 'draft')),
  content text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_blogs_status_created_at
  on public.blogs (status, created_at desc);

create table if not exists public.bookings (
  id text primary key,
  name text not null,
  mobile text not null,
  puja_type text not null,
  puja_date text not null default '',
  city text not null default '',
  message text not null default '',
  source text not null default 'booking-page',
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'completed', 'cancelled')),
  created_at timestamptz not null default now()
);

create index if not exists idx_bookings_created_at
  on public.bookings (created_at desc);

alter table public.blogs enable row level security;
alter table public.bookings enable row level security;

drop policy if exists "Public can read published blogs" on public.blogs;
create policy "Public can read published blogs"
  on public.blogs
  for select
  using (status = 'published');

grant usage on schema public to anon, authenticated, service_role;
grant all on table public.blogs to service_role;
grant all on table public.bookings to service_role;
grant select on table public.blogs to anon, authenticated;
grant insert on table public.bookings to anon, authenticated;
