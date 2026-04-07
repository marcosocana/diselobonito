create extension if not exists "pgcrypto";

do $$
begin
  if not exists (
    select 1
    from pg_type
    where typname = 'experience_status'
  ) then
    create type experience_status as enum ('draft', 'published', 'archived');
  end if;
end $$;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  full_name text,
  avatar_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.experiences (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  subtitle text not null default '',
  occasion text not null,
  slug text not null unique,
  status experience_status not null default 'draft',
  cover_image_url text,
  music_url text,
  primary_color text not null default '#6f4a4d',
  secondary_color text not null default '#f8ebe4',
  background_style text not null default 'soft-gradient',
  typography_style text not null default 'editorial',
  settings_json jsonb not null default '{}'::jsonb,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.experience_blocks (
  id uuid primary key default gen_random_uuid(),
  experience_id uuid not null references public.experiences(id) on delete cascade,
  type text not null,
  title text not null,
  content text not null,
  media_url text,
  sort_order int not null default 0,
  settings_json jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.experience_gallery_items (
  id uuid primary key default gen_random_uuid(),
  experience_id uuid not null references public.experiences(id) on delete cascade,
  image_url text not null,
  caption text not null default '',
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.themes (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  occasion text not null,
  preview_image_url text,
  config_json jsonb not null default '{}'::jsonb,
  is_featured boolean not null default false
);

create table if not exists public.visits (
  id uuid primary key default gen_random_uuid(),
  experience_id uuid not null references public.experiences(id) on delete cascade,
  visited_at timestamptz not null default now(),
  referrer text,
  user_agent text
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, avatar_url)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    new.raw_user_meta_data->>'avatar_url'
  )
  on conflict (id) do update
    set email = excluded.email,
        full_name = excluded.full_name,
        avatar_url = excluded.avatar_url;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_experiences_updated_at on public.experiences;
create trigger set_experiences_updated_at
  before update on public.experiences
  for each row execute procedure public.set_updated_at();

alter table public.profiles enable row level security;
alter table public.experiences enable row level security;
alter table public.experience_blocks enable row level security;
alter table public.experience_gallery_items enable row level security;
alter table public.themes enable row level security;
alter table public.visits enable row level security;

drop policy if exists "profiles select own" on public.profiles;
create policy "profiles select own" on public.profiles
  for select using (auth.uid() = id);

drop policy if exists "profiles update own" on public.profiles;
create policy "profiles update own" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "experiences select own" on public.experiences;
create policy "experiences select own" on public.experiences
  for select using (auth.uid() = user_id);

drop policy if exists "experiences insert own" on public.experiences;
create policy "experiences insert own" on public.experiences
  for insert with check (auth.uid() = user_id);

drop policy if exists "experiences update own" on public.experiences;
create policy "experiences update own" on public.experiences
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "experiences delete own" on public.experiences;
create policy "experiences delete own" on public.experiences
  for delete using (auth.uid() = user_id);

drop policy if exists "experience blocks owner select" on public.experience_blocks;
create policy "experience blocks owner select" on public.experience_blocks
  for select using (
    exists (
      select 1 from public.experiences
      where experiences.id = experience_blocks.experience_id
        and experiences.user_id = auth.uid()
    )
  );

drop policy if exists "experience blocks owner insert" on public.experience_blocks;
create policy "experience blocks owner insert" on public.experience_blocks
  for insert with check (
    exists (
      select 1 from public.experiences
      where experiences.id = experience_blocks.experience_id
        and experiences.user_id = auth.uid()
    )
  );

drop policy if exists "experience blocks owner update" on public.experience_blocks;
create policy "experience blocks owner update" on public.experience_blocks
  for update using (
    exists (
      select 1 from public.experiences
      where experiences.id = experience_blocks.experience_id
        and experiences.user_id = auth.uid()
    )
  ) with check (
    exists (
      select 1 from public.experiences
      where experiences.id = experience_blocks.experience_id
        and experiences.user_id = auth.uid()
    )
  );

drop policy if exists "experience blocks owner delete" on public.experience_blocks;
create policy "experience blocks owner delete" on public.experience_blocks
  for delete using (
    exists (
      select 1 from public.experiences
      where experiences.id = experience_blocks.experience_id
        and experiences.user_id = auth.uid()
    )
  );

drop policy if exists "gallery owner select" on public.experience_gallery_items;
create policy "gallery owner select" on public.experience_gallery_items
  for select using (
    exists (
      select 1 from public.experiences
      where experiences.id = experience_gallery_items.experience_id
        and experiences.user_id = auth.uid()
    )
  );

drop policy if exists "gallery owner insert" on public.experience_gallery_items;
create policy "gallery owner insert" on public.experience_gallery_items
  for insert with check (
    exists (
      select 1 from public.experiences
      where experiences.id = experience_gallery_items.experience_id
        and experiences.user_id = auth.uid()
    )
  );

drop policy if exists "gallery owner update" on public.experience_gallery_items;
create policy "gallery owner update" on public.experience_gallery_items
  for update using (
    exists (
      select 1 from public.experiences
      where experiences.id = experience_gallery_items.experience_id
        and experiences.user_id = auth.uid()
    )
  ) with check (
    exists (
      select 1 from public.experiences
      where experiences.id = experience_gallery_items.experience_id
        and experiences.user_id = auth.uid()
    )
  );

drop policy if exists "gallery owner delete" on public.experience_gallery_items;
create policy "gallery owner delete" on public.experience_gallery_items
  for delete using (
    exists (
      select 1 from public.experiences
      where experiences.id = experience_gallery_items.experience_id
        and experiences.user_id = auth.uid()
    )
  );

drop policy if exists "themes are public" on public.themes;
create policy "themes are public" on public.themes
  for select using (true);

drop policy if exists "published experiences are public" on public.experiences;
create policy "published experiences are public" on public.experiences
  for select using (status = 'published');

drop policy if exists "published blocks are public" on public.experience_blocks;
create policy "published blocks are public" on public.experience_blocks
  for select using (
    exists (
      select 1 from public.experiences
      where experiences.id = experience_blocks.experience_id
        and experiences.status = 'published'
    )
  );

drop policy if exists "published gallery is public" on public.experience_gallery_items;
create policy "published gallery is public" on public.experience_gallery_items
  for select using (
    exists (
      select 1 from public.experiences
      where experiences.id = experience_gallery_items.experience_id
        and experiences.status = 'published'
    )
  );

drop policy if exists "visits insert public" on public.visits;
create policy "visits insert public" on public.visits
  for insert with check (true);
