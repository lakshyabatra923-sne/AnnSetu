-- Enums
create type user_role as enum ('KITCHEN', 'NGO', 'ADMIN');
create type listing_status as enum ('AVAILABLE', 'CLAIMED', 'COLLECTED', 'EXPIRED');

-- Tables
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null,
  role user_role not null,
  address text,
  lat double precision,
  lng double precision,
  capacity integer not null default 0,
  total_claims integer not null default 0,
  successful_pickups integer not null default 0,
  created_at timestamptz not null default now()
);

create table listings (
  id uuid primary key default gen_random_uuid(),
  kitchen_id uuid not null references profiles(id) on delete cascade,
  food_type text not null,
  quantity integer not null check (quantity > 0),
  cooked_at timestamptz not null,
  safe_until timestamptz not null,
  pickup_location text not null,
  lat double precision,
  lng double precision,
  details text,
  checklist_confirmed boolean not null default false,
  status listing_status not null default 'AVAILABLE',
  claimed_by uuid references profiles(id) on delete set null,
  claimed_at timestamptz,
  collected_at timestamptz,
  created_at timestamptz not null default now()
);

create table notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  listing_id uuid references listings(id) on delete cascade,
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create table attendance_history (
  id uuid primary key default gen_random_uuid(),
  kitchen_id uuid not null references profiles(id) on delete cascade,
  date date not null,
  weekday integer not null,
  menu text,
  expected_headcount integer,
  actual_headcount integer
);

-- Indexes
create index idx_listings_status_safe_until on listings(status, safe_until);
create index idx_notifications_user_id_is_read on notifications(user_id, is_read);

-- Row Level Security
alter table profiles enable row level security;
alter table listings enable row level security;
alter table notifications enable row level security;
alter table attendance_history enable row level security;

create policy "Users can read their own notifications"
  on notifications
  for select
  using (auth.uid() = user_id);
