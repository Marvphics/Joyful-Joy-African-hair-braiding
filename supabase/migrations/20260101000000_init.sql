-- Joyful Joy African Hair Braiding
-- Initial schema: public content, booking engine, admin allowlist and RLS.
--
-- Run with: supabase db reset   (applies migrations, then seed.sql)
-- or paste into the Supabase SQL editor in order.

create extension if not exists "pgcrypto";

/* -------------------------------------------------------------------------- */
/*                                  content                                   */
/* -------------------------------------------------------------------------- */

create table if not exists public.services (
  id text primary key,
  category text not null,
  name text not null,
  description text not null default '',
  image_url text not null,
  price_amount integer not null check (price_amount >= 0),
  price_type text not null default 'fixed' check (price_type in ('fixed', 'from')),
  currency_code char(3) not null default 'USD',
  duration_minutes integer not null check (duration_minutes between 15 and 1440),
  booking_notes text not null default '',
  is_active boolean not null default true,
  featured boolean not null default false,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.gallery_images (
  id text primary key,
  image_url text not null,
  title text not null,
  category text not null,
  display_order integer not null default 0,
  width integer not null default 800 check (width > 0),
  height integer not null default 1000 check (height > 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  customer_display_name text not null,
  testimonial_text text not null,
  rating integer check (rating between 1 and 5),
  service_name text,
  image_url text,
  is_published boolean not null default false,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.business_hours (
  day_of_week integer primary key check (day_of_week between 0 and 6),
  opening_time time not null default '09:00',
  closing_time time not null default '19:00',
  is_closed boolean not null default false,
  updated_at timestamptz not null default now(),
  constraint business_hours_order check (closing_time > opening_time)
);

create table if not exists public.website_settings (
  id uuid primary key default '00000000-0000-0000-0000-000000000001',
  salon_name text not null,
  short_name text,
  description text not null default '',
  logo_url text,
  phone text not null,
  email text,
  address text not null,
  city text,
  state text,
  timezone text not null default 'America/New_York',
  social_links jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

/* -------------------------------------------------------------------------- */
/*                                  booking                                   */
/* -------------------------------------------------------------------------- */

create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  service_id text not null references public.services (id) on delete restrict,
  customer_name text not null check (char_length(customer_name) between 2 and 120),
  customer_email text not null,
  customer_phone text not null,
  customer_notes text not null default '',
  service_name_snapshot text not null,
  price_snapshot integer not null check (price_snapshot >= 0),
  currency_snapshot char(3) not null default 'USD',
  start_at timestamptz not null,
  end_at timestamptz not null,
  status text not null default 'confirmed'
    check (status in ('confirmed', 'completed', 'cancelled', 'no_show')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint appointments_time_order check (end_at > start_at)
);

-- One chair, one appointment at a time. Postgres itself refuses overlaps
-- between two confirmed appointments, no matter which client inserts them.
alter table public.appointments
  drop constraint if exists appointments_no_overlap;
alter table public.appointments
  add constraint appointments_no_overlap
  exclude using gist (tstzrange(start_at, end_at, '[)') with &&)
  where (status = 'confirmed');

create index if not exists appointments_start_at_idx
  on public.appointments (start_at);
create index if not exists appointments_status_start_idx
  on public.appointments (status, start_at);
create index if not exists appointments_email_idx
  on public.appointments (lower(customer_email));

create table if not exists public.blocked_times (
  id uuid primary key default gen_random_uuid(),
  start_at timestamptz not null,
  end_at timestamptz not null,
  reason text not null default '',
  created_at timestamptz not null default now(),
  constraint blocked_times_order check (end_at > start_at)
);

create index if not exists blocked_times_start_at_idx
  on public.blocked_times (start_at);

/* -------------------------------------------------------------------------- */
/*                                   admin                                    */
/* -------------------------------------------------------------------------- */

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admin_users where user_id = auth.uid()
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated, anon;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists services_set_updated_at on public.services;
create trigger services_set_updated_at
  before update on public.services
  for each row execute function public.set_updated_at();

drop trigger if exists gallery_set_updated_at on public.gallery_images;
create trigger gallery_set_updated_at
  before update on public.gallery_images
  for each row execute function public.set_updated_at();

drop trigger if exists testimonials_set_updated_at on public.testimonials;
create trigger testimonials_set_updated_at
  before update on public.testimonials
  for each row execute function public.set_updated_at();

drop trigger if exists appointments_set_updated_at on public.appointments;
create trigger appointments_set_updated_at
  before update on public.appointments
  for each row execute function public.set_updated_at();

drop trigger if exists settings_set_updated_at on public.website_settings;
create trigger settings_set_updated_at
  before update on public.website_settings
  for each row execute function public.set_updated_at();

/* -------------------------------------------------------------------------- */
/*                              privacy-safe views                            */
/* -------------------------------------------------------------------------- */

-- These views intentionally have no customer columns. They exist so the
-- anonymous booking client can discover busy periods without reading names,
-- emails, phones or notes. Views are owned by the migration role, so the
-- underlying RLS-protected table stays closed to anon.
create or replace view public.busy_appointments as
  select start_at, end_at
  from public.appointments
  where status = 'confirmed';

create or replace view public.blocked_intervals as
  select id, start_at, end_at
  from public.blocked_times;

grant select on public.busy_appointments to anon, authenticated, service_role;
grant select on public.blocked_intervals to anon, authenticated, service_role;

/* -------------------------------------------------------------------------- */
/*                                    RLS                                     */
/* -------------------------------------------------------------------------- */

alter table public.services enable row level security;
alter table public.gallery_images enable row level security;
alter table public.testimonials enable row level security;
alter table public.business_hours enable row level security;
alter table public.website_settings enable row level security;
alter table public.appointments enable row level security;
alter table public.blocked_times enable row level security;
alter table public.admin_users enable row level security;

-- Public read access to published content.
drop policy if exists "Public reads active services" on public.services;
create policy "Public reads active services"
  on public.services for select
  to anon, authenticated
  using (is_active = true or public.is_admin());

drop policy if exists "Admins manage services" on public.services;
create policy "Admins manage services"
  on public.services for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Public reads gallery" on public.gallery_images;
create policy "Public reads gallery"
  on public.gallery_images for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins manage gallery" on public.gallery_images;
create policy "Admins manage gallery"
  on public.gallery_images for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Public reads published testimonials" on public.testimonials;
create policy "Public reads published testimonials"
  on public.testimonials for select
  to anon, authenticated
  using (is_published = true or public.is_admin());

drop policy if exists "Admins manage testimonials" on public.testimonials;
create policy "Admins manage testimonials"
  on public.testimonials for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Public reads hours" on public.business_hours;
create policy "Public reads hours"
  on public.business_hours for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins manage hours" on public.business_hours;
create policy "Admins manage hours"
  on public.business_hours for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Public reads settings" on public.website_settings;
create policy "Public reads settings"
  on public.website_settings for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins manage settings" on public.website_settings;
create policy "Admins manage settings"
  on public.website_settings for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- A booking can be created without an account, but only in the confirmed
-- state. There is deliberately no anon SELECT: customer details never leave
-- the salon dashboard. The booking API is validated again server-side.
drop policy if exists "Anyone can request a booking" on public.appointments;
create policy "Anyone can request a booking"
  on public.appointments for insert
  to anon
  with check (status = 'confirmed');

drop policy if exists "Admins read appointments" on public.appointments;
create policy "Admins read appointments"
  on public.appointments for select
  to authenticated
  using (public.is_admin());

drop policy if exists "Admins update appointments" on public.appointments;
create policy "Admins update appointments"
  on public.appointments for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admins delete appointments" on public.appointments;
create policy "Admins delete appointments"
  on public.appointments for delete
  to authenticated
  using (public.is_admin());

drop policy if exists "Admins manage blocked times" on public.blocked_times;
create policy "Admins manage blocked times"
  on public.blocked_times for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admins read their own allowlist row" on public.admin_users;
create policy "Admins read their own allowlist row"
  on public.admin_users for select
  to authenticated
  using (user_id = auth.uid() or public.is_admin());

drop policy if exists "Admins manage allowlist" on public.admin_users;
create policy "Admins manage allowlist"
  on public.admin_users for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Explicit table privileges. RLS protects anon/authenticated rows; service_role
-- is used only by trusted server code (booking writes/admin tasks).
revoke all on public.appointments from anon;
grant insert on public.appointments to anon;
grant select, insert, update, delete on public.appointments to authenticated;
grant select, insert, update, delete on public.appointments to service_role;

grant select on public.services, public.gallery_images, public.testimonials,
  public.business_hours, public.website_settings to anon, authenticated;
grant insert, update, delete on public.services, public.gallery_images,
  public.testimonials, public.business_hours, public.website_settings
  to authenticated;
grant select, insert, update, delete on public.services, public.gallery_images,
  public.testimonials, public.business_hours, public.website_settings
  to service_role;

grant select on public.admin_users to authenticated;
grant insert, update, delete on public.admin_users to authenticated;
grant select, insert, update, delete on public.admin_users to service_role;

grant select, insert, update, delete on public.blocked_times to authenticated;
grant select, insert, update, delete on public.blocked_times to service_role;

-- Seed a default row for business hours so the availability engine never has
-- to guess. seed.sql overwrites these values with the salon's real hours.
insert into public.business_hours (day_of_week, opening_time, closing_time, is_closed)
values
  (0, '10:00', '17:00', true),
  (1, '09:00', '19:00', false),
  (2, '09:00', '19:00', false),
  (3, '09:00', '19:00', false),
  (4, '09:00', '19:00', false),
  (5, '09:00', '19:00', false),
  (6, '08:00', '18:00', false)
on conflict (day_of_week) do nothing;
