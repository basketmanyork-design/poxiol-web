create table users (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  role text default 'customer',
  created_at timestamptz default now()
);

create table teams (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  logo_url text,
  created_at timestamptz default now()
);

create table products (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  fabric text,
  moq integer default 5,
  created_at timestamptz default now()
);
