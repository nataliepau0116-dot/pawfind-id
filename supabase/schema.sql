create extension if not exists pgcrypto;

create table if not exists public.pets (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  slug text not null unique,
  photo_url text,
  breed text,
  sex text,
  age text,
  color text,
  last_seen_area text,
  about text,
  medical_notes text,
  owner_name text,
  whatsapp text,
  phone text,
  is_lost boolean not null default false,
  lost_message text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint pets_slug_format check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$')
);

create index if not exists pets_owner_id_idx on public.pets(owner_id);
create index if not exists pets_slug_idx on public.pets(slug);

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists pets_touch_updated_at on public.pets;
create trigger pets_touch_updated_at
before update on public.pets
for each row execute function public.touch_updated_at();

alter table public.pets enable row level security;

drop policy if exists "Owners can read their pets" on public.pets;
create policy "Owners can read their pets"
on public.pets for select
using (auth.uid() = owner_id);

drop policy if exists "Owners can insert pets" on public.pets;
create policy "Owners can insert pets"
on public.pets for insert
with check (auth.uid() = owner_id);

drop policy if exists "Owners can update their pets" on public.pets;
create policy "Owners can update their pets"
on public.pets for update
using (auth.uid() = owner_id)
with check (auth.uid() = owner_id);

drop policy if exists "Owners can delete their pets" on public.pets;
create policy "Owners can delete their pets"
on public.pets for delete
using (auth.uid() = owner_id);
