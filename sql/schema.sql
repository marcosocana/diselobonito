-- Supabase SQL schema for diselobonito

create table if not exists profiles (
  id uuid primary key default uuid_generate_v4(),
  email text unique not null,
  full_name text,
  avatar_url text,
  created_at timestamptz not null default now()
);

create table if not exists experiences (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references profiles(id) on delete cascade,
  title text not null,
  subtitle text,
  occasion text not null,
  slug text not null unique,
  status text not null default 'draft',
  cover_image_url text,
  music_url text,
  primary_color text,
  secondary_color text,
  background_style text,
  typography_style text,
  settings_json jsonb default '{}'::jsonb,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists experience_blocks (
  id uuid primary key default uuid_generate_v4(),
  experience_id uuid references experiences(id) on delete cascade,
  type text not null,
  title text,
  content text,
  media_url text,
  sort_order int not null default 0,
  settings_json jsonb default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists experience_gallery_items (
  id uuid primary key default uuid_generate_v4(),
  experience_id uuid references experiences(id) on delete cascade,
  image_url text,
  caption text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists themes (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  occasion text not null,
  preview_image_url text,
  config_json jsonb default '{}'::jsonb,
  is_featured boolean not null default false
);

create table if not exists visits (
  id uuid primary key default uuid_generate_v4(),
  experience_id uuid references experiences(id) on delete cascade,
  visited_at timestamptz not null default now(),
  referrer text,
  user_agent text
);

-- Row-level security
alter table profiles enable row level security;
alter table experiences enable row level security;
alter table experience_blocks enable row level security;
alter table experience_gallery_items enable row level security;
alter table themes enable row level security;
alter table visits enable row level security;

create policy "profiles owner" on profiles
  for select using (auth.role() = 'authenticated' and auth.uid() = id);

create policy "experiences owner" on experiences
  for all using (auth.role() = 'authenticated' and user_id = auth.uid());

create policy "experience_blocks owner" on experience_blocks
  for all using (exists (select 1 from experiences where experiences.id = experience_blocks.experience_id and experiences.user_id = auth.uid()));

create policy "experience_gallery_items owner" on experience_gallery_items
  for all using (exists (select 1 from experiences where experiences.id = experience_gallery_items.experience_id and experiences.user_id = auth.uid()));

create policy "visits public" on visits
  for insert with check (true);

create policy "themes public" on themes
  for select using (true);
