-- Ganav Global Export schema, storage rules and row level security.
-- Run this in the Supabase SQL editor. Do not place the service-role key in the website.
-- After creating an auth user in the dashboard, promote them:
--   update public.profiles set role = 'admin' where id = '<user-uuid>';

create extension if not exists pgcrypto;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  role text not null default 'pending' check (role in ('admin', 'pending')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  category text not null,
  summary text not null,
  overview text not null,
  botanical_name text,
  origin text not null default 'India',
  grades text not null default 'Available upon request',
  specifications jsonb not null default '[]'::jsonb,
  testing jsonb not null default '[]'::jsonb,
  packaging jsonb not null default '[]'::jsonb,
  storage text not null default 'Available upon request',
  shelf_life text not null default 'Available upon request',
  moq text not null default 'Available upon request',
  applications jsonb not null default '[]'::jsonb,
  coa text not null default '',
  image_path text,
  image_alt text,
  featured boolean not null default false,
  emphasis boolean not null default false,
  published boolean not null default false,
  sort_order integer not null default 0,
  seo_title text,
  seo_description text,
  created_at timestamptz not null default now()
);

create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  authority text not null,
  registration_number text,
  issue_date date,
  expiry_date date,
  status text not null default 'pending' check (status in ('verified', 'pending', 'upon_request')),
  file_path text,
  note text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  check (status <> 'verified' or file_path is not null)
);

create table if not exists public.documents (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null,
  summary text not null default '',
  visibility text not null default 'upon_request' check (visibility in ('public', 'private', 'upon_request')),
  file_path text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  check (visibility = 'upon_request' or file_path is not null)
);

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  reference text unique not null,
  kind text not null check (kind in ('inquiry', 'contact')),
  full_name text not null,
  company_name text not null,
  email text not null,
  phone text not null,
  country text not null,
  product_slug text,
  product_name text,
  quantity numeric,
  quantity_unit text,
  packaging text,
  destination_country text,
  destination_port text,
  incoterm text,
  certifications text[] not null default '{}',
  request_sample boolean not null default false,
  message text not null default '',
  spec_file_path text,
  status text not null default 'new' check (status in ('new', 'contacted', 'sample_requested', 'quotation_sent', 'negotiation', 'converted', 'closed')),
  client_ip text,
  notified boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists inquiries_email_created_idx on public.inquiries (lower(email), created_at desc);
create index if not exists inquiries_status_idx on public.inquiries (status);

create table if not exists public.site_settings (
  id integer primary key default 1 check (id = 1),
  company_name text,
  legal_name text,
  email text,
  phone text,
  whatsapp text,
  hours text,
  address_line1 text,
  address_line2 text,
  city text,
  region text,
  postal_code text,
  country text,
  map_embed_url text,
  linkedin text,
  instagram text,
  homepage jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.seo_pages (
  path text primary key,
  title text not null,
  description text not null
);

alter table public.products enable row level security;
alter table public.certificates enable row level security;
alter table public.documents enable row level security;
alter table public.inquiries enable row level security;
alter table public.site_settings enable row level security;
alter table public.seo_pages enable row level security;

drop policy if exists "read own profile" on public.profiles;
create policy "read own profile" on public.profiles
for select to authenticated
using (id = auth.uid() or public.is_admin());

drop policy if exists "public read products" on public.products;
create policy "public read products" on public.products
for select to anon, authenticated
using (published = true or public.is_admin());

drop policy if exists "admin write products" on public.products;
create policy "admin write products" on public.products
for all to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "public read certificates" on public.certificates;
create policy "public read certificates" on public.certificates
for select to anon, authenticated
using (true);

drop policy if exists "admin write certificates" on public.certificates;
create policy "admin write certificates" on public.certificates
for all to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "public read documents" on public.documents;
create policy "public read documents" on public.documents
for select to anon, authenticated
using (visibility in ('public', 'upon_request') or public.is_admin());

drop policy if exists "admin write documents" on public.documents;
create policy "admin write documents" on public.documents
for all to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "admin read inquiries" on public.inquiries;
create policy "admin read inquiries" on public.inquiries
for select to authenticated
using (public.is_admin());

drop policy if exists "admin update inquiries" on public.inquiries;
create policy "admin update inquiries" on public.inquiries
for update to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "public read settings" on public.site_settings;
create policy "public read settings" on public.site_settings
for select to anon, authenticated
using (true);

drop policy if exists "admin write settings" on public.site_settings;
create policy "admin write settings" on public.site_settings
for all to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "public read seo" on public.seo_pages;
create policy "public read seo" on public.seo_pages
for select to anon, authenticated
using (true);

drop policy if exists "admin write seo" on public.seo_pages;
create policy "admin write seo" on public.seo_pages
for all to authenticated
using (public.is_admin())
with check (public.is_admin());

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, role)
  values (new.id, 'pending')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

create or replace function public.submit_inquiry(payload jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_email text;
  v_kind text;
  v_name text;
  v_company text;
  v_phone text;
  v_country text;
  v_message text;
  v_file text;
  v_quantity numeric;
  v_ref text;
  v_count integer;
begin
  if coalesce(payload->>'honeypot', '') <> '' or coalesce(payload->>'consent', '') <> 'true' then
    raise exception 'invalid_request';
  end if;

  v_kind := payload->>'kind';
  if v_kind not in ('inquiry', 'contact') then
    raise exception 'invalid_kind';
  end if;

  v_name := trim(coalesce(payload->>'fullName', ''));
  v_company := trim(coalesce(payload->>'companyName', ''));
  v_email := lower(trim(coalesce(payload->>'email', '')));
  v_phone := trim(coalesce(payload->>'phone', ''));
  v_country := trim(coalesce(payload->>'country', ''));
  v_message := trim(coalesce(payload->>'message', ''));
  v_file := nullif(trim(coalesce(payload->>'specFilePath', '')), '');

  if length(v_name) < 2 or length(v_name) > 120 then raise exception 'invalid_name'; end if;
  if length(v_company) < 2 or length(v_company) > 160 then raise exception 'invalid_company'; end if;
  if v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then raise exception 'invalid_email'; end if;
  if length(v_phone) < 6 or length(v_phone) > 40 then raise exception 'invalid_phone'; end if;
  if length(v_country) < 2 then raise exception 'invalid_country'; end if;
  if v_file is not null and (v_file !~ '^uploads/[A-Za-z0-9._-]+$' or v_file like '%..%') then
    raise exception 'invalid_file';
  end if;

  if v_kind = 'inquiry' then
    if length(trim(coalesce(payload->>'productName', ''))) < 2 then raise exception 'invalid_product'; end if;
    if length(trim(coalesce(payload->>'destinationCountry', ''))) < 2 then raise exception 'invalid_destination'; end if;
    begin
      v_quantity := (payload->>'quantity')::numeric;
    exception when others then
      raise exception 'invalid_quantity';
    end;
    if v_quantity is null or v_quantity <= 0 then raise exception 'invalid_quantity'; end if;
  else
    v_quantity := null;
    if length(v_message) < 20 then raise exception 'invalid_message'; end if;
  end if;

  select count(*) into v_count
  from public.inquiries
  where lower(email) = v_email and created_at > now() - interval '1 hour';
  if v_count >= 3 then
    raise exception 'rate_limited';
  end if;

  v_ref := 'GG-' || to_char(now() at time zone 'utc', 'YYYYMMDD') || '-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 6));

  insert into public.inquiries (
    reference, kind, full_name, company_name, email, phone, country,
    product_slug, product_name, quantity, quantity_unit, packaging,
    destination_country, destination_port, incoterm, certifications,
    request_sample, message, spec_file_path
  ) values (
    v_ref,
    v_kind,
    v_name,
    v_company,
    v_email,
    v_phone,
    v_country,
    nullif(payload->>'productSlug', ''),
    nullif(payload->>'productName', ''),
    v_quantity,
    nullif(payload->>'quantityUnit', ''),
    nullif(payload->>'packaging', ''),
    nullif(payload->>'destinationCountry', ''),
    nullif(payload->>'destinationPort', ''),
    nullif(payload->>'incoterm', ''),
    coalesce(array(select jsonb_array_elements_text(coalesce(payload->'certifications', '[]'::jsonb))), '{}'),
    coalesce((payload->>'requestSample')::boolean, false),
    v_message,
    v_file
  );

  return jsonb_build_object('reference', v_ref);
end;
$$;

revoke all on function public.submit_inquiry(jsonb) from public;
grant execute on function public.submit_inquiry(jsonb) to anon, authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('media', 'media', true, 5242880, array['image/jpeg', 'image/png', 'image/webp', 'image/avif']),
  ('library', 'library', false, 15728640, array['application/pdf']),
  ('inquiries', 'inquiries', false, 8388608, array['application/pdf', 'image/jpeg', 'image/png', 'image/webp', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'])
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "admin manage media" on storage.objects;
create policy "admin manage media" on storage.objects
for all to authenticated
using (bucket_id = 'media' and public.is_admin())
with check (bucket_id = 'media' and public.is_admin());

drop policy if exists "admin manage library" on storage.objects;
create policy "admin manage library" on storage.objects
for all to authenticated
using (bucket_id = 'library' and public.is_admin())
with check (bucket_id = 'library' and public.is_admin());

drop policy if exists "read verified library files" on storage.objects;
create policy "read verified library files" on storage.objects
for select to anon, authenticated
using (
  bucket_id = 'library'
  and (
    exists (
      select 1 from public.certificates c
      where c.file_path = name and c.status = 'verified'
    )
    or exists (
      select 1 from public.documents d
      where d.file_path = name and d.visibility = 'public'
    )
    or public.is_admin()
  )
);

drop policy if exists "inquiry file upload" on storage.objects;
create policy "inquiry file upload" on storage.objects
for insert to anon, authenticated
with check (
  bucket_id = 'inquiries'
  and name like 'uploads/%'
  and name not like '%..%'
);

drop policy if exists "admin read inquiry files" on storage.objects;
create policy "admin read inquiry files" on storage.objects
for select to authenticated
using (bucket_id = 'inquiries' and public.is_admin());
