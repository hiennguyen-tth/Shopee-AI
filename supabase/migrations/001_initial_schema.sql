-- ================================================
-- SHOPEE AI DESCRIPTION GENERATOR — Database Schema
-- Chạy file này trong Supabase SQL Editor
-- ================================================

-- -----------------------------------------------
-- Bảng PROFILES
-- Tự động tạo khi user đăng ký qua Supabase Auth
-- -----------------------------------------------
create table if not exists public.profiles (
  id                    uuid primary key references auth.users(id) on delete cascade,
  email                 text not null,
  plan                  text not null default 'free' check (plan in ('free', 'pro')),
  credits_used_today    int not null default 0,
  credits_reset_at      timestamp with time zone not null default now(),
  lemon_customer_id     text,
  lemon_subscription_id text,
  created_at            timestamp with time zone not null default now()
);

-- -----------------------------------------------
-- Bảng GENERATIONS
-- Lưu lịch sử mỗi lần tạo mô tả AI
-- -----------------------------------------------
create table if not exists public.generations (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null references public.profiles(id) on delete cascade,
  product_name text not null,
  category     text,
  features     text,
  price        text,
  tone         text,
  keywords     text[] default '{}',
  result       text not null,
  count        int not null default 1,
  created_at   timestamp with time zone not null default now()
);

-- -----------------------------------------------
-- RLS (Row Level Security)
-- -----------------------------------------------
alter table public.profiles enable row level security;
alter table public.generations enable row level security;

-- Profiles: user chỉ đọc được profile của chính mình
create policy "users read own profile"
  on public.profiles for select
  using (auth.uid() = id);

-- Profiles: user chỉ update được profile của chính mình
create policy "users update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Generations: user chỉ đọc/tạo record của chính mình
create policy "users select own generations"
  on public.generations for select
  using (auth.uid() = user_id);

create policy "users insert own generations"
  on public.generations for insert
  with check (auth.uid() = user_id);

-- -----------------------------------------------
-- Trigger: Tự động tạo profile khi user đăng ký
-- -----------------------------------------------
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, plan, credits_used_today, credits_reset_at)
  values (
    new.id,
    new.email,
    'free',
    0,
    now()
  );
  return new;
end;
$$ language plpgsql security definer;

-- Xoá trigger cũ nếu tồn tại để tránh duplicate
drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- -----------------------------------------------
-- Index để query nhanh hơn
-- -----------------------------------------------
create index if not exists generations_user_id_idx on public.generations(user_id);
create index if not exists generations_created_at_idx on public.generations(created_at desc);
create index if not exists profiles_lemon_customer_id_idx on public.profiles(lemon_customer_id);
