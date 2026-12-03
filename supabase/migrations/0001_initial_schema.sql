-- ════════════════════════════════════════════════════════════════════
-- Derry Website Agency — initial schema
-- Run in the Supabase SQL editor, or with `supabase db push`.
-- Every table has Row Level Security enabled. Clients can only see their
-- own records; admins are identified by profiles.role = 'admin', which
-- clients cannot change.
-- ════════════════════════════════════════════════════════════════════

create extension if not exists "pgcrypto";

-- ── Helpers ─────────────────────────────────────────────────────────
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

-- ── Profiles ────────────────────────────────────────────────────────
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  full_name text,
  business_name text,
  phone text,
  role text not null default 'client' check (role in ('client', 'admin')),
  stripe_customer_id text unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger profiles_updated_at before update on public.profiles
  for each row execute function public.set_updated_at();

-- SECURITY DEFINER so policies can check the caller's role without recursion.
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated, anon;

-- Create a profile for every new auth user. Role is ALWAYS 'client'.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name, business_name)
  values (
    new.id,
    new.email,
    left(coalesce(new.raw_user_meta_data ->> 'full_name', ''), 120),
    left(coalesce(new.raw_user_meta_data ->> 'business_name', ''), 160)
  );
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- ── Enquiries (contact form) ───────────────────────────────────────
create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  subject text not null,
  message text not null,
  status text not null default 'new' check (status in ('new', 'in_progress', 'closed')),
  privacy_ack_at timestamptz not null,
  created_at timestamptz not null default now()
);

-- ── Quote requests ─────────────────────────────────────────────────
create table public.quote_requests (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  full_name text not null,
  business_name text not null,
  email text not null,
  phone text not null,
  industry text not null,
  existing_url text,
  website_type text not null,
  dev_package text not null,
  budget text not null,
  pages text not null,
  features text[] not null default '{}',
  hosting_package text not null,
  launch_date date,
  additional_info text,
  est_one_time_gbp integer,          -- null = bespoke
  est_monthly_gbp numeric(8, 2),     -- null = no hosting / undecided
  status text not null default 'new' check (status in ('new', 'contacted', 'quoted', 'accepted', 'declined')),
  quoted_amount_gbp numeric(10, 2),
  admin_notes text,
  privacy_ack_at timestamptz not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger quote_requests_updated_at before update on public.quote_requests
  for each row execute function public.set_updated_at();

-- ── Projects ───────────────────────────────────────────────────────
create table public.projects (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.profiles (id) on delete cascade,
  quote_request_id uuid references public.quote_requests (id) on delete set null,
  name text not null,
  package text,
  status text not null default 'consultation' check (status in
    ('consultation', 'requirements', 'design', 'development', 'review', 'launched', 'on_hold')),
  progress integer not null default 0 check (progress between 0 and 100),
  start_date date,
  target_launch_date date,
  preview_url text,
  live_url text,
  client_notes text,
  total_price_gbp numeric(10, 2),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index projects_client_idx on public.projects (client_id);
create trigger projects_updated_at before update on public.projects
  for each row execute function public.set_updated_at();

create table public.project_updates (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id) on delete cascade,
  message text not null,
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now()
);
create index project_updates_project_idx on public.project_updates (project_id);

-- ── Requirements & change requests ─────────────────────────────────
create table public.requests (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.profiles (id) on delete cascade,
  project_id uuid references public.projects (id) on delete cascade,
  kind text not null check (kind in ('requirement', 'change')),
  title text not null check (char_length(title) <= 160),
  details text not null check (char_length(details) <= 5000),
  status text not null default 'open' check (status in ('open', 'in_progress', 'done', 'declined')),
  created_at timestamptz not null default now()
);
create index requests_client_idx on public.requests (client_id);

-- ── Invoices ───────────────────────────────────────────────────────
create table public.invoices (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.profiles (id) on delete cascade,
  project_id uuid references public.projects (id) on delete set null,
  kind text not null check (kind in ('deposit', 'balance', 'one_time', 'subscription')),
  description text not null,
  amount_pence integer not null check (amount_pence > 0),
  currency text not null default 'gbp',
  status text not null default 'open' check (status in ('draft', 'open', 'paid', 'void', 'uncollectible')),
  due_date date,
  stripe_checkout_session_id text,
  stripe_payment_intent_id text,
  stripe_invoice_id text unique,
  hosted_invoice_url text,
  invoice_pdf_url text,
  paid_at timestamptz,
  created_at timestamptz not null default now()
);
create index invoices_client_idx on public.invoices (client_id);

-- ── Hosting subscriptions (written by Stripe webhook only) ─────────
create table public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references public.profiles (id) on delete set null,
  stripe_subscription_id text not null unique,
  stripe_customer_id text not null,
  plan text check (plan in ('basic', 'business', 'premium')),
  status text not null,
  unit_amount_pence integer,
  current_period_end timestamptz,
  cancel_at_period_end boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index subscriptions_client_idx on public.subscriptions (client_id);
create trigger subscriptions_updated_at before update on public.subscriptions
  for each row execute function public.set_updated_at();

-- ── Support tickets ────────────────────────────────────────────────
create table public.tickets (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.profiles (id) on delete cascade,
  subject text not null check (char_length(subject) <= 160),
  category text not null check (category in ('technical', 'billing', 'hosting', 'general')),
  priority text not null default 'normal' check (priority in ('low', 'normal', 'high', 'urgent')),
  status text not null default 'open' check (status in ('open', 'in_progress', 'awaiting_client', 'resolved', 'closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index tickets_client_idx on public.tickets (client_id);
create trigger tickets_updated_at before update on public.tickets
  for each row execute function public.set_updated_at();

create table public.ticket_messages (
  id uuid primary key default gen_random_uuid(),
  ticket_id uuid not null references public.tickets (id) on delete cascade,
  author_id uuid references public.profiles (id) on delete set null,
  is_staff boolean not null default false,
  body text not null check (char_length(body) <= 5000),
  created_at timestamptz not null default now()
);
create index ticket_messages_ticket_idx on public.ticket_messages (ticket_id);

-- ── Portfolio (real client work, managed in admin) ─────────────────
create table public.portfolio_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  industry text,
  summary text,
  url text,
  image_url text,
  published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- ── Editable content blocks ────────────────────────────────────────
create table public.content_blocks (
  key text primary key,
  title text,
  body text not null default '',
  published boolean not null default false,
  updated_at timestamptz not null default now()
);
create trigger content_blocks_updated_at before update on public.content_blocks
  for each row execute function public.set_updated_at();
insert into public.content_blocks (key, title, body, published) values
  ('announcement', null, '', false),
  ('about_story', null, '', false);

-- ── Stripe webhook idempotency ─────────────────────────────────────
create table public.stripe_events (
  id text primary key,
  type text not null,
  created_at timestamptz not null default now()
);

-- ════════════════════════════════════════════════════════════════════
-- Row Level Security
-- ════════════════════════════════════════════════════════════════════
alter table public.profiles        enable row level security;
alter table public.enquiries       enable row level security;
alter table public.quote_requests  enable row level security;
alter table public.projects        enable row level security;
alter table public.project_updates enable row level security;
alter table public.requests        enable row level security;
alter table public.invoices        enable row level security;
alter table public.subscriptions   enable row level security;
alter table public.tickets         enable row level security;
alter table public.ticket_messages enable row level security;
alter table public.portfolio_items enable row level security;
alter table public.content_blocks  enable row level security;
alter table public.stripe_events   enable row level security;

-- Profiles: read own (admins read all). Clients may edit only safe columns.
create policy "profiles: read own or admin" on public.profiles
  for select using (id = auth.uid() or public.is_admin());
create policy "profiles: update own or admin" on public.profiles
  for update using (id = auth.uid() or public.is_admin())
  with check (id = auth.uid() or public.is_admin());
revoke update on public.profiles from anon, authenticated;
grant update (full_name, business_name, phone) on public.profiles to authenticated;

-- Enquiries & quotes: inserted server-side (service role) after validation. Admin only.
create policy "enquiries: admin" on public.enquiries for all using (public.is_admin()) with check (public.is_admin());
create policy "quotes: admin" on public.quote_requests for all using (public.is_admin()) with check (public.is_admin());

-- Projects
create policy "projects: client read own" on public.projects for select using (client_id = auth.uid());
create policy "projects: admin" on public.projects for all using (public.is_admin()) with check (public.is_admin());

create policy "project_updates: client read own" on public.project_updates for select
  using (exists (select 1 from public.projects p where p.id = project_id and p.client_id = auth.uid()));
create policy "project_updates: admin" on public.project_updates for all using (public.is_admin()) with check (public.is_admin());

-- Requests
create policy "requests: client read own" on public.requests for select using (client_id = auth.uid());
create policy "requests: client create own" on public.requests for insert
  with check (
    client_id = auth.uid()
    and status = 'open'
    and (project_id is null or exists (select 1 from public.projects p where p.id = project_id and p.client_id = auth.uid()))
  );
create policy "requests: admin" on public.requests for all using (public.is_admin()) with check (public.is_admin());

-- Invoices
create policy "invoices: client read own" on public.invoices for select using (client_id = auth.uid() and status <> 'draft');
create policy "invoices: admin" on public.invoices for all using (public.is_admin()) with check (public.is_admin());

-- Subscriptions (writes only via service role in the Stripe webhook)
create policy "subscriptions: client read own" on public.subscriptions for select using (client_id = auth.uid());
create policy "subscriptions: admin read" on public.subscriptions for select using (public.is_admin());

-- Tickets
create policy "tickets: client read own" on public.tickets for select using (client_id = auth.uid());
create policy "tickets: client create own" on public.tickets for insert
  with check (client_id = auth.uid() and status = 'open');
create policy "tickets: admin" on public.tickets for all using (public.is_admin()) with check (public.is_admin());

create policy "ticket_messages: client read own" on public.ticket_messages for select
  using (exists (select 1 from public.tickets t where t.id = ticket_id and t.client_id = auth.uid()));
create policy "ticket_messages: client reply own" on public.ticket_messages for insert
  with check (
    author_id = auth.uid() and is_staff = false
    and exists (select 1 from public.tickets t where t.id = ticket_id and t.client_id = auth.uid() and t.status <> 'closed')
  );
create policy "ticket_messages: admin" on public.ticket_messages for all using (public.is_admin()) with check (public.is_admin());

-- Public content
create policy "portfolio: public read published" on public.portfolio_items for select using (published = true);
create policy "portfolio: admin" on public.portfolio_items for all using (public.is_admin()) with check (public.is_admin());
create policy "content: public read published" on public.content_blocks for select using (published = true);
create policy "content: admin" on public.content_blocks for all using (public.is_admin()) with check (public.is_admin());

-- stripe_events: no policies → only the service role can access.
