-- =============================================
-- 판돈마스터 Supabase Schema
-- Supabase SQL Editor에 붙여넣고 실행하세요
-- =============================================

-- 1. 프로필 테이블 (auth.users 확장)
create table public.profiles (
  id          uuid references auth.users on delete cascade primary key,
  username    text not null,
  avatar_url  text,
  email       text,
  created_at  timestamptz default now()
);
alter table public.profiles enable row level security;
create policy "누구나 프로필 조회 가능" on public.profiles for select using (true);
create policy "본인 프로필만 수정 가능" on public.profiles for update using (auth.uid() = id);

-- 가입 시 자동으로 프로필 생성
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.profiles (id, username, email)
  values (new.id, coalesce(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1)), new.email);
  return new;
end;
$$;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 2. 미션 테이블
create table public.missions (
  id            uuid default gen_random_uuid() primary key,
  title         text not null,
  description   text,
  category      text not null check (category in ('diet','food','travel','habit')),
  penalty       text not null,
  penalty_level text default 'normal' check (penalty_level in ('low','normal','high')),
  status        text default 'waiting' check (status in ('waiting','active','completed','failed')),
  verify_method text default 'date' check (verify_method in ('date','manual')),
  ends_at       timestamptz not null,
  created_by    uuid references public.profiles(id) on delete cascade not null,
  created_at    timestamptz default now()
);
alter table public.missions enable row level security;
create policy "참여자는 미션 조회 가능" on public.missions for select using (
  exists (select 1 from public.mission_participants where mission_id = missions.id and user_id = auth.uid())
  or created_by = auth.uid()
);
create policy "로그인 사용자는 미션 생성 가능" on public.missions for insert with check (auth.uid() = created_by);

-- 3. 미션 참여자 테이블
create table public.mission_participants (
  id            uuid default gen_random_uuid() primary key,
  mission_id    uuid references public.missions(id) on delete cascade not null,
  user_id       uuid references public.profiles(id) on delete cascade not null,
  start_value   numeric default 0,
  current_value numeric default 0,
  target_value  numeric default 0,
  progress      integer default 0,
  joined_at     timestamptz default now(),
  unique(mission_id, user_id)
);
alter table public.mission_participants enable row level security;
create policy "참여자 조회" on public.mission_participants for select using (
  user_id = auth.uid() or
  exists (select 1 from public.mission_participants mp where mp.mission_id = mission_participants.mission_id and mp.user_id = auth.uid())
);
create policy "참여자 업데이트 (본인)" on public.mission_participants for update using (user_id = auth.uid());
create policy "참여자 추가" on public.mission_participants for insert with check (auth.uid() = user_id);

-- progress 자동 계산 트리거
create or replace function public.calc_progress()
returns trigger language plpgsql as $$
begin
  if (new.start_value - new.target_value) > 0 then
    new.progress := greatest(0, least(100,
      round(((new.start_value - new.current_value)::numeric / (new.start_value - new.target_value)) * 100)
    ));
  else
    new.progress := 100;
  end if;
  return new;
end;
$$;
create trigger calc_progress_trigger
  before insert or update on public.mission_participants
  for each row execute function public.calc_progress();

-- 4. 채팅 메시지 테이블
create table public.messages (
  id          uuid default gen_random_uuid() primary key,
  mission_id  uuid references public.missions(id) on delete cascade not null,
  user_id     uuid references public.profiles(id) on delete cascade not null,
  content     text not null default '',
  image_url   text,
  created_at  timestamptz default now()
);
alter table public.messages enable row level security;
create policy "참여자는 메시지 조회 가능" on public.messages for select using (
  exists (select 1 from public.mission_participants where mission_id = messages.mission_id and user_id = auth.uid())
);
create policy "참여자는 메시지 전송 가능" on public.messages for insert with check (
  auth.uid() = user_id and
  exists (select 1 from public.mission_participants where mission_id = messages.mission_id and user_id = auth.uid())
);

-- 5. Realtime 활성화
alter publication supabase_realtime add table public.messages;
alter publication supabase_realtime add table public.mission_participants;
